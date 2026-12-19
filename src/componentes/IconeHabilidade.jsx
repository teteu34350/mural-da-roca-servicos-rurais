// Ícone de cada habilidade da roça (sempre mostrado junto com o nome).
import { Fence, Hammer, Milk, PawPrint, Shovel, Shrub, Sprout, Wheat } from 'lucide-react'

export const ICONE_HABILIDADE = {
  capinar: Shovel,
  colher: Wheat,
  rocar: Shrub,
  cerca: Fence,
  gado: PawPrint,
  ordenhar: Milk,
  plantar: Sprout,
  gerais: Hammer,
}

export default function IconeHabilidade({ id, className = 'size-6' }) {
  const Icone = ICONE_HABILIDADE[id] ?? Hammer
  return <Icone aria-hidden="true" className={`shrink-0 ${className}`} strokeWidth={2.25} />
}
