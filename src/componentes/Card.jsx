// Moldura branca dos cartões do mural.
// "faixa" coloca uma tira colorida no topo: laranja = vaga, azul = trabalhador.
import { Clock, MapPin, User } from 'lucide-react'
import IconeHabilidade from './IconeHabilidade'

const FAIXAS = { laranja: 'bg-orange-600', azul: 'bg-blue-600', ambar: 'bg-amber-500' }

export default function Card({ children, faixa, className = '' }) {
  return (
    <article className={`overflow-hidden rounded-3xl border border-terra-200 bg-white shadow-[0_4px_14px_rgba(61,39,20,0.08)] ${className}`}>
      {faixa && <div aria-hidden="true" className={`h-2 ${FAIXAS[faixa]}`} />}
      <div className="p-5">{children}</div>
    </article>
  )
}

const ICONES_INFO = { local: MapPin, pessoa: User, data: Clock }

/** Uma linha de informação: ícone + texto (o ícone nunca aparece sozinho) */
export function LinhaInfo({ icone, children }) {
  const Icone = ICONES_INFO[icone] ?? icone
  return (
    <p className="flex items-start gap-3 text-lg text-stone-800">
      <Icone aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-terra-700" strokeWidth={2.25} />
      <span>{children}</span>
    </p>
  )
}

/** Etiqueta de habilidade com ícone (ex: "Capina") */
export function Etiqueta({ id, children }) {
  return (
    <li className="flex items-center gap-2 rounded-full border border-terra-200 bg-terra-100 px-4 py-2 text-lg font-bold text-terra-900">
      <IconeHabilidade id={id} className="size-5" />
      {children}
    </li>
  )
}

/** Bolinha com as iniciais da pessoa (ex: "Sr. Antônio" -> "A") */
export function Avatar({ nome = '', cor = 'azul', tamanho = 'size-16 text-2xl' }) {
  const ignorar = ['sr', 'sr.', 'sra', 'sra.', 'dona', 'seu', 'd.', 'da', 'das', 'de', 'do', 'dos', 'e']
  const iniciais = nome
    .split(/\s+/)
    .filter((p) => p && !ignorar.includes(p.toLowerCase()))
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')
  const cores = cor === 'azul' ? 'bg-blue-100 text-blue-900' : 'bg-terra-100 text-terra-900'
  return (
    <div aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full font-black ${cores} ${tamanho}`}>
      {iniciais || <User className="size-8" />}
    </div>
  )
}
