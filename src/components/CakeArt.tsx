import { asset, type Item, type Kind } from '../config'

type Style = { bg: [string, string]; body?: string; top?: string; deco?: 'berries' | 'flowers' | 'candles'; drip?: boolean; tiers?: boolean }
const S: Record<Kind, Style> = {
  drip: { bg: ['#FFC4A8', '#FFF8EF'], body: '#6B4339', top: '#49302B', deco: 'berries', drip: true },
  strawberry: { bg: ['#FFD6DE', '#FFF8EF'], body: '#FFF1F3', top: '#F47C91', deco: 'berries' },
  floral: { bg: ['#F47C91', '#FFC4A8'], body: '#FFE3E8', top: '#FFFFFF', deco: 'flowers' },
  wedding: { bg: ['#B9D8A3', '#FFF8EF'], body: '#FFFFFF', top: '#FFF8EF', deco: 'flowers', tiers: true },
  butter: { bg: ['#FFD36A', '#FFF8EF'], body: '#FFC857', top: '#FFE9A8' },
  candles: { bg: ['#FFC4A8', '#FFD36A'], body: '#F47C91', top: '#FFF8EF', deco: 'candles' },
  cupcake: { bg: ['#B9D8A3', '#FFF8EF'] },
  pastry: { bg: ['#FFD36A', '#FFF8EF'] },
  bread: { bg: ['#FFC4A8', '#FFF8EF'] },
}

export default function CakeArt({ kind, label, className = '' }: { kind: Kind; label: string; className?: string }) {
  const s = S[kind], id = `bg-${kind}`, y = s.tiers ? 48 : 84
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={className}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={s.bg[0]} /><stop offset="1" stopColor={s.bg[1]} /></linearGradient></defs>
      <rect width="200" height="200" fill={`url(#${id})`} />
      <circle cx="160" cy="40" r="26" fill="#fff" opacity=".28" />
      <ellipse cx="100" cy="160" rx="74" ry="10" fill="#fff" opacity=".85" />
      {s.body && <>
        <rect x="48" y="96" width="104" height="62" rx="10" fill={s.body} />
        {s.tiers && <><rect x="68" y="58" width="64" height="40" rx="8" fill={s.body} /><rect x="64" y="52" width="72" height="14" rx="7" fill={s.top} /><rect x="48" y="130" width="104" height="6" fill="#B9D8A3" /></>}
        <rect x="44" y="88" width="112" height="22" rx="11" fill={s.top} />
        {s.drip && <path d="M48 104q6 22 12 0q6 30 14 0q6 18 12 0q6 26 14 0q6 20 12 0q6 24 14 0v-6H48z" fill={s.top} />}
        {s.deco === 'berries' && [76, 100, 124].map((x) => <circle key={x} cx={x} cy={y} r="8" fill="#C93662" />)}
        {s.deco === 'flowers' && [76, 100, 124].map((x) => <g key={x}><circle cx={x} cy={y} r="8" fill="#F47C91" /><circle cx={x} cy={y} r="3" fill="#FFD36A" /></g>)}
        {s.deco === 'candles' && [84, 100, 116].map((x) => <g key={x}><rect x={x - 2.5} y="62" width="5" height="24" fill="#FFD36A" /><ellipse cx={x} cy="56" rx="4" ry="6" fill="#FF9F43" /></g>)}
      </>}
      {kind === 'cupcake' && [52, 100, 148].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 20} 126h40l-6 32h-28z`} fill="#FFD36A" />
          <circle cx={x} cy="118" r="18" fill={i === 1 ? '#FFF8EF' : '#FFC4A8'} /><circle cx={x} cy="102" r="12" fill={i === 1 ? '#F47C91' : '#fff'} /><circle cx={x} cy="90" r="5" fill="#C93662" />
        </g>
      ))}
      {kind === 'pastry' && <>
        <rect x="32" y="112" width="92" height="30" rx="15" fill="#49302B" /><rect x="40" y="106" width="76" height="14" rx="7" fill="#6B4339" />
        <path d="M50 114q10-6 20 0t20 0t20 0" stroke="#FFF8EF" fill="none" strokeWidth="3" />
        <circle cx="148" cy="130" r="20" fill="#F47C91" /><circle cx="148" cy="130" r="13" fill="#FFF1F3" /><circle cx="150" cy="92" r="13" fill="#C93662" />
      </>}
      {kind === 'bread' && <><ellipse cx="100" cy="130" rx="64" ry="32" fill="#D9954A" /><path d="M70 112l14 28M98 108l14 30M126 112l12 26" stroke="#F2C27A" strokeWidth="6" strokeLinecap="round" /></>}
    </svg>
  )
}

export function Pic({ item, className = '', eager = false }: { item: Item; className?: string; eager?: boolean }) {
  return item.photo
    ? <img src={asset(item.photo)} alt={item.alt} width={1000} height={1200} loading={eager ? 'eager' : 'lazy'} className={`object-cover ${className}`} />
    : <CakeArt kind={item.kind} label={item.alt} className={className} />
}
