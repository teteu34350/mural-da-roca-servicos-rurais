// Aba "Vagas": serviços oferecidos por quem precisa de mão de obra.
import { useEffect, useMemo, useState } from 'react'
import { Plus, Wrench } from 'lucide-react'
import CartaoVaga from '../componentes/CartaoVaga'
import EstadoVazio from '../componentes/EstadoVazio'
import FiltroHabilidades from '../componentes/FiltroHabilidades'
import ChamadaAcao from '../componentes/ChamadaAcao'
import { listarVagas } from '../dados/storage'
import { HABILIDADES } from '../dados/constantes'

export default function TelaVagas({ versao, aoOferecer }) {
  const [vagas, setVagas] = useState(null)
  const [filtro, setFiltro] = useState(null)

  useEffect(() => {
    listarVagas().then(setVagas).catch(() => setVagas([]))
  }, [versao])

  // Só mostra no filtro as habilidades que têm vaga agora, na ordem da lista fixa
  const disponiveis = useMemo(
    () => HABILIDADES.map((h) => h.id).filter((id) => vagas?.some((v) => v.habilidade === id)),
    [vagas]
  )
  const filtroValido = disponiveis.includes(filtro) ? filtro : null
  const visiveis = (vagas ?? []).filter((v) => !filtroValido || v.habilidade === filtroValido)

  return (
    <section>
      <ChamadaAcao
        cor="laranja"
        icone={Plus}
        titulo="Precisa de ajuda na roça?"
        texto="Publique uma vaga em menos de 1 minuto."
        rotulo="Oferecer trabalho"
        aoTocar={aoOferecer}
      />

      <FiltroHabilidades disponiveis={disponiveis} valor={filtroValido} aoMudar={setFiltro} />

      {visiveis.length > 0 && (
        <p className="mt-7 flex items-baseline gap-2 text-stone-500">
          <span className="text-2xl font-extrabold tracking-tight text-tinta-900">{visiveis.length}</span>
          <span className="text-base font-semibold">{visiveis.length === 1 ? 'vaga aberta' : 'vagas abertas'}</span>
        </p>
      )}

      <div className="mt-3 space-y-4">
        {vagas && visiveis.length === 0 && (
          <EstadoVazio
            icone={Wrench}
            titulo="Nenhuma vaga por enquanto"
            texto="Precisa de alguém? Toque em Oferecer trabalho lá em cima."
          />
        )}
        {visiveis.map((v, i) => <CartaoVaga key={v.id} vaga={v} ordem={i} />)}
      </div>
    </section>
  )
}
