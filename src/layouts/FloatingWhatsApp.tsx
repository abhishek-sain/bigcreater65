import { MessageCircle } from 'lucide-react'
import { site } from '../data/site'

export function FloatingWhatsApp() {
  const configured = site.whatsappNumber && site.whatsappNumber !== 'YOUR_WHATSAPP_NUMBER'
  const href = configured
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Hi! I’d like to discuss a project with BIGCREATER65.')}`
    : '/contact/'

  return (
    <a
      href={href}
      target={configured ? '_blank' : undefined}
      rel={configured ? 'noopener noreferrer' : undefined}
      aria-label="Chat with us on WhatsApp"
      title={configured ? 'Chat on WhatsApp' : 'Contact us (WhatsApp number not yet configured)'}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" fill="white" strokeWidth={0} />
    </a>
  )
}
