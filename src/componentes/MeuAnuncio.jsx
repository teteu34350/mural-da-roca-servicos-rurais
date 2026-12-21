// Um anúncio da própria pessoa, na aba "Perfil".
// Mostra se está no ar, se está perto de vencer ou se já venceu,
// e permite RENOVAR ou EXCLUIR / ENCERRAR (com confirmação simples).
import { useState } from 'react'
import { CircleAlert, RefreshCw, Trash2 } from 'lucide-react'
import Card from './Card'
import Botao from './Botao'
import MensagemErro from './MensagemErro'
import { tituloVaga, textoValor } from './CartaoVaga'
import { DIAS_AVISO_VENCIMENTO } from '../dados/constantes'
import { dataCurta, dataVencimento, diasParaVencer } from '../utils/formatos'

export default function MeuAnuncio({ anuncio, aoExcluir, aoRenovar }) {
  const [confirmando, setConfirmando] = useState(false)
  const [erro, setErro] = useState('')

  const ehVaga = anuncio.tipo === 'vaga'
  const faltam = diasParaVencer(anuncio.publicadoEm)
  const vencido = faltam <= 0
  const pertoDeVencer = !vencido && faltam <= DIAS_AVISO_VENCIMENTO

  async function executar(acao) {
    setErro('')
    try {
      await acao(anuncio.id)
    } catch (e) {
      setErro(e.message)
    }
  }

  return (
    <Card faixa={vencido ? 'ambar' : ehVaga ? 'laranja' : 'azul'}>
      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-sm font-bold ${ehVaga ? 'bg-orange-100 text-orange-800' : 'bg-indigo-100 text-indigo-800'}`}
        >
          {ehVaga ? 'Vaga que ofereci' : 'Meu serviço'}
        </span>
        {!vencido && !pertoDeVencer && (
          <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-700">
            <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
            No ar
          </span>
        )}
      </div>
      <h3 className="mt-3 text-xl font-extrabold tracking-tight text-tinta-900">
        {ehVaga ? tituloVaga(anuncio) : anuncio.nome}
      </h3>
      {ehVaga && <p className="mt-0.5 text-lg font-semibold text-stone-700">{textoValor(anuncio)}</p>}

      {/* Situação do anúncio */}
      {vencido ? (
        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-base font-semibold text-amber-950 ring-1 ring-amber-200">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2.5} />
          <span>Venceu e saiu do ar. Renove se ainda precisar.</span>
        </p>
      ) : pertoDeVencer ? (
        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-base font-semibold text-amber-950 ring-1 ring-amber-200">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2.5} />
          <span>Sai do ar {faltam === 1 ? 'amanhã' : `em ${faltam} dias`}. Ainda precisa? Renove.</span>
        </p>
      ) : (
        <p className="mt-2 text-base text-stone-500">No ar até {dataCurta(dataVencimento(anuncio.publicadoEm))}</p>
      )}

      <div className="mt-4 space-y-2.5">
        {(vencido || pertoDeVencer) && !confirmando && (
          <Botao cor="verde" icone={RefreshCw} onClick={() => executar(aoRenovar)}>
            Renovar por mais 30 dias
          </Botao>
        )}

        {!confirmando ? (
          <Botao icone={Trash2} onClick={() => setConfirmando(true)} className="text-rose-700">
            Excluir / encerrar
          </Botao>
        ) : (
          <div role="alertdialog" aria-labelledby={`confirmar-${anuncio.id}`} className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
            <p id={`confirmar-${anuncio.id}`} className="text-lg font-extrabold text-tinta-900">
              Já conseguiu? Encerrar este anúncio?
            </p>
            <div className="mt-3 space-y-2.5">
              <Botao cor="vermelho" icone={Trash2} onClick={() => executar(aoExcluir)}>
                Sim, encerrar
              </Botao>
              <Botao onClick={() => setConfirmando(false)}>Não, deixar no ar</Botao>
            </div>
          </div>
        )}
        {erro && <MensagemErro>{erro}</MensagemErro>}
      </div>
    </Card>
  )
}
