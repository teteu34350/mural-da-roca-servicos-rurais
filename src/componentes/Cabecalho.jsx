// Cabeçalho verde com o nome do mural, o título da aba e um desenho simples de morros e sol.
import { Sprout } from 'lucide-react'

export default function Cabecalho({ titulo, subtitulo }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-green-800 to-green-900 pt-[env(safe-area-inset-top)] text-white">
      {/* Sol (só enfeite) */}
      <div aria-hidden="true" className="absolute -right-6 top-4 size-28 rounded-full bg-amber-300/90 shadow-[0_0_60px_20px_rgba(252,211,77,0.35)]" />

      <div className="relative mx-auto max-w-xl px-4 pt-4 pb-16">
        <p className="flex items-center gap-2 text-lg font-bold text-green-100">
          <Sprout aria-hidden="true" className="size-7" strokeWidth={2.5} />
          Mural da Roça
        </p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight drop-shadow-sm">{titulo}</h1>
        <p className="mt-1 text-lg text-green-50">{subtitulo}</p>
      </div>

      {/* Morros: o último tem a cor do fundo, para "encaixar" no resto da tela */}
      <svg aria-hidden="true" viewBox="0 0 400 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-12 w-full">
        <path d="M0 35 Q60 5 130 28 T260 22 T400 30 V60 H0Z" fill="#15803d" />
        <path d="M0 45 Q90 20 190 40 T400 38 V60 H0Z" fill="#16a34a" opacity="0.55" />
        <path d="M0 52 Q120 38 230 50 T400 48 V60 H0Z" fill="#f6f0e4" />
      </svg>
    </header>
  )
}
