import { useState, type ChangeEvent, type FormEvent } from 'react'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { business, telHref } from '../config'
import { btn, Reveal, wrap } from './ui'

const occ = ['Birthday', 'Anniversary', 'Wedding', 'Family celebration', 'Something else']
const inp = 'mt-1 min-h-12 w-full rounded-2xl border border-choc/20 bg-white px-4 py-3'
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`

export default function ContactSection() {
  const [f, setF] = useState({ name: '', contact: '', occasion: occ[0], msg: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [note, setNote] = useState('')
  const on = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (f.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.contact.trim()) && !/^[+\d][\d\s-]{6,}$/.test(f.contact.trim())) er.contact = 'Enter a valid phone number or email.'
    if (f.msg.trim().length < 10) er.msg = 'Please add a few details (at least 10 characters).'
    setErr(er); setNote('')
    if (Object.keys(er).length) return
    const text = `Hello ${business.name},\nName: ${f.name}\nContact: ${f.contact}\nOccasion: ${f.occasion}\n${f.msg}`
    if (business.whatsapp) {
      window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
      setNote('WhatsApp opened with your enquiry. Press Send there to deliver it.')
    } else if (business.email) {
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent('Enquiry')}&body=${encodeURIComponent(text)}`
      setNote('Your email app should open. Press Send there to deliver the enquiry.')
    } else {
      const ok = await navigator.clipboard?.writeText(text).then(() => true, () => false)
      setNote(`Nothing has been sent: online enquiries are not connected yet. ${ok ? 'Your enquiry text was copied. ' : ''}Please call ${business.phone}.`)
    }
  }
  const field = (k: 'name' | 'contact' | 'msg', label: string, el: 'input' | 'textarea') => {
    const P = { id: k, value: f[k], onChange: on(k), className: inp, 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${k}-e` : undefined }
    return <div><label htmlFor={k} className="font-semibold">{label}</label>{el === 'input' ? <input {...P} /> : <textarea rows={4} {...P} />}{err[k] && <p id={`${k}-e`} className="mt-1 text-sm font-semibold text-rasp">{err[k]}</p>}</div>
  }
  return (
    <section id="contact" className="rounded-t-[3rem] bg-butter/40 py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-6xl">Contact the bakery</h2>
          <address className="mt-6 space-y-2 not-italic">
            <p className="font-semibold">{business.name}</p>
            <p className="flex gap-2"><MapPin className="mt-1 h-5 w-5 shrink-0 text-rasp" />{business.address}</p>
            <p className="flex gap-2"><Phone className="mt-1 h-5 w-5 shrink-0 text-rasp" />{business.phone}</p>
          </address>
          <p className="mt-2 text-sm">Listed details — to be confirmed by the owner.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={telHref} className={`${btn} bg-rasp text-white`}><Phone className="h-5 w-5" />Call the bakery</a>
            {business.whatsapp && <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${btn} bg-pista text-choc`}><MessageCircle className="h-5 w-5" />WhatsApp</a>}
          </div>
          <iframe title="Map showing the bakery's listed address" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 h-64 w-full rounded-3xl border-0" />
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="grid gap-5 rounded-[2rem] bg-white p-6 shadow-xl shadow-choc/10 md:p-8">
            {field('name', 'Your name', 'input')}
            {field('contact', 'Phone or email', 'input')}
            <div><label htmlFor="occasion" className="font-semibold">Occasion</label><select id="occasion" value={f.occasion} onChange={on('occasion')} className={inp}>{occ.map((o) => <option key={o}>{o}</option>)}</select></div>
            {field('msg', 'Your message', 'textarea')}
            <button type="submit" className={`${btn} bg-rasp text-white`}>Send enquiry</button>
            {note && <p role="status" className="rounded-2xl bg-cream p-4 text-sm">{note}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
