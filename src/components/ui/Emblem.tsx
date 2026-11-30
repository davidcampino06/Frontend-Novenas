import type { Section } from '../../data/sections'

/** "Logotipo" de cada sección: medallón tipo adorno navideño con el ícono adentro. */
export default function Emblem({ section, size = 'md' }: { section: Section; size?: 'sm' | 'md' | 'lg' }) {
  const Icon = section.icon
  const px = size === 'lg' ? 34 : size === 'md' ? 24 : 17
  return (
    <span className={`emblem emblem-${size} tone-${section.tone}`} aria-hidden="true">
      <span className="emblem-cap" />
      <Icon size={px} strokeWidth={2.2} />
    </span>
  )
}
