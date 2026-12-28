import { WhatsAppIcon } from './Icons'
import { waLink } from '../data/site'
export default function WhatsAppFab() {
  return <a className="wa-fab" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp URDHO"><WhatsAppIcon size={30} /></a>
}
