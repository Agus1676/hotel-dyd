import {
  Bath,
  BedDouble,
  Car,
  Clock,
  Coffee,
  Sparkles,
  Sun,
  Thermometer,
  Tv,
  Users,
  Utensils,
  Wifi,
  type LucideProps,
} from 'lucide-react';
import type { AmenityIconName } from '../config/hotelConfig';

interface AmenityIconProps extends LucideProps {
  name: AmenityIconName;
}

export function AmenityIcon({ name, strokeWidth = 1.6, size = 18, ...props }: AmenityIconProps) {
  switch (name) {
    case 'bed':
      return <BedDouble size={size} strokeWidth={strokeWidth} {...props} />;
    case 'wifi':
      return <Wifi size={size} strokeWidth={strokeWidth} {...props} />;
    case 'sun':
      return <Sun size={size} strokeWidth={strokeWidth} {...props} />;
    case 'tv':
      return <Tv size={size} strokeWidth={strokeWidth} {...props} />;
    case 'thermometer':
      return <Thermometer size={size} strokeWidth={strokeWidth} {...props} />;
    case 'bath':
      return <Bath size={size} strokeWidth={strokeWidth} {...props} />;
    case 'utensils':
      return <Utensils size={size} strokeWidth={strokeWidth} {...props} />;
    case 'users':
      return <Users size={size} strokeWidth={strokeWidth} {...props} />;
    case 'coffee':
      return <Coffee size={size} strokeWidth={strokeWidth} {...props} />;
    case 'car':
      return <Car size={size} strokeWidth={strokeWidth} {...props} />;
    case 'clock':
      return <Clock size={size} strokeWidth={strokeWidth} {...props} />;
    case 'sparkles':
      return <Sparkles size={size} strokeWidth={strokeWidth} {...props} />;
  }
}
