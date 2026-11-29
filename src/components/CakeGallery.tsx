import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cats, gallery } from '../config'
import { Pic } from './CakeArt'
import { Reveal, wrap } from './ui'

const ratios = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[5/4]']

export default function CakeGallery() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState<number | null>(null)
  const list = cat === 'All' ? gallery : gallery.filter((g) => g.cat === cat)
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length))
  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [open, list.length])
  const cur = open === null ? null : list[open]
  const ib = 'absolute grid h-12 w-12 place-items-center rounded-full bg-cream text-choc'
  return (
    <section id="gallery" className={`${wrap} py-20 md:py-28`}>
      <Reveal>
        <h2 className="font-display text-4xl font-bold md:text-6xl">Cake inspiration</h2>
        <p className="mt-4 max-w-xl">Illustrative sample images to spark ideas — not the bakery's actual products.</p>
      </Reveal>
      <div className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter gallery">
        {['All', ...cats].map((c) => (
          <button key={c} onClick={() => { setCat(c); setOpen(null) }} aria-pressed={cat === c}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${cat === c ? 'bg-rasp text-white' : 'bg-white hover:bg-peach/60'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-8 columns-2 gap-3 md:columns-3 md:gap-5">
        {list.map((g, i) => (
          <motion.button layout key={g.id} onClick={() => setOpen(i)} aria-label={`Enlarge: ${g.title}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-3xl text-left md:mb-5">
            <Pic item={g} className={`${ratios[i % 4]} w-full transition-transform duration-700 group-hover:scale-105`} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-choc/70 to-transparent p-3 text-sm font-semibold text-white md:translate-y-full md:p-4 md:transition-transform md:group-hover:translate-y-0">{g.title}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {cur && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={cur.title}
            className="fixed inset-0 z-[60] grid place-items-center bg-choc/90 p-4" onClick={() => setOpen(null)}>
            <div className="relative w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
              <Pic item={cur} eager className="aspect-[4/5] max-h-[78vh] w-full rounded-3xl" />
              <p className="mt-3 text-center font-display text-xl text-cream">{cur.title}</p>
              <button autoFocus className={`${ib} -right-2 -top-4`} aria-label="Close" onClick={() => setOpen(null)}><X /></button>
              <button className={`${ib} left-2 top-1/2`} aria-label="Previous image" onClick={() => go(-1)}><ChevronLeft /></button>
              <button className={`${ib} right-2 top-1/2`} aria-label="Next image" onClick={() => go(1)}><ChevronRight /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
