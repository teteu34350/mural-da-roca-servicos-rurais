// Filtro: pílulas roláveis só com as habilidades que existem agora.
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
    <div role="group" aria-labelledby="rotulo-filtro" className="mt-7">
      <p id="rotulo-filtro" className="text-sm font-bold uppercase tracking-wider text-stone-500">Filtrar por serviço</p>
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {opcoes.map(({ id, rotulo, icone: Icone }) => {
          const ativo = valor === id
          return (
            <button
              key={id ?? 'todos'}
              type="button"
              aria-pressed={ativo}
              onClick={() => aoMudar(id)}
              className={[
                'flex min-h-12 shrink-0 items-center gap-2 rounded-full px-4 text-base font-semibold whitespace-nowrap transition',
                ativo
                  ? 'bg-tinta-900 text-white shadow-lg shadow-tinta-900/20'
                  : 'bg-white text-tinta-900 ring-1 ring-tinta-900/10 hover:ring-tinta-900/25',
              ].join(' ')}
            >
              {Icone && <Icone aria-hidden="true" className={`size-5 shrink-0 ${ativo ? 'text-lima-400' : 'text-stone-500'}`} strokeWidth={2.25} />}
              {rotulo}
            </button>
          )
        })}
      </div>
    </div>
  )
}
