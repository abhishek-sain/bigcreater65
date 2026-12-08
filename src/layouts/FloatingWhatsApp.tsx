import { MessageCircle } from 'lucide-react'
import { whatsappHref } from '../data/site'

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BIGCREATER65 on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/50 motion-safe:animate-ping" aria-hidden="true" />
      <MessageCircle className="h-6 w-6" fill="white" strokeWidth={0} aria-hidden="true" />
    </a>
  )
}
