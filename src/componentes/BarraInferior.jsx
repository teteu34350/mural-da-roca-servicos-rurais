// Barra flutuante no rodapé com as 3 abas (ícone + texto), estilo aplicativo.
import { CircleUser, Users, Wrench } from 'lucide-react'

export const ABAS = [
  { id: 'vagas', rotulo: 'Vagas', icone: Wrench, titulo: 'Vagas de trabalho', subtitulo: 'Gente da comunidade precisando de ajuda.' },
  { id: 'trabalhadores', rotulo: 'Pessoas', icone: Users, titulo: 'Quem quer trabalhar', subtitulo: 'Gente da comunidade procurando serviço.' },
  { id: 'perfil', rotulo: 'Perfil', icone: CircleUser, titulo: 'Meu perfil', subtitulo: 'Seus dados e seus anúncios.' },
]

export default function BarraInferior({ abaAtiva, aoTrocar }) {
  return (
    <nav
      aria-label="Telas do aplicativo"
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
    >
      <ul className="mx-auto grid max-w-md grid-cols-3 gap-1 rounded-[1.75rem] border border-white/10 bg-tinta-900/90 p-1.5 shadow-[0_20px_40px_-12px_rgba(5,15,10,0.55)] backdrop-blur-xl">
        {ABAS.map(({ id, rotulo, icone: Icone }) => {
          const ativa = abaAtiva === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => aoTrocar(id)}
                aria-current={ativa ? 'page' : undefined}
                className={[
                  'flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-[1.35rem] px-1 py-2 text-base font-bold leading-tight transition-all duration-200',
                  ativa ? 'bg-lima-400 text-tinta-900 shadow-[0_6px_20px_-6px_rgba(197,242,92,0.7)]' : 'text-white/65 hover:text-white',
                ].join(' ')}
              >
                <Icone aria-hidden="true" className="size-7" strokeWidth={ativa ? 2.5 : 2} />
                <span>{rotulo}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
