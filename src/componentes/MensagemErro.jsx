// Aviso curto e gentil ao lado do campo com problema.
import { CircleAlert } from 'lucide-react'

export default function MensagemErro({ id, children }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-base font-semibold text-rose-700">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2.5} />
      <span>{children}</span>
    </p>
  )
}
