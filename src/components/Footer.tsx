import { asset, business } from '../config'
import { links } from './Navbar'
import { wrap } from './ui'

export default function Footer() {
  return (
    <footer className="bg-choc pb-24 pt-14 text-cream md:pb-10">
      <div className={`${wrap} flex flex-col gap-8 md:flex-row md:items-start md:justify-between`}>
        <div>
          <img src={asset('logo-light.svg')} alt={`${business.name} logo concept`} width={165} height={44} loading="lazy" className="h-11 w-auto" />
          <p className="mt-3 text-sm">{business.address}</p>
        </div>
        <nav aria-label="Footer"><ul className="grid gap-2">{links.map(([l, h]) => <li key={h}><a href={h} className="hover:text-butter">{l}</a></li>)}</ul></nav>
      </div>
      <div className={`${wrap} mt-10 border-t border-cream/15 pt-6 text-xs text-cream/70`}>
        <p>Independent website concept prepared for owner review. Business details and imagery are subject to confirmation.</p>
        <p className="mt-1">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
