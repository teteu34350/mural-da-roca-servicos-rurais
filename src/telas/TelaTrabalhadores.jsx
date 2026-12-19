// Aba "Trabalhadores": quem está procurando serviço.
import { useEffect, useMemo, useState } from 'react'
import { Plus, Users } from 'lucide-react'
import Botao from '../componentes/Botao'
import CartaoTrabalhador from '../componentes/CartaoTrabalhador'
import EstadoVazio from '../componentes/EstadoVazio'
import FiltroHabilidades from '../componentes/FiltroHabilidades'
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
      <div>
        <Botao cor="azul" icone={Plus} onClick={aoAnunciar}>ANUNCIAR MEU SERVIÇO</Botao>
      </div>

      <FiltroHabilidades disponiveis={disponiveis} valor={filtroValido} aoMudar={setFiltro} />

      {visiveis.length > 0 && (
        <p className="mt-6 text-lg font-bold text-stone-700">
          {visiveis.length === 1 ? '1 pessoa no mural' : `${visiveis.length} pessoas no mural`}
        </p>
      )}

      <div className="mt-3 space-y-5">
        {lista && visiveis.length === 0 && (
          <EstadoVazio
            icone={Users}
            titulo="Ninguém anunciou ainda"
            texto="Procura serviço? Toque em ANUNCIAR MEU SERVIÇO lá em cima."
          />
        )}
        {visiveis.map((t) => <CartaoTrabalhador key={t.id} trabalhador={t} />)}
      </div>
    </section>
  )
}
