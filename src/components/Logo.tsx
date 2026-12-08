import logoMark from '../assets/logo-96.webp'

export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return <img src={logoMark} alt="" width={96} height={96} className={`${className} flex-shrink-0 rounded-full`} />
}
