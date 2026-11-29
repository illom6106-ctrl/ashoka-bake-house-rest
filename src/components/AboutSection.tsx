import { business } from '../config'
import { CakeArtBlob } from './AboutBlob'
import { Reveal, wrap } from './ui'

export default function AboutSection() {
  return (
    <section id="about" className="bg-peach/50 py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-6xl">About {business.name}</h2>
          <p className="mt-6 max-w-md text-lg">A bakery on Main Street in Trincomalee. This page is a starting point: the owner can replace this text with the bakery's own story.</p>
        </Reveal>
        <Reveal delay={0.1}><CakeArtBlob /></Reveal>
      </div>
    </section>
  )
}
