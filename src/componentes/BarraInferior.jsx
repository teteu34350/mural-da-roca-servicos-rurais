// Barra fixa no rodapé com as 3 abas (ícone + texto), estilo aplicativo.
import { CircleUser, Users, Wrench } from 'lucide-react'

export const ABAS = [
  { id: 'vagas', rotulo: 'Vagas', icone: Wrench, titulo: 'Vagas de trabalho', subtitulo: 'Gente da comunidade precisando de ajuda.' },
  { id: 'trabalhadores', rotulo: 'Trabalhadores', icone: Users, titulo: 'Trabalhadores', subtitulo: 'Gente da comunidade procurando serviço.' },
  { id: 'perfil', rotulo: 'Meu Perfil', icone: CircleUser, titulo: 'Meu Perfil', subtitulo: 'Seus dados e seus anúncios.' },
]

export default function BarraInferior({ abaAtiva, aoTrocar }) {
  return (
    <nav
      aria-label="Telas do mural"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-terra-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(61,39,20,0.10)]"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-3 gap-2 p-2">
        {ABAS.map(({ id, rotulo, icone: Icone }) => {
          const ativa = abaAtiva === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => aoTrocar(id)}
                aria-current={ativa ? 'page' : undefined}
                className={[
                  'flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-base font-bold leading-tight transition',
                  ativa ? 'bg-terra-800 text-white shadow-md' : 'text-stone-700 hover:bg-terra-50',
                ].join(' ')}
              >
                <Icone aria-hidden="true" className="size-8" strokeWidth={ativa ? 2.75 : 2} />
                <span>{rotulo}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
