// Cartão de um trabalhador (alguém procurando serviço).
import Card, { Etiqueta, LinhaInfo } from './Card'
import BotaoWhatsApp from './BotaoWhatsApp'
import { habilidadePorId } from '../dados/constantes'
import { textoPublicado } from '../utils/formatos'

export default function CartaoTrabalhador({ trabalhador }) {
  return (
    <Card>
      <h2 className="text-2xl font-extrabold leading-tight text-stone-900">{trabalhador.nome}</h2>

      <p className="sr-only">Sabe fazer:</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {trabalhador.habilidades.map((id) => (
          <Etiqueta key={id}>{habilidadePorId(id)?.nome ?? id}</Etiqueta>
        ))}
      </ul>

      <div className="mt-4 space-y-2">
        <LinhaInfo icone="local">Mora em: {trabalhador.local}</LinhaInfo>
        <LinhaInfo icone="data">{textoPublicado(trabalhador.publicadoEm)}</LinhaInfo>
      </div>

      <div className="mt-5">
        <BotaoWhatsApp numero={trabalhador.whatsapp} nome={trabalhador.nome} />
      </div>
    </Card>
  )
}
