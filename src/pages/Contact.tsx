import { Mail, MessageCircle, MapPin } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading } from '../components/ui'
import { ContactForm } from './ContactForm'
import { InstagramIcon } from '../components/InstagramIcon'
import { site } from '../data/site'

export default function Contact() {
  const whatsappConfigured = site.whatsappNumber !== 'YOUR_WHATSAPP_NUMBER'
  const emailConfigured = site.email !== 'YOUR_EMAIL@bigcreater65.com'

  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with BIGCREATER65 to discuss a software development or digital marketing project. Based in Jaipur, serving clients across India and internationally."
        path="/contact/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's talk about your project."
            description="Tell us a bit about your business and what you're trying to build — we'll follow up to schedule a conversation."
          />

          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-4">
              <ContactInfoCard
                icon={MessageCircle}
                label="WhatsApp"
                value={whatsappConfigured ? site.whatsappNumber : 'Coming soon'}
                href={whatsappConfigured ? `https://wa.me/${site.whatsappNumber}` : undefined}
              />
              <ContactInfoCard
                icon={Mail}
                label="Email"
                value={emailConfigured ? site.email : 'Coming soon'}
                href={emailConfigured ? `mailto:${site.email}` : undefined}
              />
              <ContactInfoCard icon={InstagramIcon} label="Instagram" value="@bigcreater65" href={site.social.instagram} />
              <ContactInfoCard icon={MapPin} label="Location" value={`${site.location.city}, ${site.location.state}, ${site.location.country}`} />
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  )
}

function ContactInfoCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail | typeof InstagramIcon
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="glass-border flex items-center gap-4 rounded-xl bg-[var(--color-card)] p-5">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-400/20">
        <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs text-[var(--color-muted)]">{label}</p>
        <p className="text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  )

  if (!href) return content
  const isExternal = href.startsWith('http')
  return (
    <a href={href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
      {content}
    </a>
  )
}
