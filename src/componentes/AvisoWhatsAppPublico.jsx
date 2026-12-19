// Aviso curto, antes de publicar, de que o número ficará visível.
import { Eye } from 'lucide-react'

export default function AvisoWhatsAppPublico() {
  return (
    <p className="flex items-start gap-3 rounded-2xl border-2 border-amber-600 bg-amber-50 p-4 text-lg text-stone-900">
      <Eye aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-amber-800" strokeWidth={2.5} />
      <span>
        <strong>Atenção:</strong> seu número de WhatsApp vai aparecer para todo mundo da comunidade.
      </span>
    </p>
  )
}
