import WhySponsor from '../components/WhySponsor'
import Tiers from '../components/Tiers'
import FabworksCode from '../components/FabworksCode'

// Why sponsor + where the money goes, then tiers, logo wall, and the packet; then the way to help
// without sponsoring: Fabworks donates part of every order that carries our code.
export default function SponsorPage() {
  return (
    <>
      <WhySponsor />
      <Tiers />
      <FabworksCode eyebrow="Support us without sponsoring" id="fabworks-code" />
    </>
  )
}
