import { useState, type FormEvent } from 'react'
import { Loader2, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Button } from '../components/ui'
import { site } from '../data/site'

const serviceOptions = [
  'Website Development',
  'Custom Software Development',
  'Web Applications',
  'Mobile Applications',
  'SaaS Development',
  'CRM / ERP',
  'Digital Marketing',
  'Social Media Marketing',
  'Other',
]

const budgetOptions = ['Under ₹25,000', '₹25,000 – ₹1,00,000', '₹1,00,000 – ₹5,00,000', '₹5,00,000+', 'Not sure yet']

type FormState = {
  name: string
  business: string
  email: string
  phone: string
  location: string
  service: string
  budget: string
  description: string
  consent: boolean
  // honeypot field — real users never fill this in; bots usually do
  website: string
}

const initialState: FormState = {
  name: '',
  business: '',
  email: '',
  phone: '',
  location: '',
  service: '',
  budget: '',
  description: '',
  consent: false,
  website: '',
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<Status>('idle')

  const formspreeConfigured = Boolean(site.formspreeId)
  const emailConfigured = site.email !== 'YOUR_EMAIL@bigcreater65.com'

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.phone.trim()) next.phone = 'Please enter a phone number.'
    if (!form.service) next.service = 'Please select the service you need.'
    if (!form.description.trim()) next.description = 'Please tell us a little about your project.'
    if (!form.consent) next.consent = 'Please confirm you agree to be contacted about your inquiry.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function buildSummary() {
    return [
      `Name: ${form.name}`,
      form.business && `Business: ${form.business}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.location && `Location: ${form.location}`,
      `Service: ${form.service}`,
      form.budget && `Budget: ${form.budget}`,
      '',
      form.description,
    ]
      .filter(Boolean)
      .join('\n')
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (form.website) return // honeypot tripped — silently ignore
    if (!validate()) return

    setStatus('submitting')

    if (formspreeConfigured) {
      try {
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (res.ok) {
          setStatus('success')
          setForm(initialState)
        } else {
          setStatus('error')
        }
      } catch {
        setStatus('error')
      }
      return
    }

    if (!emailConfigured) {
      // Neither Formspree nor a real email address is configured yet — refuse to
      // construct a mailto to the placeholder domain and silently claim success.
      setStatus('error')
      return
    }

    // No Formspree configured yet, but a real email is — fall back to a pre-filled
    // email draft via mailto, which works without any backend since it's handled
    // entirely by the browser/OS (no data leaves the browser unless the user sends it).
    const subject = encodeURIComponent(`Project Inquiry: ${form.service} — ${form.name}`)
    const body = encodeURIComponent(buildSummary())
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus('success')
    setForm(initialState)
  }

  if (status === 'success') {
    return (
      <div className="glass-border flex flex-col items-center rounded-2xl bg-[var(--color-card)] p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-400" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-white">
          {formspreeConfigured ? 'Your inquiry has been sent.' : 'Your email draft is ready.'}
        </h3>
        <p className="mt-2 max-w-sm text-sm text-[var(--color-muted)]">
          {formspreeConfigured
            ? 'Thank you for reaching out — we’ll get back to you shortly.'
            : 'We’ve opened your email app with the details filled in — just hit send from there.'}
        </p>
        <Button className="mt-6" onClick={() => setStatus('idle')}>
          Send another inquiry
        </Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="glass-border space-y-5 rounded-2xl bg-[var(--color-card)] p-6 sm:p-8">
      {!formspreeConfigured && (
        <p className="rounded-lg bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-300">
          Online form submission isn&rsquo;t connected to a backend yet (GitHub Pages can&rsquo;t process forms on its
          own). Submitting below will open a pre-filled email to {emailConfigured ? site.email : 'our team (email not yet configured)'}.
          To accept inquiries directly on the site, create a free form at{' '}
          <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="underline">
            formspree.io
          </a>{' '}
          and add the form ID to <code>src/data/site.ts</code>.
        </p>
      )}

      {/* Honeypot — hidden from real visitors, left blank by them; bots often fill every field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field blank</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update('website', e.target.value)} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="name" error={errors.name} required>
          <input id="name" className={inputClass} value={form.name} onChange={(e) => update('name', e.target.value)} />
        </Field>
        <Field label="Business Name" htmlFor="business" error={errors.business}>
          <input id="business" className={inputClass} value={form.business} onChange={(e) => update('business', e.target.value)} />
        </Field>
        <Field label="Email Address" htmlFor="email" error={errors.email} required>
          <input id="email" type="email" className={inputClass} value={form.email} onChange={(e) => update('email', e.target.value)} />
        </Field>
        <Field label="Phone Number" htmlFor="phone" error={errors.phone} required>
          <input id="phone" type="tel" className={inputClass} value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </Field>
        <Field label="City / Country" htmlFor="location" error={errors.location}>
          <input id="location" className={inputClass} value={form.location} onChange={(e) => update('location', e.target.value)} />
        </Field>
        <Field label="Required Service" htmlFor="service" error={errors.service} required>
          <select id="service" className={inputClass} value={form.service} onChange={(e) => update('service', e.target.value)}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Estimated Budget" htmlFor="budget" error={errors.budget}>
        <select id="budget" className={inputClass} value={form.budget} onChange={(e) => update('budget', e.target.value)}>
          <option value="">Select a range</option>
          {budgetOptions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Project Description" htmlFor="description" error={errors.description} required>
        <textarea
          id="description"
          rows={5}
          className={inputClass}
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-transparent"
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
          />
          <span>I agree to be contacted about my inquiry and understand my details will be used only for that purpose.</span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-red-400">{errors.consent}</p>}
      </div>

      {status === 'error' && (
        <p className="flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertTriangle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {formspreeConfigured || emailConfigured
            ? 'Something went wrong sending your inquiry. Please try again, or reach us directly via WhatsApp or Instagram.'
            : 'Online submission isn’t configured yet (no Formspree form or email address set). Please reach us directly via WhatsApp or Instagram for now.'}
        </p>
      )}

      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
          </>
        ) : (
          'Send Inquiry'
        )}
      </Button>
    </form>
  )
}

const inputClass =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40'

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-white">
        {label}
        {required && <span className="text-cyan-300"> *</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
