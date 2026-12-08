import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Crosshair, MapPin, Search } from 'lucide-react';
import { BELAGAVI_CENTER, BELAGAVI_LOCALITIES, ISSUE_CATEGORIES } from '../constants/belagavi';
import { translateStatus } from '../constants/translations';
import { useApp } from '../context/AppContext';
import { CivicReport } from '../types/civic';
import { matchBelagaviLocality } from '../utils/civicLogic';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function getCategoryColor(category: CivicReport['category']): string {
  return ISSUE_CATEGORIES.find((c) => c.name === category)?.color ?? '#146B45';
}

interface PlaceSearchProps {
  onSelectLocation: (loc: { lat: number; lng: number; address: string; pinCode?: string }) => void;
  placeholder?: string;
}

interface PlaceSuggestionItem {
  placePrediction?: {
    text: { text: string };
    toPlace: () => {
      fetchFields: (opts: { fields: string[] }) => Promise<void>;
      displayName?: string;
      formattedAddress?: string;
      location?: { lat: () => number; lng: () => number };
    };
  };
}

function BelagaviPlaceSearch({ onSelectLocation, placeholder }: PlaceSearchProps) {
  const { t } = useApp();
  const placesLib = useMapsLibrary('places');
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState<PlaceSuggestionItem[]>([]);
  const [fallbackResults, setFallbackResults] = useState<
    Array<{ formattedAddress: string; lat: number; lng: number; pinCode: string }>
  >([]);
  const [searching, setSearching] = useState(false);
  const sessionTokenRef = useRef<unknown>(null);

  useEffect(() => {
    const q = inputValue.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setFallbackResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      if (placesLib && MAPS_API_KEY) {
        try {
          const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib as unknown as {
            AutocompleteSessionToken: new () => unknown;
            AutocompleteSuggestion: {
              fetchAutocompleteSuggestions: (req: Record<string, unknown>) => Promise<{
                suggestions?: PlaceSuggestionItem[];
              }>;
            };
          };
          if (!sessionTokenRef.current) {
            sessionTokenRef.current = new AutocompleteSessionToken();
          }
          setSearching(true);
          const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: q,
            sessionToken: sessionTokenRef.current,
            region: 'IN',
            locationBias: {
              center: BELAGAVI_CENTER,
              radius: 15000,
            },
          });
          setSuggestions(res.suggestions ?? []);
          setSearching(false);
          return;
        } catch (err) {
          const msg = String(err);
          if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('OVER_QUERY_LIMIT')) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
        }
      }

      // Server-side proxy fallback or local Belagavi locality matching
      try {
        setSearching(true);
        const resp = await fetch(`/api/geocode/search?q=${encodeURIComponent(q)}`);
        if (resp.status === 429) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (resp.ok) {
          const data = (await resp.json()) as {
            results?: Array<{ formattedAddress: string; lat: number; lng: number; pinCode: string }>;
          };
          if (data.results && data.results.length > 0) {
            setFallbackResults(data.results);
            setSearching(false);
            return;
          }
        }
      } catch {
        // fallback to Belagavi locality index
      } finally {
        setSearching(false);
      }

      const localMatches = BELAGAVI_LOCALITIES.filter(
        (l) =>
          l.name.toLowerCase().includes(q.toLowerCase()) ||
          l.pinCode.includes(q) ||
          l.ward.toLowerCase().includes(q.toLowerCase())
      ).map((l) => ({
        formattedAddress: `${l.name}, ${l.ward}, Belagavi, Karnataka ${l.pinCode}`,
        lat: l.lat,
        lng: l.lng,
        pinCode: l.pinCode,
      }));
      setFallbackResults(localMatches);
    }, 260);

    return () => clearTimeout(timer);
  }, [inputValue, placesLib]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: PlaceSuggestionItem) => {
      if (!suggestion.placePrediction) return;
      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location'],
        });
        if (place.location) {
          onSelectLocation({
            lat: place.location.lat(),
            lng: place.location.lng(),
            address: place.formattedAddress || place.displayName || inputValue,
          });
        }
      } catch (err) {
        const msg = String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('OVER_QUERY_LIMIT')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        sessionTokenRef.current = null;
        setSuggestions([]);
        setInputValue('');
      }
    },
    [inputValue, onSelectLocation]
  );

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search className="w-4 h-4 text-[#78847D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder || t.searchLocationPlaceholder}
          aria-label={t.searchLocationPlaceholder}
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-white dark:bg-[#141E18] text-sm text-[#202923] dark:text-[#EDF2EE] placeholder:text-[#78847D] focus:outline-none focus:ring-2 focus:ring-[#146B45]"
        />
      </div>

      {(suggestions.length > 0 || fallbackResults.length > 0 || searching) && (
        <ul
          role="listbox"
          className="absolute z-30 mt-1 w-full bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-lg shadow-lg max-h-56 overflow-y-auto divide-y divide-[#EDF1EE] dark:divide-[#1E2B23]"
        >
          {searching && suggestions.length === 0 && fallbackResults.length === 0 && (
            <li className="px-3 py-2 text-xs text-[#78847D]">{t.searchingLocations}</li>
          )}
          {suggestions.map((s, idx) => (
            <li key={idx}>
              <button
                type="button"
                onClick={() => void handleSelectSuggestion(s)}
                className="w-full text-left px-3 py-2 text-xs sm:text-sm text-[#202923] dark:text-[#EDF2EE] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] flex items-center gap-2 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#146B45] shrink-0" />
                <span className="truncate">{s.placePrediction?.text.text}</span>
              </button>
            </li>
          ))}
          {fallbackResults.map((r, idx) => (
            <li key={`fb-${idx}`}>
              <button
                type="button"
                onClick={() => {
                  onSelectLocation({
                    lat: r.lat,
                    lng: r.lng,
                    address: r.formattedAddress,
                    pinCode: r.pinCode,
                  });
                  setFallbackResults([]);
                  setInputValue('');
                }}
                className="w-full text-left px-3 py-2 text-xs sm:text-sm text-[#202923] dark:text-[#EDF2EE] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] flex items-center gap-2 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#146B45] shrink-0" />
                <span className="truncate">{r.formattedAddress}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface InnerMapProps {
  reports?: CivicReport[];
  selectedReport?: CivicReport | null;
  onSelectReport?: (report: CivicReport | null) => void;
  onOpenDetails?: (reportId: string) => void;
  pickerPosition?: { lat: number; lng: number } | null;
  onPickPosition?: (lat: number, lng: number) => void;
  userLocation?: { lat: number; lng: number } | null;
  focusCenter?: { lat: number; lng: number } | null;
  zoom?: number;
}

function InnerGoogleMap({
  reports = [],
  selectedReport,
  onSelectReport,
  onOpenDetails,
  pickerPosition,
  onPickPosition,
  userLocation,
  focusCenter,
  zoom = 13,
}: InnerMapProps) {
  const { t, language } = useApp();
  const map = useMap();
  const loadingStatus = useApiLoadingStatus();

  useEffect(() => {
    if (map && focusCenter) {
      map.panTo(focusCenter);
      map.setZoom(15);
    }
  }, [map, focusCenter]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <FallbackInteractiveGrid
        reports={reports}
        selectedReport={selectedReport}
        onSelectReport={onSelectReport}
        onOpenDetails={onOpenDetails}
        pickerPosition={pickerPosition}
        onPickPosition={onPickPosition}
        notice={t.fallbackGridNotice}
      />
    );
  }

  const center = focusCenter ?? pickerPosition ?? BELAGAVI_CENTER;

  return (
    <GoogleMap
      defaultCenter={center}
      defaultZoom={zoom}
      mapId="DEMO_MAP_ID"
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
      onClick={(ev) => {
        if (onPickPosition && ev.detail.latLng) {
          onPickPosition(ev.detail.latLng.lat, ev.detail.latLng.lng);
        } else if (onSelectReport) {
          onSelectReport(null);
        }
      }}
    >
      {userLocation && (
        <AdvancedMarker position={userLocation} title="Your current GPS position">
          <div className="w-4 h-4 rounded-full bg-sky-600 border-2 border-white shadow-md" />
        </AdvancedMarker>
      )}

      {pickerPosition && (
        <AdvancedMarker
          position={pickerPosition}
          draggable={Boolean(onPickPosition)}
          title="Selected Complaint Location (Drag to adjust)"
          onDragEnd={(e) => {
            if (onPickPosition && e.latLng) {
              onPickPosition(e.latLng.lat(), e.latLng.lng());
            }
          }}
        >
          <Pin background="#146B45" borderColor="#0D472D" glyphColor="#FFFFFF" scale={1.25} />
        </AdvancedMarker>
      )}

      {reports.map((report) => {
        const color = getCategoryColor(report.category);
        return (
          <AdvancedMarker
            key={report.reportId}
            position={{ lat: report.latitude, lng: report.longitude }}
            title={`${report.trackingCode}: ${report.title}`}
            onClick={() => onSelectReport?.(report)}
          >
            <Pin
              background={color}
              borderColor="#FFFFFF"
              glyphColor="#FFFFFF"
              scale={selectedReport?.reportId === report.reportId ? 1.25 : 0.95}
            />
          </AdvancedMarker>
        );
      })}

      {selectedReport && (
        <InfoWindow
          position={{ lat: selectedReport.latitude, lng: selectedReport.longitude }}
          onCloseClick={() => onSelectReport?.(null)}
          maxWidth={270}
        >
          <div className="p-1 text-[#202923]">
            <p className="text-[11px] font-mono font-semibold text-[#146B45]">
              {selectedReport.trackingCode} · {translateStatus(language, selectedReport.status)}
            </p>
            <h4 className="mt-1 text-sm font-semibold leading-snug">{selectedReport.title}</h4>
            <p className="mt-1 text-xs text-[#5B675F]">
              {selectedReport.locality}, {selectedReport.ward}
            </p>
            {onOpenDetails && (
              <button
                type="button"
                onClick={() => onOpenDetails(selectedReport.reportId)}
                className="mt-2 inline-flex items-center px-2.5 py-1 rounded bg-[#146B45] text-white text-xs font-medium hover:bg-[#105738] cursor-pointer"
              >
                {t.viewFullDetails}
              </button>
            )}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

function FallbackSelectedCard({
  report,
  onClose,
  onOpenDetails,
}: {
  report: CivicReport;
  onClose: () => void;
  onOpenDetails?: (reportId: string) => void;
}) {
  const { t, language } = useApp();
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-[#146B45] dark:text-[#34D399]">
          {report.trackingCode} · {translateStatus(language, report.status)}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-[#78847D] hover:text-[#202923] dark:hover:text-white cursor-pointer"
        >
          {t.closeBtn}
        </button>
      </div>
      <p className="mt-1 text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">
        {report.title}
      </p>
      <p className="mt-0.5 text-xs text-[#78847D] dark:text-[#98A69D]">
        {report.locality}, {report.ward}
      </p>
      {onOpenDetails && (
        <button
          type="button"
          onClick={() => onOpenDetails(report.reportId)}
          className="mt-2 px-3 py-1 rounded-md bg-[#146B45] text-white text-xs font-medium hover:bg-[#105738] cursor-pointer"
        >
          {t.viewFullDetails}
        </button>
      )}
    </>
  );
}

function FallbackInteractiveGrid({
  reports = [],
  selectedReport,
  onSelectReport,
  onOpenDetails,
  pickerPosition,
  onPickPosition,
  notice,
}: {
  reports?: CivicReport[];
  selectedReport?: CivicReport | null;
  onSelectReport?: (report: CivicReport | null) => void;
  onOpenDetails?: (reportId: string) => void;
  pickerPosition?: { lat: number; lng: number } | null;
  onPickPosition?: (lat: number, lng: number) => void;
  notice?: string;
}) {
  const { t } = useApp();
  // Maps Belagavi bounding box (15.79..15.90, 74.45..74.54) onto clickable grid for graceful offline/fallback interaction
  const minLat = 15.80;
  const maxLat = 15.895;
  const minLng = 74.455;
  const maxLng = 74.54;

  const toPercent = (lat: number, lng: number) => {
    const x = Math.min(95, Math.max(5, ((lng - minLng) / (maxLng - minLng)) * 100));
    const y = Math.min(95, Math.max(5, ((maxLat - lat) / (maxLat - minLat)) * 100));
    return { x, y };
  };

  const handleBoardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onPickPosition) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    const lng = minLng + rx * (maxLng - minLng);
    const lat = maxLat - ry * (maxLat - minLat);
    onPickPosition(Number(lat.toFixed(6)), Number(lng.toFixed(6)));
  };

  return (
    <div
      onClick={handleBoardClick}
      className="relative w-full h-full min-h-[340px] bg-[#EEF4F0] dark:bg-[#121D16] overflow-hidden select-none"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(20,107,69,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,107,69,0.08) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      <div className="absolute top-3 left-3 z-10 bg-white/95 dark:bg-[#141E18]/95 border border-[#E2E8E3] dark:border-[#243229] rounded-lg px-3 py-1.5 text-xs text-[#4B5850] dark:text-[#A9B7AE] max-w-sm">
        {notice || t.fallbackGridNotice}
      </div>

      {/* Belagavi locality labels */}
      {BELAGAVI_LOCALITIES.map((loc) => {
        const pos = toPercent(loc.lat, loc.lng);
        return (
          <button
            key={loc.name}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPickPosition?.(loc.lat, loc.lng);
            }}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-[#4B5850] dark:text-[#98A69D] bg-white/75 dark:bg-[#141E18]/75 px-1.5 py-0.5 rounded border border-[#DCE5DF] dark:border-[#243229] hover:border-[#146B45] cursor-pointer"
          >
            {loc.name}
          </button>
        );
      })}

      {/* Report markers */}
      {reports.map((r) => {
        const pos = toPercent(r.latitude, r.longitude);
        const color = getCategoryColor(r.category);
        const isSel = selectedReport?.reportId === r.reportId;
        return (
          <button
            key={r.reportId}
            type="button"
            aria-label={`${r.trackingCode} ${r.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelectReport?.(r);
            }}
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, backgroundColor: color }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-transform cursor-pointer ${
              isSel ? 'w-5 h-5 scale-125 z-20 ring-2 ring-[#146B45]' : 'w-3.5 h-3.5 z-10 hover:scale-125'
            }`}
          />
        );
      })}

      {pickerPosition && (
        <div
          style={{
            left: `${toPercent(pickerPosition.lat, pickerPosition.lng).x}%`,
            top: `${toPercent(pickerPosition.lat, pickerPosition.lng).y}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none"
        >
          <MapPin className="w-7 h-7 text-[#146B45] fill-[#20A66B]" />
        </div>
      )}

      {selectedReport && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3 left-3 right-3 sm:right-auto sm:w-80 z-30 bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-3 shadow-md"
        >
          <FallbackSelectedCard
            report={selectedReport}
            onClose={() => onSelectReport?.(null)}
            onOpenDetails={onOpenDetails}
          />
        </div>
      )}
    </div>
  );
}

export interface BelagaviMapProps {
  reports?: CivicReport[];
  selectedReport?: CivicReport | null;
  onSelectReport?: (report: CivicReport | null) => void;
  onOpenDetails?: (reportId: string) => void;
  pickerPosition?: { lat: number; lng: number } | null;
  onPickPosition?: (lat: number, lng: number) => void;
  onAddressResolved?: (info: { address: string; locality: string; ward: string; pinCode: string }) => void;
  userLocation?: { lat: number; lng: number } | null;
  showSearch?: boolean;
  heightClass?: string;
}

export function BelagaviMap({
  reports = [],
  selectedReport,
  onSelectReport,
  onOpenDetails,
  pickerPosition,
  onPickPosition,
  onAddressResolved,
  userLocation,
  showSearch = true,
  heightClass = 'h-[420px]',
}: BelagaviMapProps) {
  const { t, language } = useApp();
  const [focusCenter, setFocusCenter] = useState<{ lat: number; lng: number } | null>(null);

  const handleSelectSearchLocation = useCallback(
    (loc: { lat: number; lng: number; address: string; pinCode?: string }) => {
      setFocusCenter({ lat: loc.lat, lng: loc.lng });
      onPickPosition?.(loc.lat, loc.lng);
      if (onAddressResolved) {
        const matched = matchBelagaviLocality(loc.address, loc.lat, loc.lng);
        onAddressResolved({
          address: loc.address,
          locality: matched.locality,
          ward: matched.ward,
          pinCode: loc.pinCode || matched.pinCode,
        });
      }
    },
    [onAddressResolved, onPickPosition]
  );

  const mapContent = MAPS_API_KEY ? (
    <APIProvider apiKey={MAPS_API_KEY} libraries={['places', 'marker']} language={language} region="IN">
      <div className="flex flex-col gap-2.5 h-full">
        {showSearch && (
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <BelagaviPlaceSearch onSelectLocation={handleSelectSearchLocation} />
            </div>
            <button
              type="button"
              onClick={() => setFocusCenter({ ...BELAGAVI_CENTER })}
              title={t.centerBelagaviBtn}
              aria-label={t.centerBelagaviBtn}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-white dark:bg-[#141E18] text-xs font-medium text-[#202923] dark:text-[#EDF2EE] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Crosshair className="w-3.5 h-3.5 text-[#146B45]" />
              <span>{t.centerBelagaviBtn}</span>
            </button>
          </div>
        )}
        <div className={`w-full ${heightClass} rounded-xl overflow-hidden border border-[#E2E8E3] dark:border-[#243229]`}>
          <InnerGoogleMap
            reports={reports}
            selectedReport={selectedReport}
            onSelectReport={onSelectReport}
            onOpenDetails={onOpenDetails}
            pickerPosition={pickerPosition}
            onPickPosition={onPickPosition}
            userLocation={userLocation}
            focusCenter={focusCenter}
          />
        </div>
      </div>
    </APIProvider>
  ) : (
    <div className="flex flex-col gap-2.5 h-full">
      {showSearch && (
        <BelagaviPlaceSearch onSelectLocation={handleSelectSearchLocation} />
      )}
      <div className={`w-full ${heightClass} rounded-xl overflow-hidden border border-[#E2E8E3] dark:border-[#243229]`}>
        <FallbackInteractiveGrid
          reports={reports}
          selectedReport={selectedReport}
          onSelectReport={onSelectReport}
          onOpenDetails={onOpenDetails}
          pickerPosition={pickerPosition}
          onPickPosition={onPickPosition}
        />
      </div>
    </div>
  );

  return mapContent;
}
