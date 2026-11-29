import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { asset, business } from '../config'
import { wrap } from './ui'

export const links: [string, string][] = [['Home', '#top'], ['About', '#about'], ['Gallery', '#gallery'], ['Our Selection', '#selection'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const cta = 'rounded-full bg-rasp px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95'
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/80 backdrop-blur-md">
      <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="#top" aria-label={`${business.name} — home`}><img src={asset('logo.svg')} alt={`${business.name} logo concept`} width={165} height={44} className="h-11 w-auto" /></a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map(([l, h]) => <li key={h}><a href={h} className="font-medium transition-colors hover:text-rasp">{l}</a></li>)}
          <li><a href="#contact" className={cta}>Make an enquiry</a></li>
        </ul>
        <button className="grid h-12 w-12 place-items-center md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-cream px-5 pb-5 md:hidden">
            {links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-choc/10 py-4 text-xl font-display">{l}</a></li>)}
            <li className="pt-5"><a href="#contact" onClick={() => setOpen(false)} className={`${cta} block text-center text-base`}>Make an enquiry</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
