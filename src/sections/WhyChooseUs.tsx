import { CheckCircle2 } from 'lucide-react'
import { Container, SectionHeading } from '../components/ui'
import { whyChooseUs } from '../data/content'
import { useScrollReveal } from '../animations/useScrollReveal'

export function WhyChooseUs() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="section-light py-20 sm:py-28">
      <Container>
        <SectionHeading light title="One digital partner. Multiple growth solutions." />
        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <div key={item.title} data-reveal className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-blue-600" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-[#0b1324]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
