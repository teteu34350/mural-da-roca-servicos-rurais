// Caixas grandes para escolher tocando (sem digitar), cada uma com ícone e nome.
// multiplo = true -> pode marcar várias (caixas de marcar)
// multiplo = false -> só uma (bolinha)
import { Check } from 'lucide-react'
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

  const empilhado = colunas === 3 // em 3 colunas, ícone em cima e nome embaixo

  return (
    <fieldset id={id} tabIndex={-1} className="outline-none">
      <legend className="text-lg font-bold tracking-tight text-tinta-900">{rotulo}</legend>
      {dica && <p className="mt-0.5 text-base text-stone-500">{dica}</p>}
      <div className={`mt-3 grid gap-2.5 ${empilhado ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {opcoes.map((op) => {
          const marcado = selecionadas.includes(op.id)
          const Icone = op.icone
          return (
            <button
              key={op.id}
              type="button"
              role={multiplo ? 'checkbox' : 'radio'}
              aria-checked={marcado}
              onClick={() => alternar(op.id)}
              className={[
                'relative flex min-h-16 rounded-2xl px-3 py-3 text-base font-semibold leading-tight transition-all duration-150 active:scale-[0.98]',
                empilhado ? 'flex-col items-center justify-center gap-1.5 text-center' : 'items-center gap-2.5 text-left',
                marcado
                  ? 'bg-tinta-900 text-white shadow-lg shadow-tinta-900/20 ring-2 ring-tinta-900'
                  : 'bg-white text-tinta-900 ring-1 ring-stone-200 hover:ring-stone-400',
              ].join(' ')}
            >
              {Icone && (
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${marcado ? 'bg-lima-400 text-tinta-900' : 'bg-stone-100 text-stone-600'}`}
                >
                  <Icone aria-hidden="true" className="size-5" strokeWidth={2.25} />
                </span>
              )}
              <span className={empilhado ? '' : 'flex-1'}>{op.rotulo}</span>
              <span
                aria-hidden="true"
                className={[
                  'flex size-5 items-center justify-center',
                  multiplo ? 'rounded-md' : 'rounded-full',
                  empilhado ? 'absolute right-2 top-2' : 'shrink-0',
                  marcado ? 'bg-lima-400 text-tinta-900' : 'ring-2 ring-stone-300',
                ].join(' ')}
              >
                {marcado && <Check className="size-3.5" strokeWidth={3.5} />}
              </span>
            </button>
          )
        })}
      </div>
      {erro && <MensagemErro>{erro}</MensagemErro>}
    </fieldset>
  )
}
