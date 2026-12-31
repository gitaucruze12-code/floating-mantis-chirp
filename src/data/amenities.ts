import { AirVent, Car, Check, ChefHat, CookingPot, Fan, Flame, PawPrint, ShieldCheck, ShowerHead, Sparkles, Sun, Trees, Tv, Umbrella, Users, WashingMachine, Waves, Wifi, Zap, Eye, UtensilsCrossed, type LucideIcon } from 'lucide-react';

// The choices offered when listing a home. The words are saved, so keep them as they are.
export const amenityIcons: Record<string, LucideIcon> = {
  'Private pool': Waves, 'Air conditioning': AirVent, 'Ceiling fans': Fan, 'Wi-Fi': Wifi, 'Parking': Car, 'Garden': Trees,
  'Near the beach': Umbrella, 'Sea view': Eye, 'Kitchen': CookingPot, 'Washing machine': WashingMachine, 'TV': Tv,
  'Hot water': ShowerHead, 'Backup power': Zap, 'Security': ShieldCheck, 'Private chef': ChefHat, 'Housekeeping': Sparkles,
  'Terrace': Sun, 'Outdoor dining': UtensilsCrossed, 'Barbecue': Flame, 'Family friendly': Users, 'Pet friendly': PawPrint,
};
export const amenityNames = Object.keys(amenityIcons);
export const amenityIcon = (name: string): LucideIcon => amenityIcons[name] ?? Check;
