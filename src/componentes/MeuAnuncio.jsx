// Um anúncio da própria pessoa, na aba "Meu Perfil".
// Mostra se está no ar, se está perto de vencer ou se já venceu,
// e permite RENOVAR ou EXCLUIR / ENCERRAR (com confirmação simples).
import { useState } from 'react'
import { CircleAlert, CircleCheck, RefreshCw, Trash2 } from 'lucide-react'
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
      <p className="text-lg font-bold text-stone-700">{ehVaga ? 'Vaga que eu ofereci' : 'Meu serviço'}</p>
      <h3 className="text-2xl font-extrabold leading-tight text-stone-900">
        {ehVaga ? tituloVaga(anuncio) : anuncio.nome}
      </h3>
      {ehVaga && <p className="mt-1 text-xl font-bold text-stone-900">{textoValor(anuncio)}</p>}

      {/* Situação do anúncio */}
      {vencido ? (
        <p className="mt-3 flex items-start gap-2 rounded-2xl bg-amber-100 p-3 text-lg font-bold text-amber-950">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-6 shrink-0" strokeWidth={2.5} />
          <span>Venceu. Não aparece mais no mural. Renove se ainda precisar.</span>
        </p>
      ) : pertoDeVencer ? (
        <p className="mt-3 flex items-start gap-2 rounded-2xl bg-amber-100 p-3 text-lg font-bold text-amber-950">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-6 shrink-0" strokeWidth={2.5} />
          <span>Sai do mural {faltam === 1 ? 'amanhã' : `em ${faltam} dias`}. Ainda precisa? Renove.</span>
        </p>
      ) : (
        <p className="mt-3 flex items-start gap-2 text-lg text-stone-800">
          <CircleCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-green-700" strokeWidth={2.5} />
          <span>No mural até {dataCurta(dataVencimento(anuncio.publicadoEm))}</span>
        </p>
      )}

      <div className="mt-4 space-y-3">
        {(vencido || pertoDeVencer) && !confirmando && (
          <Botao cor="verde" icone={RefreshCw} onClick={() => executar(aoRenovar)}>
            RENOVAR POR MAIS 30 DIAS
          </Botao>
        )}

        {!confirmando ? (
          <Botao cor="vermelho" icone={Trash2} onClick={() => setConfirmando(true)}>
            EXCLUIR / ENCERRAR
          </Botao>
        ) : (
          <div role="alertdialog" aria-labelledby={`confirmar-${anuncio.id}`} className="rounded-2xl border-2 border-red-700 bg-red-50 p-4">
            <p id={`confirmar-${anuncio.id}`} className="text-xl font-extrabold text-stone-900">
              Já conseguiu? Encerrar este anúncio?
            </p>
            <div className="mt-3 space-y-3">
              <Botao cor="vermelho" icone={Trash2} onClick={() => executar(aoExcluir)}>
                SIM, ENCERRAR
              </Botao>
              <Botao onClick={() => setConfirmando(false)}>NÃO, DEIXAR NO MURAL</Botao>
            </div>
          </div>
        )}
        {erro && <MensagemErro>{erro}</MensagemErro>}
      </div>
    </Card>
  )
}
