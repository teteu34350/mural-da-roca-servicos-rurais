// Caixas grandes para escolher tocando (sem digitar), cada uma com ícone e nome.
// multiplo = true -> pode marcar várias (caixas de marcar)
// multiplo = false -> só uma (bolinha)
import { Circle, CircleCheck, Square, SquareCheck } from 'lucide-react'
import { HABILIDADES } from '../dados/constantes'
import { ICONE_HABILIDADE } from './IconeHabilidade'
import MensagemErro from './MensagemErro'

export default function SeletorDeHabilidades({
  id,
  rotulo,
  dica,
  selecionadas = [],
  aoMudar,
  multiplo = true,
  erro,
  opcoes = HABILIDADES.map((h) => ({ id: h.id, rotulo: h.verbo, icone: ICONE_HABILIDADE[h.id] })),
  colunas = 2,
}) {
  function alternar(opcaoId) {
    if (!multiplo) return aoMudar([opcaoId])
    aoMudar(
      selecionadas.includes(opcaoId)
        ? selecionadas.filter((s) => s !== opcaoId)
        : [...selecionadas, opcaoId]
    )
  }

  const [Marcado, Vazio] = multiplo ? [SquareCheck, Square] : [CircleCheck, Circle]
  const empilhado = colunas === 3 // em 3 colunas, ícone em cima e nome embaixo

  return (
    <fieldset id={id} tabIndex={-1} className="outline-none">
      <legend className="text-xl font-bold text-stone-900">{rotulo}</legend>
      {dica && <p className="mt-1 text-lg text-stone-700">{dica}</p>}
      <div className={`mt-3 grid gap-3 ${empilhado ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {opcoes.map((op) => {
          const marcado = selecionadas.includes(op.id)
          const Indicador = marcado ? Marcado : Vazio
          const Icone = op.icone
          return (
            <button
              key={op.id}
              type="button"
              role={multiplo ? 'checkbox' : 'radio'}
              aria-checked={marcado}
              onClick={() => alternar(op.id)}
              className={[
                'relative flex min-h-16 rounded-2xl border-2 px-3 py-3 text-lg font-bold leading-tight shadow-sm transition',
                empilhado ? 'flex-col items-center justify-center gap-1 text-center' : 'items-center gap-2 text-left',
                marcado
                  ? 'border-terra-800 bg-terra-800 text-white'
                  : 'border-terra-200 bg-white text-stone-900 hover:border-terra-300 hover:bg-terra-50',
              ].join(' ')}
            >
              {Icone && (
                <Icone aria-hidden="true" className={`size-7 shrink-0 ${marcado ? 'text-white' : 'text-terra-700'}`} strokeWidth={2.25} />
              )}
              <span className={empilhado ? '' : 'flex-1'}>{op.rotulo}</span>
              <Indicador
                aria-hidden="true"
                strokeWidth={2.5}
                className={empilhado ? 'absolute right-1.5 top-1.5 size-5' : 'size-6 shrink-0'}
              />
            </button>
          )
        })}
      </div>
      {erro && <MensagemErro>{erro}</MensagemErro>}
    </fieldset>
  )
}
