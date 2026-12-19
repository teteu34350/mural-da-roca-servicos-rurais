// Caixas grandes para escolher habilidades tocando (sem digitar).
// multiplo = true -> pode marcar várias (caixas de marcar)
// multiplo = false -> só uma (bolinha)
import { Circle, CircleCheck, Square, SquareCheck } from 'lucide-react'
import { HABILIDADES } from '../dados/constantes'
import MensagemErro from './MensagemErro'

export default function SeletorDeHabilidades({
  id,
  rotulo,
  dica,
  selecionadas = [],
  aoMudar,
  multiplo = true,
  erro,
  opcoes = HABILIDADES.map((h) => ({ id: h.id, rotulo: h.verbo })),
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

  const [IconeMarcado, IconeVazio] = multiplo ? [SquareCheck, Square] : [CircleCheck, Circle]

  return (
    <fieldset id={id} tabIndex={-1} className="outline-none">
      <legend className="text-xl font-bold text-stone-900">{rotulo}</legend>
      {dica && <p className="mt-1 text-lg text-stone-700">{dica}</p>}
      <div className={`mt-3 grid gap-3 ${colunas === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {opcoes.map((op) => {
          const marcado = selecionadas.includes(op.id)
          const Icone = marcado ? IconeMarcado : IconeVazio
          return (
            <button
              key={op.id}
              type="button"
              role={multiplo ? 'checkbox' : 'radio'}
              aria-checked={marcado}
              onClick={() => alternar(op.id)}
              className={[
                'flex min-h-14 items-center gap-2 rounded-2xl border-2 px-3 py-2 text-left text-lg font-bold leading-tight',
                marcado
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-400 bg-white text-stone-900 hover:bg-stone-100',
              ].join(' ')}
            >
              <Icone aria-hidden="true" className="size-7 shrink-0" strokeWidth={2.5} />
              <span>{op.rotulo}</span>
            </button>
          )
        })}
      </div>
      {erro && <MensagemErro>{erro}</MensagemErro>}
    </fieldset>
  )
}
