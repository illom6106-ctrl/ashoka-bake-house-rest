// All editable content lives here.
export const business = {
  name: 'Ashoka Bake House & Rest',
  address: '168 Main Street, Trincomalee, Sri Lanka',
  phone: '+94 26 222 2010', // publicly listed number — owner to confirm
  whatsapp: '', // digits only, e.g. '9477xxxxxxx'. Leave empty until a WhatsApp-enabled number is confirmed.
  email: '', // optional; enables mailto enquiries when set
}
export const asset = (p: string) => import.meta.env.BASE_URL + p
export const telHref = `tel:${business.phone.replace(/[^+\d]/g, '')}`

export type Kind = 'drip' | 'strawberry' | 'floral' | 'wedding' | 'cupcake' | 'pastry' | 'butter' | 'candles' | 'bread'
export type Item = { kind: Kind; alt: string; photo?: string } // photo: e.g. 'images/drip.webp'

export const cats = ['Celebration Cakes', 'Birthday Inspiration', 'Cupcakes', 'Chocolate Treats', 'Wedding Inspiration']
export const gallery: (Item & { id: string; cat: string; title: string })[] = [
  { id: 'g1', kind: 'drip', cat: cats[0], title: 'Chocolate drip', alt: 'Illustration of a chocolate drip celebration cake topped with berries' },
  { id: 'g2', kind: 'strawberry', cat: cats[0], title: 'Strawberry cream', alt: 'Illustration of a strawberry cream cake' },
  { id: 'g3', kind: 'floral', cat: cats[1], title: 'Pink floral', alt: 'Illustration of a pink floral birthday cake' },
  { id: 'g4', kind: 'wedding', cat: cats[4], title: 'White tiered', alt: 'Illustration of an elegant white two-tier wedding cake' },
  { id: 'g5', kind: 'cupcake', cat: cats[2], title: 'Colourful cupcakes', alt: 'Illustration of three cupcakes with colourful frosting' },
  { id: 'g6', kind: 'pastry', cat: cats[3], title: 'Chocolate & dessert', alt: 'Illustration of a chocolate éclair, macaron and strawberry' },
  { id: 'g7', kind: 'butter', cat: cats[0], title: 'Classic butter cake', alt: 'Illustration of a classic golden butter cake' },
  { id: 'g8', kind: 'candles', cat: cats[1], title: 'Candles & wishes', alt: 'Illustration of a pink birthday cake with lit candles' },
]
export const selection: (Item & { title: string; desc: string; tone: string })[] = [
  { title: 'Cakes', desc: 'Inspiration for layered, frosted and decorated cakes.', kind: 'strawberry', alt: 'Illustration of a strawberry cake', tone: 'bg-straw/25' },
  { title: 'Bread & Buns', desc: 'Everyday bakes, golden and soft.', kind: 'bread', alt: 'Illustration of a bread loaf', tone: 'bg-butter/50' },
  { title: 'Pastries', desc: 'Light, flaky and filled treats.', kind: 'pastry', alt: 'Illustration of pastries', tone: 'bg-pista/60' },
  { title: 'Sweet Treats', desc: 'Small bites for sharing or keeping.', kind: 'butter', alt: 'Illustration of a butter cake', tone: 'bg-peach/60' },
  { title: 'Cupcakes', desc: 'Single-serve cakes with colourful frosting.', kind: 'cupcake', alt: 'Illustration of cupcakes', tone: 'bg-rasp/15' },
]
export const occasions: (Item & { title: string; desc: string })[] = [
  { title: 'Birthdays', desc: 'Candles, colour and a cake to gather around.', kind: 'candles', alt: 'Illustration of a birthday cake with candles' },
  { title: 'Anniversaries', desc: 'Something sweet to mark the years.', kind: 'strawberry', alt: 'Illustration of a strawberry cake' },
  { title: 'Weddings', desc: 'Tiered and elegant cake ideas.', kind: 'wedding', alt: 'Illustration of a white wedding cake' },
  { title: 'Family celebrations', desc: 'Cakes for the moments that bring everyone together.', kind: 'floral', alt: 'Illustration of a floral cake' },
]
