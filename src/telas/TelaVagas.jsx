// Aba "Vagas": serviços oferecidos por quem precisa de mão de obra.
import { useEffect, useMemo, useState } from 'react'
import { Plus, Wrench } from 'lucide-react'
import Botao from '../componentes/Botao'
import CartaoVaga from '../componentes/CartaoVaga'
import EstadoVazio from '../componentes/EstadoVazio'
import FiltroHabilidades from '../componentes/FiltroHabilidades'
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
      <div>
        <Botao cor="laranja" icone={Plus} onClick={aoOferecer}>OFERECER TRABALHO</Botao>
      </div>

      <FiltroHabilidades disponiveis={disponiveis} valor={filtroValido} aoMudar={setFiltro} />

      {visiveis.length > 0 && (
        <p className="mt-6 text-lg font-bold text-stone-700">
          {visiveis.length === 1 ? '1 vaga no mural' : `${visiveis.length} vagas no mural`}
        </p>
      )}

      <div className="mt-3 space-y-5">
        {vagas && visiveis.length === 0 && (
          <EstadoVazio
            icone={Wrench}
            titulo="Nenhuma vaga por enquanto"
            texto="Precisa de alguém? Toque em OFERECER TRABALHO lá em cima."
          />
        )}
        {visiveis.map((v) => <CartaoVaga key={v.id} vaga={v} />)}
      </div>
    </section>
  )
}
