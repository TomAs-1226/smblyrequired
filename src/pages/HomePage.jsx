import Spine from '../components/spine/Spine'
import FabworksCode from '../components/FabworksCode'
import SponsorWall from '../components/SponsorWall'
import HomeTeasers from '../components/HomeTeasers'

// Landing page — the team and this season's robot first (the spine), then the
// title sponsor's code, the sponsors, and the way into the rest of the site.
export default function HomePage() {
  return (
    <>
      <Spine />
      <FabworksCode />
      <SponsorWall />
      <HomeTeasers />
    </>
  )
}
