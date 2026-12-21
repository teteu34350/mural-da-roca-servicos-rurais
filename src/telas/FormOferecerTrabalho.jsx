// Formulário "Oferecer trabalho" (vaga). Tela cheia, laranja.
import { useState } from 'react'
import { Clock, HandCoins, Send, Sun, Wrench } from 'lucide-react'
import TelaCheia from '../componentes/TelaCheia'
import CampoTexto from '../componentes/CampoTexto'
import SeletorDeHabilidades from '../componentes/SeletorDeHabilidades'
import AvisoWhatsAppPublico from '../componentes/AvisoWhatsAppPublico'
import BotaoPublicar from '../componentes/BotaoPublicar'
import { FORMAS_PAGAMENTO } from '../dados/constantes'
import { criarVaga } from '../dados/storage'
import useFormulario from '../utils/useFormulario'
import { lerValor, limparValorDigitado, mascararWhatsApp, whatsappValido } from '../utils/formatos'

const P = 'vaga' // prefixo dos ids dos campos
const ICONE_PAGAMENTO = { hora: Clock, dia: Sun, combinar: HandCoins }

export default function FormOferecerTrabalho({ perfil, aoFechar, aoPublicar }) {
  const [habilidade, setHabilidade] = useState([])
  const [titulo, setTitulo] = useState('')
  const [pagamento, setPagamento] = useState([])
  const [valor, setValor] = useState('')
  const [local, setLocal] = useState(perfil.local)
  const [nome, setNome] = useState(perfil.nome)
  const [whatsapp, setWhatsapp] = useState(mascararWhatsApp(perfil.whatsapp))
  const [enviando, setEnviando] = useState(false)
  const [erroGeral, setErroGeral] = useState('')

  const aCombinar = pagamento[0] === 'combinar'

  // Regras: mensagens curtas e simples
  const erros = {}
  if (!habilidade.length) erros.habilidade = 'Escolha que serviço é.'
  if (!pagamento.length) erros.pagamento = 'Escolha como vai pagar.'
  if (pagamento.length && !aCombinar && lerValor(valor) <= 0) erros.valor = 'Faltou o valor.'
  if (local.trim().length < 3) erros.local = 'Faltou dizer onde é o serviço.'
  if (nome.trim().length < 2) erros.nome = 'Faltou o seu nome.'
  if (!whatsapp) erros.whatsapp = 'Faltou o número do WhatsApp.'
  else if (!whatsappValido(whatsapp)) erros.whatsapp = 'Número incompleto. Coloque o DDD e o número.'

  const form = useFormulario(erros, ['habilidade', 'pagamento', 'valor', 'local', 'nome', 'whatsapp'], P)

  async function publicar() {
    setErroGeral('')
    if (enviando || !form.tentar()) return
    setEnviando(true)
    try {
      await criarVaga({
        habilidade: habilidade[0],
        titulo: titulo.trim(),
        pagamento: pagamento[0],
        valor: aCombinar ? 0 : lerValor(valor),
        local: local.trim(),
        nome: nome.trim(),
        whatsapp,
      })
      aoPublicar({ nome, whatsapp, local })
    } catch (e) {
      setErroGeral(e.message)
      setEnviando(false)
    }
  }

  return (
    <TelaCheia titulo="Oferecer trabalho" cor="laranja" icone={Wrench} aoFechar={aoFechar}>
      <div className="space-y-8">
        <SeletorDeHabilidades
          id={`${P}-habilidade`}
          rotulo="Que serviço é?"
          multiplo={false}
          selecionadas={habilidade}
          aoMudar={setHabilidade}
          erro={form.erroDe('habilidade')}
        />

        <CampoTexto
          id={`${P}-titulo`}
          rotulo="Quer explicar melhor? (não precisa)"
          dica='Exemplo: "Capina de Milho"'
          value={titulo}
          maxLength={40}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <SeletorDeHabilidades
          id={`${P}-pagamento`}
          rotulo="Como vai pagar?"
          multiplo={false}
          colunas={3}
          opcoes={FORMAS_PAGAMENTO.map((f) => ({ id: f.id, rotulo: f.rotulo, icone: ICONE_PAGAMENTO[f.id] }))}
          selecionadas={pagamento}
          aoMudar={setPagamento}
          erro={form.erroDe('pagamento')}
        />

        {pagamento.length > 0 && !aCombinar && (
          <CampoTexto
            id={`${P}-valor`}
            rotulo={pagamento[0] === 'hora' ? 'Quanto paga por hora?' : 'Quanto paga por dia?'}
            prefixo="R$"
            inputMode="decimal"
            placeholder="0,00"
            value={valor}
            onChange={(e) => setValor(limparValorDigitado(e.target.value))}
            onBlur={() => form.tocar('valor')}
            erro={form.erroDe('valor')}
          />
        )}

        <CampoTexto
          id={`${P}-local`}
          rotulo="Onde é o serviço?"
          dica='Exemplo: "Sítio Água Limpa - Perto da escola"'
          autoComplete="off"
          value={local}
          maxLength={80}
          onChange={(e) => setLocal(e.target.value)}
          onBlur={() => form.tocar('local')}
          erro={form.erroDe('local')}
        />

        <CampoTexto
          id={`${P}-nome`}
          rotulo="Seu nome ou apelido"
          autoComplete="name"
          value={nome}
          maxLength={40}
          onChange={(e) => setNome(e.target.value)}
          onBlur={() => form.tocar('nome')}
          erro={form.erroDe('nome')}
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

        <BotaoPublicar cor="laranja" icone={Send} pronto={form.pronto} enviando={enviando} erroGeral={erroGeral} aoPublicar={publicar}>
          Publicar vaga
        </BotaoPublicar>
      </div>
    </TelaCheia>
  )
}
