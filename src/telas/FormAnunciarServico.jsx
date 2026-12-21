// Formulário "Anunciar meu serviço" (trabalhador). Tela cheia, azul.
import { useState } from 'react'
import { Send, Users } from 'lucide-react'
import TelaCheia from '../componentes/TelaCheia'
import CampoTexto from '../componentes/CampoTexto'
import SeletorDeHabilidades from '../componentes/SeletorDeHabilidades'
import AvisoWhatsAppPublico from '../componentes/AvisoWhatsAppPublico'
import BotaoPublicar from '../componentes/BotaoPublicar'
import { criarAnuncioTrabalhador } from '../dados/storage'
import useFormulario from '../utils/useFormulario'
import { mascararWhatsApp, whatsappValido } from '../utils/formatos'

const P = 'servico'

export default function FormAnunciarServico({ perfil, aoFechar, aoPublicar }) {
  // Tudo já vem preenchido pelo perfil, se existir
  const [nome, setNome] = useState(perfil.nome)
  const [habilidades, setHabilidades] = useState(perfil.habilidades)
  const [local, setLocal] = useState(perfil.local)
  const [whatsapp, setWhatsapp] = useState(mascararWhatsApp(perfil.whatsapp))
  const [enviando, setEnviando] = useState(false)
  const [erroGeral, setErroGeral] = useState('')

  const erros = {}
  if (nome.trim().length < 2) erros.nome = 'Faltou o seu nome ou apelido.'
  if (!habilidades.length) erros.habilidades = 'Marque pelo menos um serviço que você faz.'
  if (local.trim().length < 3) erros.local = 'Faltou dizer onde você mora.'
  if (!whatsapp) erros.whatsapp = 'Faltou o número do WhatsApp.'
  else if (!whatsappValido(whatsapp)) erros.whatsapp = 'Número incompleto. Coloque o DDD e o número.'

  const form = useFormulario(erros, ['nome', 'habilidades', 'local', 'whatsapp'], P)

  async function publicar() {
    setErroGeral('')
    if (enviando || !form.tentar()) return
    setEnviando(true)
    try {
      await criarAnuncioTrabalhador({ nome: nome.trim(), habilidades, local: local.trim(), whatsapp })
      aoPublicar({ nome, whatsapp, local, habilidades })
    } catch (e) {
      setErroGeral(e.message)
      setEnviando(false)
    }
  }

  return (
    <TelaCheia titulo="Anunciar meu serviço" cor="azul" icone={Users} aoFechar={aoFechar}>
      <div className="space-y-8">
        <CampoTexto
          id={`${P}-nome`}
          rotulo="Seu nome ou apelido"
          dica='Exemplo: "Sr. Antônio"'
          autoComplete="name"
          value={nome}
          maxLength={40}
          onChange={(e) => setNome(e.target.value)}
          onBlur={() => form.tocar('nome')}
          erro={form.erroDe('nome')}
        />

        <SeletorDeHabilidades
          id={`${P}-habilidades`}
          rotulo="O que você sabe fazer?"
          dica="Toque em quantos quiser."
          selecionadas={habilidades}
          aoMudar={setHabilidades}
          erro={form.erroDe('habilidades')}
        />

        <CampoTexto
          id={`${P}-local`}
          rotulo="Onde você mora?"
          dica='Exemplo: "Bairro dos Coutos"'
          value={local}
          maxLength={80}
          onChange={(e) => setLocal(e.target.value)}
          onBlur={() => form.tocar('local')}
          erro={form.erroDe('local')}
        />

        <CampoTexto
          id={`${P}-whatsapp`}
          rotulo="Seu WhatsApp (com DDD)"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="(35) 99999-9999"
          value={whatsapp}
          onChange={(e) => setWhatsapp(mascararWhatsApp(e.target.value))}
          onBlur={() => form.tocar('whatsapp')}
          erro={form.erroDe('whatsapp')}
        />

        <AvisoWhatsAppPublico />

        <BotaoPublicar cor="azul" icone={Send} pronto={form.pronto} enviando={enviando} erroGeral={erroGeral} aoPublicar={publicar}>
          Publicar meu serviço
        </BotaoPublicar>
      </div>
    </TelaCheia>
  )
}
