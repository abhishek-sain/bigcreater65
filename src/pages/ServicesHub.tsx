import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading } from '../components/ui'
import { ServiceCard } from '../components/ServiceCard'
import { softwareServices, marketingServices } from '../data/services'
import { FinalCta } from '../sections/FinalCta'

export default function ServicesHub() {
  return (
    <>
      <Seo
        title="Our Services"
        description="Explore BIGCREATER65's full range of software development and digital marketing services for businesses in Jaipur, across India, and internationally."
        path="/services/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="Technology and digital solutions built around your business."
            description="Whichever stage your business is at, we offer the software and marketing support to help it move forward."
          />

          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Software Development
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {softwareServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <p className="mb-14 mt-5 text-sm text-[var(--color-muted)]">
            Also included across these projects: API integrations, admin dashboards, and database management —
            handled as part of the relevant service above rather than as standalone offerings.
          </p>

          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Digital Marketing
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {marketingServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  )
}
