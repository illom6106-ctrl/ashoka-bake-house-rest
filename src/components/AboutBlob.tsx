import { gallery } from '../config'
import { Pic } from './CakeArt'

export const CakeArtBlob = () => (
  <div className="mx-auto w-[min(80vw,420px)] overflow-hidden rounded-[45%_55%_50%_50%/55%_45%_55%_45%] shadow-xl shadow-choc/15">
    <Pic item={gallery[2]} className="aspect-square w-full" />
  </div>
)
