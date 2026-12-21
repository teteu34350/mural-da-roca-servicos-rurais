// Moldura branca dos cartões.
// "faixa" dá o tom do cartão: laranja = vaga, azul = trabalhador, ambar = vencido.
import { Clock, MapPin, User } from 'lucide-react'
import IconeHabilidade from './IconeHabilidade'

const BRILHOS = {
  laranja: 'from-orange-400/15',
  azul: 'from-indigo-400/15',
  ambar: 'from-amber-400/25',
}

export default function Card({ children, faixa, className = '', style }) {
  return (
    <article
      style={style}
      className={`surgir sombra-cartao relative overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-tinta-900/[0.06] ${className}`}
    >
      {faixa && (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${BRILHOS[faixa]} to-transparent`} />
      )}
      <div className="relative p-5">{children}</div>
    </article>
  )
}

const ICONES_INFO = { local: MapPin, pessoa: User, data: Clock }

/** Uma linha de informação: ícone + texto (o ícone nunca aparece sozinho) */
export function LinhaInfo({ icone, children }) {
  const Icone = ICONES_INFO[icone] ?? icone
  return (
    <p className="flex items-start gap-3 text-base text-stone-700">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-stone-100">
        <Icone aria-hidden="true" className="size-[1.1rem] text-stone-600" strokeWidth={2.25} />
      </span>
      <span className="pt-1">{children}</span>
    </p>
  )
}

/** Etiqueta de habilidade com ícone (ex: "Capina") */
export function Etiqueta({ id, children }) {
  return (
    <li className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1.5 text-base font-semibold text-indigo-900 ring-1 ring-indigo-100">
      <IconeHabilidade id={id} className="size-4" />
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
  const cores =
    cor === 'azul'
      ? 'bg-gradient-to-br from-indigo-400 to-violet-600 text-white shadow-lg shadow-indigo-500/30'
      : 'bg-gradient-to-br from-lima-300 to-lima-500 text-tinta-900 shadow-lg shadow-lima-500/30'
  return (
    <div aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-2xl font-extrabold ${cores} ${tamanho}`}>
      {iniciais || <User className="size-8" />}
    </div>
  )
}
