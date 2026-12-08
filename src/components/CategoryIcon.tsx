import React from 'react';
import {
  AlertTriangle,
  Bath,
  Construction,
  Droplets,
  HardHat,
  HelpCircle,
  Lightbulb,
  PawPrint,
  ShieldAlert,
  TrafficCone,
  Trash2,
  Trees,
  Waves,
  Wind,
} from 'lucide-react';
import { IssueCategory } from '../types/civic';

export function CategoryIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: IssueCategory;
  className?: string;
}) {
  switch (category) {
    case 'Roads & Potholes':
      return <Construction className={className} />;
    case 'Garbage & Waste Management':
      return <Trash2 className={className} />;
    case 'Water Supply & Leakage':
      return <Droplets className={className} />;
    case 'Drainage & Sewage':
      return <Waves className={className} />;
    case 'Streetlights & Electricity':
      return <Lightbulb className={className} />;
    case 'Traffic & Road Signals':
      return <TrafficCone className={className} />;
    case 'Public Toilets':
      return <Bath className={className} />;
    case 'Parks & Public Spaces':
      return <Trees className={className} />;
    case 'Pollution':
      return <Wind className={className} />;
    case 'Stray Animals':
      return <PawPrint className={className} />;
    case 'Damaged Public Property':
      return <ShieldAlert className={className} />;
    case 'Construction Issues':
      return <HardHat className={className} />;
    case 'Other':
      return <HelpCircle className={className} />;
    default:
      return <AlertTriangle className={className} />;
  }
}
