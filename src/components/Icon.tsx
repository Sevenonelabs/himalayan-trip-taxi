import { Car, Flame, MapPin, Ruler, Waves, Wifi, type LucideProps } from 'lucide-react'

const MAP = { pin: MapPin, ruler: Ruler, flame: Flame, car: Car, waves: Waves, wifi: Wifi }
export type IconName = keyof typeof MAP

/** Line icon by name, so data files can name icons without importing them. */
export function Icon({ name, ...rest }: { name: IconName } & LucideProps) {
  const C = MAP[name]
  return <C strokeWidth={1.6} aria-hidden {...rest} />
}
