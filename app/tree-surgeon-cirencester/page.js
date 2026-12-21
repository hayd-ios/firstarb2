import LocationPage, { locationMetadata } from '../components/location-page'
import { getLocation } from '../data/locations'

const location = getLocation('cirencester')

export const metadata = locationMetadata(location)

export default function Page() {
  return <LocationPage location={location} />
}
