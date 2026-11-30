import type { ReactNode } from 'react'

type PageTitleProps = { eyebrow: string; title: ReactNode; copy: string; action?: ReactNode; className?: string }

export default function PageTitle({ eyebrow, title, copy, action, className = '' }: PageTitleProps) {
  return (
    <div className={`page-heading ${className}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="heading-copy">{copy}</p>
      </div>
      {action}
    </div>
  )
}
