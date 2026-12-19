// Cartão de uma vaga (alguém precisando de mão de obra).
import { Banknote } from 'lucide-react'
import Card, { LinhaInfo } from './Card'
import BotaoWhatsApp from './BotaoWhatsApp'
import IconeHabilidade from './IconeHabilidade'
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
  const categoria = habilidadePorId(vaga.habilidade)?.nome
  const titulo = tituloVaga(vaga)

  return (
    <Card faixa="laranja">
      <div className="flex items-start gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-800">
          <IconeHabilidade id={vaga.habilidade} className="size-8" />
        </div>
        <div className="min-w-0">
          {categoria && categoria !== titulo && (
            <p className="text-base font-bold uppercase tracking-wide text-orange-800">{categoria}</p>
          )}
          <h2 className="text-2xl font-extrabold leading-tight text-stone-900">{titulo}</h2>
        </div>
      </div>

      <p className="mt-4 flex items-center gap-3 rounded-2xl bg-creme px-4 py-3">
        <Banknote aria-hidden="true" className="size-8 shrink-0 text-terra-700" strokeWidth={2.25} />
        <span className="text-3xl font-black text-stone-900">{textoValor(vaga)}</span>
      </p>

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
