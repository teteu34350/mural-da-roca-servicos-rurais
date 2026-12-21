// Cartão de um trabalhador (alguém procurando serviço).
import { MapPin } from 'lucide-react'
import Card, { Avatar, Etiqueta } from './Card'
import BotaoWhatsApp from './BotaoWhatsApp'
import { habilidadePorId } from '../dados/constantes'
import { textoPublicado } from '../utils/formatos'

export default function CartaoTrabalhador({ trabalhador, ordem = 0 }) {
  return (
    <Card faixa="azul" style={{ animationDelay: `${Math.min(ordem, 6) * 60}ms` }}>
      <div className="flex items-center gap-4">
        <Avatar nome={trabalhador.nome} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-xl font-extrabold tracking-tight text-tinta-900">{trabalhador.nome}</h2>
          <p className="mt-0.5 flex items-center gap-1.5 text-base text-stone-600">
            <MapPin aria-hidden="true" className="size-4 shrink-0" strokeWidth={2.25} />
            <span className="truncate">{trabalhador.local}</span>
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm font-bold uppercase tracking-wider text-stone-500">Sabe fazer</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {trabalhador.habilidades.map((id) => (
          <Etiqueta key={id} id={id}>{habilidadePorId(id)?.nome ?? id}</Etiqueta>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
        <span className="text-base text-stone-500">{textoPublicado(trabalhador.publicadoEm)}</span>
      </div>

      <div className="mt-3">
        <BotaoWhatsApp numero={trabalhador.whatsapp} nome={trabalhador.nome} />
      </div>
    </Card>
  )
}
