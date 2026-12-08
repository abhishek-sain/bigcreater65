import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Service } from '../data/services'
import { iconMap } from './iconMap'

export function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon]

  return (
    <Link
      to={`/${service.slug}/`}
      data-reveal
      className="glass-border group flex flex-col rounded-2xl bg-[var(--color-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20">
        {Icon && <Icon className="h-5 w-5 text-cyan-300" aria-hidden="true" />}
      </div>
      <h3 className="mt-5 text-base font-semibold text-white">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">{service.shortDescription}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300">
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  )
}
