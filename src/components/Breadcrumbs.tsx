import { Link } from 'react-router-dom'
import type { BreadcrumbItem } from '../lib/seo'

export default function Breadcrumbs({
  items,
  className = '',
}: {
  items: BreadcrumbItem[]
  className?: string
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`font-tag text-[10px] uppercase tracking-[0.25em] text-mute ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" className="text-bronze">
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className="transition hover:text-bronze">
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
