// Cartão de uma vaga (alguém precisando de mão de obra).
import Card, { LinhaInfo } from './Card'
import BotaoWhatsApp from './BotaoWhatsApp'
import { FORMAS_PAGAMENTO, habilidadePorId } from '../dados/constantes'
import { formatarDinheiro, textoPublicado } from '../utils/formatos'

/** "R$ 25,00 / hora" ou "Valor a combinar" */
export function textoValor(vaga) {
  if (vaga.pagamento === 'combinar' || !vaga.valor) return 'Valor a combinar'
  const forma = FORMAS_PAGAMENTO.find((f) => f.id === vaga.pagamento)
  return `${formatarDinheiro(vaga.valor)} ${forma?.sufixo ?? ''}`.trim()
}

/** Nome do serviço: o que a pessoa escreveu ou o nome da habilidade */
export const tituloVaga = (vaga) => vaga.titulo || habilidadePorId(vaga.habilidade)?.nome || 'Serviço'

export default function CartaoVaga({ vaga }) {
  return (
    <Card>
      <h2 className="text-2xl font-extrabold leading-tight text-stone-900">{tituloVaga(vaga)}</h2>
      <p className="mt-2 text-3xl font-black text-stone-900">{textoValor(vaga)}</p>

      <div className="mt-4 space-y-2">
        <LinhaInfo icone="local">{vaga.local}</LinhaInfo>
        <LinhaInfo icone="pessoa">Quem contrata: <strong>{vaga.nome}</strong></LinhaInfo>
        <LinhaInfo icone="data">{textoPublicado(vaga.publicadoEm)}</LinhaInfo>
      </div>

      <div className="mt-5">
        <BotaoWhatsApp numero={vaga.whatsapp} nome={vaga.nome} />
      </div>
    </Card>
  )
}
