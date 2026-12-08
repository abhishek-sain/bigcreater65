// Central site configuration. Contact details are placeholders until real
// business details are supplied — search for "TODO" to find what to fill in.
export const site = {
  name: 'BIGCREATER65',
  tagline: 'Digital Innovation | Software | Growth',
  description:
    'BIGCREATER65 is a software development and digital marketing company based in Jaipur, Rajasthan, helping businesses across India and internationally build custom software, modern websites and stronger online visibility.',
  url: 'https://abhishek-sain.github.io/bigcreater65',
  // TODO: replace with the real WhatsApp number in international format, no symbols (e.g. 9198XXXXXXXX)
  whatsappNumber: 'YOUR_WHATSAPP_NUMBER',
  // TODO: replace with the real business email
  email: 'YOUR_EMAIL@bigcreater65.com',
  instagram: 'https://www.instagram.com/bigcreater65/',
  // TODO: add other social links once available
  social: {
    instagram: 'https://www.instagram.com/bigcreater65/',
  },
  location: {
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
  },
  // TODO: Formspree form ID, if/when you create one at https://formspree.io
  formspreeId: '',
} as const

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Solutions', href: '/digital-marketing/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Contact', href: '/contact/' },
]

export const footerLinks = {
  company: [
    { label: 'About Us', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Portfolio', href: '/portfolio/' },
    { label: 'Contact Us', href: '/contact/' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy/' },
    { label: 'Terms and Conditions', href: '/terms-and-conditions/' },
  ],
}
