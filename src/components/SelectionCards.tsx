import { selection } from '../config'
import { Pic } from './CakeArt'
import { Reveal, wrap } from './ui'

export default function SelectionCards() {
  return (
    <section id="selection" className="bg-pista/30 py-20 md:py-28">
      <div className={wrap}>
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-6xl">Our selection</h2>
          <p className="mt-4 max-w-xl">General categories to explore. Ask the bakery what is available.</p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {selection.map((s, i) => (
            <li key={s.title} className={`${i === 4 ? 'col-span-2 lg:col-span-1' : ''} ${i % 2 ? 'lg:mt-8' : ''}`}>
              <Reveal delay={i * 0.06} className={`${s.tone} h-full rounded-[2rem] p-3 transition-transform hover:-translate-y-1`}>
                <Pic item={s} className="aspect-square w-full overflow-hidden rounded-[1.5rem]" />
                <h3 className="mt-4 px-2 font-display text-xl font-bold">{s.title}</h3>
                <p className="px-2 pb-3 pt-1 text-sm">{s.desc}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
