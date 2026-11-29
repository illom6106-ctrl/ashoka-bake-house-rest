import { motion, useScroll, useTransform } from 'framer-motion'
import { gallery } from '../config'
import { Pic } from './CakeArt'
import { btn, wrap } from './ui'

const chips = [
  { i: 4, cls: '-left-3 top-[12%] w-24 md:-left-10 md:w-28', l: 'Cupcakes' },
  { i: 1, cls: '-right-3 top-[40%] w-24 md:-right-10 md:w-28', l: 'Strawberry' },
  { i: 6, cls: 'bottom-[6%] -left-2 w-24 md:-left-8 md:w-28', l: 'Butter cake' },
]

export default function Hero() {
  const { scrollY } = useScroll()
  const up = useTransform(scrollY, [0, 600], [0, -40]), down = useTransform(scrollY, [0, 600], [0, 30])
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-24 md:pb-28 md:pt-32">
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-butter/60 blur-3xl" />
      <div aria-hidden="true" className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-straw/40 blur-3xl" />
      <div className={`${wrap} relative grid items-center gap-12 md:grid-cols-[1.1fr_1fr]`}>
        <div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-display text-[clamp(2.25rem,9.5vw,5.25rem)] font-bold leading-[1.02]">A LITTLE<br />JOY, BAKED<br /><span className="text-rasp">FRESH.</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-6 max-w-md text-lg">
            Discover the sweetness of freshly baked moments and beautiful treats for life's special occasions.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#gallery" className={`${btn} bg-rasp text-white shadow-lg shadow-rasp/30`}>Explore Our Gallery</a>
            <a href="#contact" className={`${btn} bg-butter text-choc`}>Contact the Bakery</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative mx-auto aspect-[4/5] w-[min(78vw,400px)]">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[2rem] bg-straw/50" />
          <div className="relative h-full overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-2xl shadow-choc/20"><Pic item={gallery[0]} eager className="h-full w-full" /></div>
          {chips.map((c, n) => (
            <motion.div key={c.l} style={{ y: n % 2 ? down : up }} className={`absolute ${c.cls}`}>
              <div className="float rounded-2xl bg-white p-1.5 shadow-lg" style={{ animationDelay: `${n * -2}s` }}>
                <Pic item={gallery[c.i]} eager className="aspect-square w-full rounded-xl" /><p className="py-1 text-center text-xs font-semibold">{c.l}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
