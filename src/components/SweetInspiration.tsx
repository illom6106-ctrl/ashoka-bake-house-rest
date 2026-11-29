import { Reveal, wrap } from './ui'

export default function SweetInspiration() {
  return (
    <section className="relative -mt-10 overflow-hidden rounded-t-[3rem] bg-gradient-to-br from-straw to-peach py-20 md:py-28">
      <div aria-hidden="true" className="absolute -right-16 top-10 h-56 w-56 rounded-full bg-butter/70" />
      <div aria-hidden="true" className="absolute -bottom-16 left-8 h-40 w-40 rounded-full bg-pista/70" />
      <div className={`${wrap} relative`}>
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl">Sweetness, layer by layer.</h2>
          <p className="mt-6 max-w-lg text-lg">From soft sponge to glossy chocolate and bright frosting, a bakery is full of small details worth looking at. Browse some ideas, then get in touch with the bakery.</p>
        </Reveal>
      </div>
    </section>
  )
}
