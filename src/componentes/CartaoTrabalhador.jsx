// Cartão de um trabalhador (alguém procurando serviço).
import Card, { Avatar, Etiqueta, LinhaInfo } from './Card'
import BotaoWhatsApp from './BotaoWhatsApp'
import { habilidadePorId } from '../dados/constantes'
import { textoPublicado } from '../utils/formatos'

export default function CartaoTrabalhador({ trabalhador }) {
  return (
    <Card faixa="azul">
      <div className="flex items-center gap-4">
        <Avatar nome={trabalhador.nome} />
        <div className="min-w-0">
          <h2 className="text-2xl font-extrabold leading-tight text-stone-900">{trabalhador.nome}</h2>
          <p className="mt-1 text-lg text-stone-800">Mora em: {trabalhador.local}</p>
        </div>
      </div>

      <p className="mt-5 text-lg font-bold text-stone-700">Sabe fazer:</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {trabalhador.habilidades.map((id) => (
          <Etiqueta key={id} id={id}>{habilidadePorId(id)?.nome ?? id}</Etiqueta>
        ))}
      </ul>

      <div className="mt-4">
        <LinhaInfo icone="data">{textoPublicado(trabalhador.publicadoEm)}</LinhaInfo>
      </div>

      <div className="mt-5">
        <BotaoWhatsApp numero={trabalhador.whatsapp} nome={trabalhador.nome} />
      </div>
    </Card>
  )
}
