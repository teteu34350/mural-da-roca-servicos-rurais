// Filtro simples: botões grandes só com as habilidades que existem no mural agora.
import { habilidadePorId } from '../dados/constantes'

export default function FiltroHabilidades({ disponiveis, valor, aoMudar }) {
  if (disponiveis.length < 2) return null // com 0 ou 1 tipo, filtrar não ajuda
  const opcoes = [{ id: null, rotulo: 'Todos' }, ...disponiveis.map((id) => ({ id, rotulo: habilidadePorId(id)?.nome ?? id }))]

  return (
    <div role="group" aria-labelledby="rotulo-filtro" className="mt-6">
      <p id="rotulo-filtro" className="text-lg font-bold text-stone-800">Mostrar só:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {opcoes.map((op) => {
          const ativo = valor === op.id
          return (
            <button
              key={op.id ?? 'todos'}
              type="button"
              aria-pressed={ativo}
              onClick={() => aoMudar(op.id)}
              className={[
                'min-h-14 rounded-2xl border-2 px-4 text-lg font-bold',
                ativo ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-400 bg-white text-stone-900 hover:bg-stone-100',
              ].join(' ')}
            >
              {op.rotulo}
            </button>
          )
        })}
      </div>
    </div>
  )
}
