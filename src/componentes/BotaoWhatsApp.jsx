// Botão verde que abre o WhatsApp com a mensagem pronta, em nova aba.
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { classesBotao } from './Botao'
import { linkWhatsApp } from '../utils/formatos'

export default function BotaoWhatsApp({ numero, nome }) {
  return (
    <a href={linkWhatsApp(numero)} target="_blank" rel="noopener noreferrer" className={`${classesBotao('verde')} group`}>
      <MessageCircle aria-hidden="true" className="size-6 shrink-0" strokeWidth={2.5} />
      <span>
        Chamar no WhatsApp
        {nome && <span className="sr-only">: {nome}</span>}
      </span>
      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
    </a>
  )
}
