// Cabeçalho escuro da marca, com brilhos de cor, grade sutil e o título da aba.
import Logo from './Logo'

export default function Cabecalho({ titulo, subtitulo, selo }) {
  return (
    <header className="relative isolate overflow-hidden rounded-b-[2.5rem] bg-tinta-900 pt-[env(safe-area-inset-top)] text-white">
      {/* Brilhos (só enfeite) */}
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-lima-500/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 size-72 rounded-full bg-emerald-500/25 blur-3xl" />
      <div aria-hidden="true" className="grade-fundo absolute inset-0 -z-10" />

      <div className="mx-auto max-w-xl px-5 pt-5 pb-14">
        <div className="flex items-center justify-between gap-3">
          <Logo />
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white/80 backdrop-blur">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lima-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-lima-400" />
            </span>
            Comunidade
          </span>
        </div>

        <h1 className="mt-8 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight">{titulo}</h1>
        <p className="mt-2 text-lg text-white/70">{subtitulo}</p>
        {selo && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-lima-400 px-4 py-1.5 text-base font-bold text-tinta-900">
            {selo}
          </p>
        )}
      </div>
    </header>
  )
}
