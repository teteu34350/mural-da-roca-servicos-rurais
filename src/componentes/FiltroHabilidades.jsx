// Filtro simples: botões grandes só com as habilidades que existem no mural agora.
import { LayoutGrid } from 'lucide-react'
import { habilidadePorId } from '../dados/constantes'
import { ICONE_HABILIDADE } from './IconeHabilidade'

export default function FiltroHabilidades({ disponiveis, valor, aoMudar }) {
  if (disponiveis.length < 2) return null // com 0 ou 1 tipo, filtrar não ajuda
  const opcoes = [
    { id: null, rotulo: 'Todos', icone: LayoutGrid },
    ...disponiveis.map((id) => ({ id, rotulo: habilidadePorId(id)?.nome ?? id, icone: ICONE_HABILIDADE[id] })),
  ]

  return (
    <div role="group" aria-labelledby="rotulo-filtro" className="mt-6">
      <p id="rotulo-filtro" className="text-lg font-bold text-stone-800">Mostrar só:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {opcoes.map(({ id, rotulo, icone: Icone }) => {
          const ativo = valor === id
          return (
            <button
              key={id ?? 'todos'}
              type="button"
              aria-pressed={ativo}
              onClick={() => aoMudar(id)}
              className={[
                'flex min-h-14 items-center gap-2 rounded-full border-2 px-4 text-lg font-bold shadow-sm',
                ativo ? 'border-terra-800 bg-terra-800 text-white' : 'border-terra-200 bg-white text-stone-900 hover:bg-terra-50',
              ].join(' ')}
            >
              {Icone && <Icone aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.5} />}
              {rotulo}
            </button>
          )
        })}
      </div>
    </div>
  )
}
