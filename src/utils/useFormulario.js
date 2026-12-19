// Ajuda os formulários a mostrar erros de forma gentil:
// o erro de um campo só aparece depois que a pessoa sai dele (ou tenta publicar).
import { useState } from 'react'

export default function useFormulario(erros, ordemDosCampos, prefixoId) {
  const [tocados, setTocados] = useState({})
  const [tentou, setTentou] = useState(false)

  const pronto = Object.keys(erros).length === 0

  return {
    pronto,
    /** Mensagem de erro do campo, se for hora de mostrar */
    erroDe: (campo) => (tentou || tocados[campo] ? erros[campo] : undefined),
    /** Marca o campo como visitado (usar no onBlur) */
    tocar: (campo) => setTocados((t) => (t[campo] ? t : { ...t, [campo]: true })),
    /** Tenta publicar: se faltar algo, mostra todos os erros e leva ao primeiro */
    tentar() {
      setTentou(true)
      if (pronto) return true
      const primeiro = ordemDosCampos.find((c) => erros[c])
      const el = document.getElementById(`${prefixoId}-${primeiro}`)
      el?.focus()
      el?.scrollIntoView({ block: 'center' })
      return false
    },
  }
}
