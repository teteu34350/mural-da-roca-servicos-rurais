// Tela cheia para os formulários, com botão grande de FECHAR no topo.
// O topo tem a cor da ação: laranja (oferecer trabalho) ou azul (anunciar serviço).
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Botao from './Botao'

const TOPOS = { laranja: 'bg-orange-700', azul: 'bg-blue-700' }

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
    <div role="dialog" aria-modal="true" aria-labelledby="titulo-tela-cheia" className="fixed inset-0 z-50 flex flex-col bg-creme">
      <header className={`${TOPOS[cor]} pt-[env(safe-area-inset-top)] text-white shadow-md`}>
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-3">
          <h1 id="titulo-tela-cheia" ref={tituloRef} tabIndex={-1} className="flex items-center gap-2 text-2xl font-extrabold leading-tight outline-none">
            {Icone && <Icone aria-hidden="true" className="size-8 shrink-0" strokeWidth={2.5} />}
            {titulo}
          </h1>
          <Botao icone={X} larguraTotal={false} onClick={aoFechar} className="shrink-0">
            FECHAR
          </Botao>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl px-4 pt-6 pb-[calc(2rem+env(safe-area-inset-bottom))]">
          <div className="rounded-3xl border border-terra-200 bg-white p-5 shadow-[0_4px_14px_rgba(61,39,20,0.08)]">{children}</div>
        </div>
      </div>
    </div>
  )
}
