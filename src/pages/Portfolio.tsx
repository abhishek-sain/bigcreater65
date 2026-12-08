import { useMemo, useState } from 'react'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading } from '../components/ui'
import { ProjectCard } from '../components/ProjectCard'
import { projects, projectCategories, type ProjectCategory } from '../data/projects'
import { FinalCta } from '../sections/FinalCta'

export default function Portfolio() {
  const [filter, setFilter] = useState<'All Projects' | ProjectCategory>('All Projects')

  const filtered = useMemo(
    () => (filter === 'All Projects' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <>
      <Seo
        title="Portfolio"
        description="Explore interactive demonstrations of the digital experiences and business solutions BIGCREATER65 can build for your company — live, working concept projects."
        path="/portfolio/"
        image={projects[0].image}
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Portfolio', path: '/portfolio/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our Work"
            title="Our Work. Your Next Possibility."
            description="Explore interactive demonstrations of the digital experiences and business solutions we can build for your company. Each project below is a clearly-labeled concept demo, live and fully interactive — not a static mockup."
          />

          <div className="mb-10 flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  filter === c ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300' : 'glass-border text-white/70 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  )
}
