// Tela cheia para os formulários, com botão grande de FECHAR no topo.
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Botao from './Botao'

export default function TelaCheia({ titulo, aoFechar, children }) {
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
    <div role="dialog" aria-modal="true" aria-labelledby="titulo-tela-cheia" className="fixed inset-0 z-50 flex flex-col bg-stone-50">
      <header className="border-b-2 border-stone-300 bg-white pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-3">
          <h1 id="titulo-tela-cheia" ref={tituloRef} tabIndex={-1} className="text-2xl font-extrabold text-stone-900 outline-none">
            {titulo}
          </h1>
          <Botao icone={X} larguraTotal={false} onClick={aoFechar} className="shrink-0">
            FECHAR
          </Botao>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl px-4 pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </div>
  )
}
