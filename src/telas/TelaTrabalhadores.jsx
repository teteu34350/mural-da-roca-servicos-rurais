// Aba "Pessoas": quem está procurando serviço.
import { useEffect, useMemo, useState } from 'react'
import { Plus, Users } from 'lucide-react'
import CartaoTrabalhador from '../componentes/CartaoTrabalhador'
import EstadoVazio from '../componentes/EstadoVazio'
import FiltroHabilidades from '../componentes/FiltroHabilidades'
import ChamadaAcao from '../componentes/ChamadaAcao'
import { listarTrabalhadores } from '../dados/storage'
import { HABILIDADES } from '../dados/constantes'

export default function TelaTrabalhadores({ versao, aoAnunciar }) {
  const [lista, setLista] = useState(null)
  const [filtro, setFiltro] = useState(null)

  useEffect(() => {
    listarTrabalhadores().then(setLista).catch(() => setLista([]))
  }, [versao])

  const disponiveis = useMemo(
    () => HABILIDADES.map((h) => h.id).filter((id) => lista?.some((t) => t.habilidades.includes(id))),
    [lista]
  )
  const filtroValido = disponiveis.includes(filtro) ? filtro : null
  const visiveis = (lista ?? []).filter((t) => !filtroValido || t.habilidades.includes(filtroValido))

  return (
    <section>
      <ChamadaAcao
        cor="azul"
        icone={Plus}
        titulo="Está procurando serviço?"
        texto="Mostre o que você sabe fazer e receba chamadas."
        rotulo="Anunciar meu serviço"
        aoTocar={aoAnunciar}
      />

      <FiltroHabilidades disponiveis={disponiveis} valor={filtroValido} aoMudar={setFiltro} />

      {visiveis.length > 0 && (
        <p className="mt-7 flex items-baseline gap-2 text-stone-500">
          <span className="text-2xl font-extrabold tracking-tight text-tinta-900">{visiveis.length}</span>
          <span className="text-base font-semibold">{visiveis.length === 1 ? 'pessoa disponível' : 'pessoas disponíveis'}</span>
        </p>
      )}

      <div className="mt-3 space-y-4">
        {lista && visiveis.length === 0 && (
          <EstadoVazio
            icone={Users}
            titulo="Ninguém anunciou ainda"
            texto="Procura serviço? Toque em Anunciar meu serviço lá em cima."
          />
        )}
        {visiveis.map((t, i) => <CartaoTrabalhador key={t.id} trabalhador={t} ordem={i} />)}
      </div>
    </section>
  )
}
