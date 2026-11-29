import { Phone } from 'lucide-react'
import { telHref } from '../config'

export default function FloatingContactButton() {
  return (
    <a href={telHref} aria-label="Call the bakery" className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-rasp text-white shadow-xl transition-transform hover:scale-110 active:scale-95 md:hidden"><Phone /></a>
  )
}
