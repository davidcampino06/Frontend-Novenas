import type { ReactNode } from 'react'
import { sectionByKey, type SectionKey } from '../../data/sections'
import Emblem from './Emblem'

type SectionHeaderProps = { sectionKey: SectionKey; title?: ReactNode; subtitle?: string; action?: ReactNode }

/** Encabezado grande y centrado de cada sección, con su emblema. */
export default function SectionHeader({ sectionKey, title, subtitle, action }: SectionHeaderProps) {
  const section = sectionByKey(sectionKey)
  return (
    <header className="section-header">
      <Emblem section={section} size="lg" />
      <p className="kicker">{section.tagline}</p>
      <h1 className="display">{title ?? section.label}</h1>
      {subtitle && <p className="lede">{subtitle}</p>}
      {action && <div className="section-header-action">{action}</div>}
    </header>
  )
}
