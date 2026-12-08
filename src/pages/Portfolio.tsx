import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Badge } from '../components/ui'
import { portfolio } from '../data/content'
import { FinalCta } from '../sections/FinalCta'

export default function Portfolio() {
  return (
    <>
      <Seo
        title="Portfolio"
        description="A look at BIGCREATER65's project approach across software development, web applications, and digital products."
        path="/portfolio/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Portfolio', path: '/portfolio/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our Work"
            title="Turning ideas into digital solutions."
            description="The projects below are clearly-labeled demonstration concepts illustrating the kind of work we do. They will be replaced with real client case studies as projects launch and are approved for sharing."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((p) => (
              <div key={p.title} className="glass-border overflow-hidden rounded-2xl bg-[var(--color-card)]">
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-blue-500/15 to-cyan-400/15 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {p.industry}
                </div>
                <div className="p-6">
                  <div className="mb-2">{p.isDemo && <Badge>Demonstration Concept</Badge>}</div>
                  <h2 className="text-base font-semibold text-white">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{p.description}</p>
                  <p className="mt-3 text-xs text-[var(--color-muted)]">{p.technology}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  )
}
