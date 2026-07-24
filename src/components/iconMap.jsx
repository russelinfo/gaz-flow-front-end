import {
  IconTruck,
  IconShield,
  IconClock,
  IconLeaf,
  IconFlame,
  IconPhone,
  IconHome,
  IconFactory,
} from './icons.jsx'

// Maps the string keys used in data/site.js to actual icon components.
const ICONS = {
  truck: IconTruck,
  shield: IconShield,
  clock: IconClock,
  leaf: IconLeaf,
  flame: IconFlame,
  phone: IconPhone,
  home: IconHome,
  factory: IconFactory,
}

export function Icon({ name, className }) {
  const Cmp = ICONS[name] ?? IconFlame
  return <Cmp className={className} />
}
