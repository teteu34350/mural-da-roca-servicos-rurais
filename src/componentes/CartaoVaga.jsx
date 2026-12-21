// Cartão de uma vaga (alguém precisando de mão de obra).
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

export default function CartaoVaga({ vaga, ordem = 0 }) {
  const categoria = habilidadePorId(vaga.habilidade)?.nome
  const titulo = tituloVaga(vaga)
  const forma = FORMAS_PAGAMENTO.find((f) => f.id === vaga.pagamento)
  const aCombinar = vaga.pagamento === 'combinar' || !vaga.valor

  return (
    <Card faixa="laranja" style={{ animationDelay: `${Math.min(ordem, 6) * 60}ms` }}>
      <div className="flex items-start gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-lg shadow-orange-500/30">
          <IconeHabilidade id={vaga.habilidade} className="size-7" />
        </div>
        <div className="min-w-0 flex-1">
          {categoria && (
            <p className="text-sm font-bold uppercase tracking-wider text-orange-700">{categoria}</p>
          )}
          <h2 className="text-xl font-extrabold leading-snug tracking-tight text-tinta-900">{titulo}</h2>
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3 rounded-2xl bg-tinta-900 px-5 py-4 text-white">
        {aCombinar ? (
          <span className="text-2xl font-extrabold tracking-tight">A combinar</span>
        ) : (
          <span className="flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tracking-tight">{formatarDinheiro(vaga.valor)}</span>
            <span className="text-lg font-semibold text-white/60">{forma?.sufixo}</span>
          </span>
        )}
        <span className="rounded-full bg-lima-400 px-2.5 py-0.5 text-sm font-bold text-tinta-900">Pagamento</span>
      </div>

      <div className="mt-4 space-y-2">
        <LinhaInfo icone="local">{vaga.local}</LinhaInfo>
        <LinhaInfo icone="pessoa">Quem contrata: <strong className="font-bold text-tinta-900">{vaga.nome}</strong></LinhaInfo>
        <LinhaInfo icone="data">{textoPublicado(vaga.publicadoEm)}</LinhaInfo>
      </div>

      <div className="mt-5">
        <BotaoWhatsApp numero={vaga.whatsapp} nome={vaga.nome} />
      </div>
    </Card>
  )
}
