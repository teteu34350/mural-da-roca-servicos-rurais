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
    <section aria-labelledby="titulo-trabalhadores">
      <h1 id="titulo-trabalhadores" className="text-3xl font-extrabold text-stone-900">Trabalhadores</h1>
      <p className="mt-1 text-lg text-stone-700">Gente da comunidade procurando serviço.</p>

      <div className="mt-5">
        <Botao cor="azul" icone={Plus} onClick={aoAnunciar}>ANUNCIAR MEU SERVIÇO</Botao>
      </div>

      <FiltroHabilidades disponiveis={disponiveis} valor={filtroValido} aoMudar={setFiltro} />

      <div className="mt-6 space-y-5">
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
