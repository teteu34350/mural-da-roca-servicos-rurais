// Tela cheia para os formulários, com botão de fechar no topo.
// O ícone do topo tem a cor da ação: laranja (oferecer trabalho) ou azul (anunciar serviço).
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

const ICONES = {
  laranja: 'from-amber-400 to-orange-600 shadow-orange-500/40',
  azul: 'from-indigo-400 to-violet-600 shadow-indigo-500/40',
}

export default function TelaCheia({ titulo, cor = 'laranja', icone: Icone, aoFechar, children }) {
  const tituloRef = useRef(null)

  useEffect(() => {
    // Leva o foco para o título (bom para leitores de tela) e trava a rolagem do fundo
    tituloRef.current?.focus()
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const aoTeclar = (e) => e.key === 'Escape' && aoFechar()
    window.addEventListener('keydown', aoTeclar)
    return () => {
      document.body.style.overflow = anterior
      window.removeEventListener('keydown', aoTeclar)
    }
  }, [aoFechar])

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="titulo-tela-cheia" className="fixed inset-0 z-50 flex flex-col bg-fundo">
      <header className="relative isolate overflow-hidden bg-tinta-900 pt-[env(safe-area-inset-top)] text-white">
        <div aria-hidden="true" className="absolute -right-16 -top-20 -z-10 size-56 rounded-full bg-lima-500/25 blur-3xl" />
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-5 py-4">
          <h1 id="titulo-tela-cheia" ref={tituloRef} tabIndex={-1} className="flex items-center gap-3 text-xl font-extrabold tracking-tight outline-none">
            {Icone && (
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg ${ICONES[cor]}`}>
                <Icone aria-hidden="true" className="size-6" strokeWidth={2.5} />
              </span>
            )}
            {titulo}
          </h1>
          <button
            type="button"
            onClick={aoFechar}
            className="flex min-h-12 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-4 text-base font-bold text-white ring-1 ring-white/15 transition hover:bg-white/20"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={2.75} />
            Fechar
          </button>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl px-4 pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))]">
          <div className="sombra-cartao rounded-[1.75rem] bg-white p-5 ring-1 ring-tinta-900/[0.06]">{children}</div>
        </div>
      </div>
    </div>
  )
}
