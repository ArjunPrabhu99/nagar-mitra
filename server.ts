import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getMapsApiKey(): string {
  const key = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
  if (key === 'MY_GOOGLE_MAPS_API_KEY') return '';
  return key;
}

const VALID_CATEGORIES = [
  'Roads & Potholes',
  'Garbage & Waste Management',
  'Water Supply & Leakage',
  'Drainage & Sewage',
  'Streetlights & Electricity',
  'Traffic & Road Signals',
  'Public Toilets',
  'Parks & Public Spaces',
  'Pollution',
  'Stray Animals',
  'Damaged Public Property',
  'Construction Issues',
  'Other',
];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'nagar-mitra-belagavi' });
  });

  // --- Gemini AI: Smart Report Assistant (Category, Priority, Description Polish) ---
  app.post('/api/ai/assist-report', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API key is not configured on the server.',
        });
      }

      const { title = '', description = '', locality = 'Belagavi' } = req.body ?? {};
      if (!String(title).trim() && !String(description).trim()) {
        return res.status(400).json({
          error: 'Please enter a brief title or description first.',
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Analyze this civic infrastructure complaint in ${locality}, Belagavi, Karnataka:
Title: "${String(title).slice(0, 200)}"
Citizen notes: "${String(description).slice(0, 1000)}"

Choose the best category strictly from: ${VALID_CATEGORIES.join(', ')}.
Choose priority strictly from: Low, Medium, High, Critical.
Write a clear, respectful, actionable 2-3 sentence complaint description suitable for municipal engineers.`,
        config: {
          systemInstruction:
            'You are a civic triage assistant for Belagavi City Corporation (Nagar Mitra). Return structured JSON only. Keep recommendations factual and concise.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestedCategory: { type: Type.STRING },
              suggestedPriority: { type: Type.STRING },
              improvedDescription: { type: Type.STRING },
              reasoning: { type: Type.STRING },
            },
            required: ['suggestedCategory', 'suggestedPriority', 'improvedDescription', 'reasoning'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      if (!VALID_CATEGORIES.includes(parsed.suggestedCategory)) {
        parsed.suggestedCategory = 'Other';
      }
      if (!['Low', 'Medium', 'High', 'Critical'].includes(parsed.suggestedPriority)) {
        parsed.suggestedPriority = 'Medium';
      }
      return res.json(parsed);
    } catch (error) {
      console.error('Gemini assist-report error:', error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Unable to reach Gemini AI assistant.',
      });
    }
  });

  // --- Gemini AI: Admin Complaint Brief ---
  app.post('/api/ai/admin-summary', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API key is not configured on the server.',
        });
      }

      const { report, nearbyCount = 0 } = req.body ?? {};
      if (!report || !report.title) {
        return res.status(400).json({ error: 'Report payload is required.' });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Summarize this civic complaint for a Belagavi municipal officer:
ID: ${report.trackingCode}
Title: ${report.title}
Category: ${report.category}
Priority: ${report.priority}
Locality: ${report.locality} (${report.ward})
Address: ${report.address}
Description: ${report.description}
Community Confirmations: ${report.supportCount ?? 0}
Nearby active reports within 1.5 km: ${nearbyCount}`,
        config: {
          systemInstruction:
            'You are an executive civic briefing assistant for Belagavi municipal officers. Be concise and operational. AI suggestions never replace human decisions.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              recommendedDepartment: { type: Type.STRING },
              inspectionSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['summary', 'recommendedDepartment', 'inspectionSteps'],
          },
        },
      });

      return res.json(JSON.parse((response.text ?? '{}').trim()));
    } catch (error) {
      console.error('Gemini admin-summary error:', error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Unable to generate AI summary.',
      });
    }
  });

  // --- Gemini AI: Semantic Duplicate Check ---
  app.post('/api/ai/check-duplicates', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API key is not configured on the server.',
        });
      }

      const { title = '', description = '', candidates = [] } = req.body ?? {};
      if (!Array.isArray(candidates) || candidates.length === 0) {
        return res.json({ matches: [] });
      }

      const compactCandidates = candidates.slice(0, 5).map((c: Record<string, unknown>) => ({
        reportId: c.reportId,
        trackingCode: c.trackingCode,
        title: c.title,
        locality: c.locality,
        category: c.category,
        distanceKm: c.distanceKm,
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Compare this draft report:
Title: "${String(title).slice(0, 160)}"
Description: "${String(description).slice(0, 600)}"

Against nearby existing complaints in Belagavi:
${JSON.stringify(compactCandidates)}

Identify which candidates likely describe the same physical civic issue.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matches: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    reportId: { type: Type.STRING },
                    confidence: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ['reportId', 'confidence', 'reason'],
                },
              },
            },
            required: ['matches'],
          },
        },
      });

      return res.json(JSON.parse((response.text ?? '{"matches":[]}').trim()));
    } catch (error) {
      console.error('Gemini check-duplicates error:', error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Unable to run AI duplicate check.',
      });
    }
  });

  // --- Google Maps Platform Server-Side Geocoding Proxy (Prevents CORS CF1) ---
  app.get('/api/geocode/reverse', async (req, res) => {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      return res.status(400).json({ error: 'Valid lat and lng query parameters are required.' });
    }

    const mapsKey = getMapsApiKey();
    if (!mapsKey) {
      return res.status(503).json({
        error: 'Google Maps API key not configured for reverse geocoding.',
      });
    }

    try {
      const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
      url.searchParams.set('latlng', `${lat},${lng}`);
      url.searchParams.set('language', 'en');
      url.searchParams.set('region', 'in');
      url.searchParams.set('key', mapsKey);

      const apiRes = await fetch(url.toString());
      if (apiRes.status === 429) {
        return res.status(429).json({ quotaExceeded: true, error: 'Google Maps Geocoding quota exceeded.' });
      }
      const data = (await apiRes.json()) as {
        status?: string;
        error_message?: string;
        results?: Array<{
          formatted_address?: string;
          address_components?: Array<{ long_name: string; short_name: string; types: string[] }>;
        }>;
      };

      if (data.status === 'OVER_QUERY_LIMIT') {
        return res.status(429).json({ quotaExceeded: true, error: data.error_message || 'Quota exceeded.' });
      }
      if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
        return res.status(502).json({ error: data.error_message || `Geocoding returned ${data.status}` });
      }

      const first = data.results?.[0];
      const pinComp = first?.address_components?.find((c) => c.types.includes('postal_code'));
      const sublocalityComp = first?.address_components?.find(
        (c) => c.types.includes('sublocality_level_1') || c.types.includes('neighborhood')
      );

      return res.json({
        formattedAddress: first?.formatted_address ?? `${lat.toFixed(5)}, ${lng.toFixed(5)}, Belagavi`,
        pinCode: pinComp?.long_name ?? '',
        localityHint: sublocalityComp?.long_name ?? '',
      });
    } catch (error) {
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Reverse geocoding failed.',
      });
    }
  });

  app.get('/api/geocode/search', async (req, res) => {
    const query = String(req.query.q ?? '').trim();
    if (!query) {
      return res.status(400).json({ error: 'Search query q is required.' });
    }

    const mapsKey = getMapsApiKey();
    if (!mapsKey) {
      return res.status(503).json({
        error: 'Google Maps API key not configured for address search.',
      });
    }

    try {
      const searchText = query.toLowerCase().includes('belagavi') || query.toLowerCase().includes('belgaum')
        ? query
        : `${query}, Belagavi, Karnataka, India`;
      const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
      url.searchParams.set('address', searchText);
      url.searchParams.set('bounds', '15.78,74.42|15.92,74.58');
      url.searchParams.set('region', 'in');
      url.searchParams.set('key', mapsKey);

      const apiRes = await fetch(url.toString());
      if (apiRes.status === 429) {
        return res.status(429).json({ quotaExceeded: true, error: 'Google Maps Geocoding quota exceeded.' });
      }
      const data = (await apiRes.json()) as {
        status?: string;
        error_message?: string;
        results?: Array<{
          formatted_address: string;
          geometry: { location: { lat: number; lng: number } };
          address_components?: Array<{ long_name: string; types: string[] }>;
        }>;
      };

      if (data.status === 'OVER_QUERY_LIMIT') {
        return res.status(429).json({ quotaExceeded: true, error: data.error_message || 'Quota exceeded.' });
      }

      const results = (data.results ?? []).slice(0, 5).map((r) => ({
        formattedAddress: r.formatted_address,
        lat: r.geometry.location.lat,
        lng: r.geometry.location.lng,
        pinCode: r.address_components?.find((c) => c.types.includes('postal_code'))?.long_name ?? '',
      }));

      return res.json({ results });
    } catch (error) {
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Address search failed.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nagar Mitra server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
