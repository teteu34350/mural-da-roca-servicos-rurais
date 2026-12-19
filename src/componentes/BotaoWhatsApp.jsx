// Botão verde que abre o WhatsApp com a mensagem pronta, em nova aba.
import { MessageCircle } from 'lucide-react'
import { classesBotao } from './Botao'
import { linkWhatsApp } from '../utils/formatos'

export default function BotaoWhatsApp({ numero, nome }) {
  return (
    <a href={linkWhatsApp(numero)} target="_blank" rel="noopener noreferrer" className={classesBotao('verde')}>
      <MessageCircle aria-hidden="true" className="size-7 shrink-0" strokeWidth={2.5} />
      <span>
        CHAMAR NO WHATSAPP
        {nome && <span className="sr-only">: {nome}</span>}
      </span>
    </a>
  )
}
