// Aviso curto, antes de publicar, de que o número ficará visível.
import { Eye } from 'lucide-react'

export default function AvisoWhatsAppPublico() {
  return (
    <p className="flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-base text-amber-950 ring-1 ring-amber-200">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-amber-950">
        <Eye aria-hidden="true" className="size-5" strokeWidth={2.5} />
      </span>
      <span>
        <strong className="font-bold">Atenção:</strong> seu número de WhatsApp vai aparecer para todo mundo da comunidade.
      </span>
    </p>
  )
}
