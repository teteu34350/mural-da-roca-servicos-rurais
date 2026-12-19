// Aba "Meu Perfil": dados da pessoa, habilidades e os anúncios dela.
import { useEffect, useState } from 'react'
import { CircleCheck, Download, Megaphone, Save } from 'lucide-react'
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
    <div className="space-y-10">
      <section aria-labelledby="titulo-perfil">
        <h1 id="titulo-perfil" className="text-3xl font-extrabold text-stone-900">Meu Perfil</h1>
        <p className="mt-1 text-lg text-stone-700">
          Seus dados ficam guardados e já aparecem preenchidos quando você anunciar.
        </p>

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
            <Botao cor="verde" icone={Save} onClick={salvar}>SALVAR MEUS DADOS</Botao>
            <div role="status" aria-live="polite">
              {situacao === 'salvo' && (
                <p className="flex items-center justify-center gap-2 rounded-2xl border-2 border-green-700 bg-green-50 p-3 text-2xl font-extrabold text-green-900">
                  <CircleCheck aria-hidden="true" className="size-8" strokeWidth={2.5} /> Salvo!
                </p>
              )}
              {situacao && situacao !== 'salvo' && <MensagemErro>{situacao}</MensagemErro>}
            </div>
          </div>
        </div>
      </section>

      <section id="meus-anuncios" aria-labelledby="titulo-meus" className="scroll-mt-4">
        <h2 id="titulo-meus" className="text-2xl font-extrabold text-stone-900">Meus Anúncios Ativos</h2>
        <div className="mt-4 space-y-5">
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
        <section aria-labelledby="titulo-instalar" className="rounded-3xl border-2 border-stone-300 bg-white p-5">
          <h2 id="titulo-instalar" className="text-2xl font-extrabold text-stone-900">Ter o mural no celular</h2>
          <p className="mt-2 text-lg text-stone-800">
            Coloque um atalho na tela inicial e abra o mural como um aplicativo, até sem internet.
          </p>
          <div className="mt-4">
            {app.podeInstalar ? (
              <Botao icone={Download} onClick={app.instalar}>COLOCAR NA TELA INICIAL</Botao>
            ) : (
              <p className="text-lg font-bold text-stone-900">
                No iPhone: toque no botão Compartilhar do Safari e depois em “Adicionar à Tela de Início”.
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
