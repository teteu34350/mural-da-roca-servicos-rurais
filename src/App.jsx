// Aplicativo principal: controla a aba aberta, o formulário aberto e o perfil.
import { useCallback, useEffect, useState } from 'react'
import { CircleAlert, CircleCheck, Sprout } from 'lucide-react'
import BarraInferior from './componentes/BarraInferior'
import Botao from './componentes/Botao'
import TelaVagas from './telas/TelaVagas'
import TelaTrabalhadores from './telas/TelaTrabalhadores'
import TelaPerfil from './telas/TelaPerfil'
import FormOferecerTrabalho from './telas/FormOferecerTrabalho'
import FormAnunciarServico from './telas/FormAnunciarServico'
import { lerPerfil, listarMeusAnuncios, salvarPerfil } from './dados/storage'
import { DIAS_AVISO_VENCIMENTO } from './dados/constantes'
import { diasParaVencer } from './utils/formatos'

export default function App() {
  const [aba, setAba] = useState('vagas')
  const [form, setForm] = useState(null) // null | 'vaga' | 'servico'
  const [perfil, setPerfil] = useState(null)
  const [versao, setVersao] = useState(0) // muda quando os anúncios mudam, para recarregar as listas
  const [aviso, setAviso] = useState('') // mensagem verde de sucesso
  const [vencendo, setVencendo] = useState(0) // meus anúncios vencidos ou quase

  useEffect(() => {
    lerPerfil().then(setPerfil)
  }, [])

  useEffect(() => {
    listarMeusAnuncios()
      .then((l) => setVencendo(l.filter((a) => diasParaVencer(a.publicadoEm) <= DIAS_AVISO_VENCIMENTO).length))
      .catch(() => setVencendo(0))
  }, [versao])

  // O aviso verde some sozinho depois de alguns segundos
  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(''), 6000)
    return () => clearTimeout(t)
  }, [aviso])

  // O botão "voltar" do celular fecha o formulário (em vez de sair do site)
  useEffect(() => {
    const aoVoltar = () => setForm(null)
    window.addEventListener('popstate', aoVoltar)
    return () => window.removeEventListener('popstate', aoVoltar)
  }, [])

  const abrirForm = (tipo) => {
    window.history.pushState({ form: tipo }, '')
    setForm(tipo)
  }
  const fecharForm = useCallback(() => {
    if (window.history.state?.form) window.history.back()
    else setForm(null)
  }, [])

  function trocarAba(nova) {
    setAba(nova)
    setAviso('')
    window.scrollTo(0, 0)
  }

  async function guardarPerfil(dados) {
    const salvo = await salvarPerfil(dados)
    setPerfil(salvo)
    return salvo
  }

  // Depois de publicar: completa o perfil com o que faltava (poupa digitação da próxima vez)
  async function aoPublicar(dados, abaDestino) {
    try {
      await guardarPerfil({
        nome: perfil.nome || dados.nome,
        whatsapp: perfil.whatsapp || dados.whatsapp,
        local: perfil.local || dados.local,
        habilidades: perfil.habilidades.length ? perfil.habilidades : dados.habilidades ?? [],
      })
    } catch { /* não atrapalha a publicação */ }
    fecharForm()
    setVersao((v) => v + 1)
    setAba(abaDestino)
    window.scrollTo(0, 0)
    setAviso('Pronto! Seu anúncio já está no mural.')
  }

  function aoMudarAnuncios(mensagem) {
    setVersao((v) => v + 1)
    setAviso(mensagem)
    window.scrollTo(0, 0)
  }

  if (!perfil) return null

  return (
    <>
      <div className="mx-auto max-w-xl px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(8rem+env(safe-area-inset-bottom))]">
        <header className="mb-5 flex items-center gap-2 text-green-900">
          <Sprout aria-hidden="true" className="size-8" strokeWidth={2.5} />
          <span className="text-xl font-extrabold">Mural da Roça</span>
        </header>

        <div role="status" aria-live="polite">
          {aviso && (
            <p className="mb-5 flex items-start gap-3 rounded-2xl border-2 border-green-700 bg-green-50 p-4 text-xl font-bold text-green-900">
              <CircleCheck aria-hidden="true" className="mt-0.5 size-7 shrink-0" strokeWidth={2.5} />
              <span>{aviso}</span>
            </p>
          )}
        </div>

        {/* Lembrete de anúncio vencendo, fora do perfil (onde a pessoa nem sempre vai) */}
        {vencendo > 0 && aba !== 'perfil' && (
          <div className="mb-5 rounded-2xl border-2 border-amber-600 bg-amber-50 p-4">
            <p className="flex items-start gap-3 text-lg font-bold text-amber-950">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-6 shrink-0" strokeWidth={2.5} />
              <span>
                {vencendo === 1 ? 'Um anúncio seu está saindo do mural.' : `${vencendo} anúncios seus estão saindo do mural.`}
              </span>
            </p>
            <div className="mt-3">
              <Botao onClick={() => trocarAba('perfil')}>VER MEUS ANÚNCIOS</Botao>
            </div>
          </div>
        )}

        <main>
          {aba === 'vagas' && <TelaVagas versao={versao} aoOferecer={() => abrirForm('vaga')} />}
          {aba === 'trabalhadores' && <TelaTrabalhadores versao={versao} aoAnunciar={() => abrirForm('servico')} />}
          {aba === 'perfil' && (
            <TelaPerfil perfil={perfil} aoSalvarPerfil={guardarPerfil} versao={versao} aoMudarAnuncios={aoMudarAnuncios} />
          )}
        </main>
      </div>

      <BarraInferior abaAtiva={aba} aoTrocar={trocarAba} />

      {form === 'vaga' && (
        <FormOferecerTrabalho perfil={perfil} aoFechar={fecharForm} aoPublicar={(d) => aoPublicar(d, 'vagas')} />
      )}
      {form === 'servico' && (
        <FormAnunciarServico perfil={perfil} aoFechar={fecharForm} aoPublicar={(d) => aoPublicar(d, 'trabalhadores')} />
      )}
    </>
  )
}
