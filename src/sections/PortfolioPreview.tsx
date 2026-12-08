import { Container, SectionHeading, Button, Badge } from '../components/ui'
import { portfolio } from '../data/content'
import { useScrollReveal } from '../animations/useScrollReveal'

export function PortfolioPreview() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Turning ideas into digital solutions."
            description="A look at the kind of work we build — illustrative concepts shown here will be replaced with real client projects as they launch."
          />
          <Button to="/portfolio/" variant="secondary" className="mb-12">
            View Portfolio
          </Button>
        </div>

        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.slice(0, 3).map((p) => (
            <div key={p.title} data-reveal className="glass-border overflow-hidden rounded-2xl bg-[var(--color-card)]">
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-blue-500/15 to-cyan-400/15 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                {p.industry}
              </div>
              <div className="p-6">
                <div className="mb-2">{p.isDemo && <Badge>Demonstration Concept</Badge>}</div>
                <h3 className="text-base font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{p.description}</p>
                <p className="mt-3 text-xs text-[var(--color-muted)]">{p.technology}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
