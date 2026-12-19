// Moldura branca dos cartões do mural.
import { Clock, MapPin, User } from 'lucide-react'

export default function Card({ children, className = '' }) {
  return (
    <article className={`rounded-3xl border-2 border-stone-300 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </article>
  )
}

// Ícones usados nas linhas de informação
export const ICONES_INFO = { local: MapPin, pessoa: User, data: Clock }

/** Uma linha de informação: ícone + texto (o ícone nunca aparece sozinho) */
export function LinhaInfo({ icone, children }) {
  const Icone = ICONES_INFO[icone] ?? icone
  return (
    <p className="flex items-start gap-3 text-lg text-stone-800">
      <Icone aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-stone-600" strokeWidth={2.25} />
      <span>{children}</span>
    </p>
  )
}

/** Etiqueta grande de habilidade (ex: "Capina") */
export function Etiqueta({ children }) {
  return (
    <li className="rounded-xl border-2 border-stone-400 bg-stone-100 px-3 py-1.5 text-lg font-bold text-stone-900">
      {children}
    </li>
  )
}
