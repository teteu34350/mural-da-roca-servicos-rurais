// Aba "Meu Perfil": dados da pessoa, habilidades e os anúncios dela.
import { useEffect, useState } from 'react'
import { CircleCheck, Download, Megaphone, Save } from 'lucide-react'
import { Avatar } from '../componentes/Card'
import Botao from '../componentes/Botao'
import CampoTexto from '../componentes/CampoTexto'
import SeletorDeHabilidades from '../componentes/SeletorDeHabilidades'
import MeuAnuncio from '../componentes/MeuAnuncio'
import EstadoVazio from '../componentes/EstadoVazio'
import MensagemErro from '../componentes/MensagemErro'
import { excluirAnuncio, listarMeusAnuncios, renovarAnuncio } from '../dados/storage'
import { mascararWhatsApp, whatsappValido } from '../utils/formatos'
import useInstalar, { ehIPhone } from '../utils/useInstalar'

export default function TelaPerfil({ perfil, aoSalvarPerfil, versao, aoMudarAnuncios }) {
  const [nome, setNome] = useState(perfil.nome)
  const [whatsapp, setWhatsapp] = useState(mascararWhatsApp(perfil.whatsapp))
  const [local, setLocal] = useState(perfil.local)
  const [habilidades, setHabilidades] = useState(perfil.habilidades)
  const [situacao, setSituacao] = useState('') // '', 'salvo' ou mensagem de erro
  const [erroWhats, setErroWhats] = useState('')
  const [meus, setMeus] = useState(null)
  const app = useInstalar()

  useEffect(() => {
    listarMeusAnuncios().then(setMeus).catch(() => setMeus([]))
  }, [versao])

  // Qualquer mudança apaga o "Salvo!", para não enganar a pessoa
  const mudou = (setter) => (valor) => {
    setter(valor)
    setSituacao('')
  }

  async function salvar() {
    if (whatsapp && !whatsappValido(whatsapp)) {
      setErroWhats('Número incompleto. Coloque o DDD e o número.')
      document.getElementById('perfil-whatsapp')?.focus()
      return
    }
    setErroWhats('')
    try {
      await aoSalvarPerfil({ nome, whatsapp, local, habilidades })
      setSituacao('salvo')
    } catch (e) {
      setSituacao(e.message)
    }
  }

  return (
    <div className="space-y-8">
      <section aria-labelledby="titulo-perfil" className="sombra-cartao rounded-[1.75rem] bg-white p-5 ring-1 ring-tinta-900/[0.06]">
        <div className="flex items-center gap-4">
          <Avatar nome={nome} cor="lima" />
          <div>
            <h2 id="titulo-perfil" className="text-xl font-extrabold tracking-tight text-tinta-900">Meus dados</h2>
            <p className="text-base text-stone-500">Já aparecem preenchidos quando você anunciar.</p>
          </div>
        </div>

        <div className="mt-6 space-y-7">
          <CampoTexto
            id="perfil-nome"
            rotulo="Nome ou apelido"
            autoComplete="name"
            value={nome}
            maxLength={40}
            onChange={(e) => mudou(setNome)(e.target.value)}
          />
          <CampoTexto
            id="perfil-whatsapp"
            rotulo="WhatsApp (com DDD)"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="(35) 99999-9999"
            value={whatsapp}
            onChange={(e) => mudou(setWhatsapp)(mascararWhatsApp(e.target.value))}
            erro={erroWhats}
          />
          <CampoTexto
            id="perfil-local"
            rotulo="Região ou sítio onde mora"
            dica='Exemplo: "Sítio Vargem Grande"'
            value={local}
            maxLength={80}
            onChange={(e) => mudou(setLocal)(e.target.value)}
          />
          <SeletorDeHabilidades
            id="perfil-habilidades"
            rotulo="Minhas habilidades"
            dica="Toque em quantos quiser."
            selecionadas={habilidades}
            aoMudar={mudou(setHabilidades)}
          />

          <div className="space-y-3">
            <Botao cor="escuro" icone={Save} onClick={salvar}>Salvar meus dados</Botao>
            <div role="status" aria-live="polite">
              {situacao === 'salvo' && (
                <p className="flex items-center justify-center gap-2 rounded-2xl bg-lima-300 p-3 text-lg font-extrabold text-tinta-900">
                  <CircleCheck aria-hidden="true" className="size-6" strokeWidth={2.5} /> Salvo!
                </p>
              )}
              {situacao && situacao !== 'salvo' && <MensagemErro>{situacao}</MensagemErro>}
            </div>
          </div>
        </div>
      </section>

      <section id="meus-anuncios" aria-labelledby="titulo-meus" className="scroll-mt-4">
        <h2 id="titulo-meus" className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-tinta-900">
          <span className="flex size-10 items-center justify-center rounded-xl bg-tinta-900">
            <Megaphone aria-hidden="true" className="size-5 text-lima-400" strokeWidth={2.5} />
          </span>
          Meus anúncios
        </h2>
        <div className="mt-4 space-y-4">
          {meus && meus.length === 0 && (
            <EstadoVazio
              icone={Megaphone}
              titulo="Você não tem anúncios"
              texto="Os anúncios que você publicar vão aparecer aqui."
            />
          )}
          {meus?.map((a) => (
            <MeuAnuncio
              key={a.id}
              anuncio={a}
              aoExcluir={async (id) => { await excluirAnuncio(id); aoMudarAnuncios('Anúncio encerrado.') }}
              aoRenovar={async (id) => { await renovarAnuncio(id); aoMudarAnuncios('Anúncio renovado por mais 30 dias.') }}
            />
          ))}
        </div>
      </section>

      {/* Instalar na tela inicial: só aparece quando faz sentido */}
      {!app.instalado && (app.podeInstalar || ehIPhone()) && (
        <section aria-labelledby="titulo-instalar" className="sombra-cartao rounded-[1.75rem] bg-white p-5 ring-1 ring-tinta-900/[0.06]">
          <h2 id="titulo-instalar" className="text-xl font-extrabold tracking-tight text-tinta-900">Instale o LND Digital</h2>
          <p className="mt-1 text-base text-stone-600">
            Coloque na tela inicial e abra como um aplicativo, até sem internet.
          </p>
          <div className="mt-4">
            {app.podeInstalar ? (
              <Botao cor="lima" icone={Download} onClick={app.instalar}>Colocar na tela inicial</Botao>
            ) : (
              <p className="text-base font-semibold text-tinta-900">
                No iPhone: toque no botão Compartilhar do Safari e depois em “Adicionar à Tela de Início”.
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
