import { occasions } from '../config'
import { Pic } from './CakeArt'
import { btn, Reveal, wrap } from './ui'

export default function OccasionSection() {
  return (
    <section className="bg-choc py-20 text-cream md:py-28">
      <div className={wrap}>
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold md:text-6xl">For the moments worth celebrating</h2>
          <p className="mt-4 text-lg">Looking for ideas? Browse the inspiration, then contact the bakery to ask what is possible.</p>
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((o, i) => (
            <li key={o.title}>
              <Reveal delay={i * 0.06}>
                <Pic item={o} className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-2xl" />
                <h3 className="mt-4 font-display text-2xl font-bold text-butter">{o.title}</h3>
                <p className="mt-1">{o.desc}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <a href="#contact" className={`${btn} mt-10 bg-butter text-choc`}>Make an enquiry</a>
      </div>
    </section>
  )
}
