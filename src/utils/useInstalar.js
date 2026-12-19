// Detecta se dá para "instalar" o mural na tela inicial do celular.
import { useEffect, useState } from 'react'

const jaInstalado = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true

export const ehIPhone = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent)

export default function useInstalar() {
  const [pedido, setPedido] = useState(null)
  const [instalado, setInstalado] = useState(jaInstalado)

  useEffect(() => {
    const aoPoder = (e) => {
      e.preventDefault() // guardamos o pedido para mostrar nosso próprio botão grande
      setPedido(e)
    }
    const aoInstalar = () => {
      setInstalado(true)
      setPedido(null)
    }
    window.addEventListener('beforeinstallprompt', aoPoder)
    window.addEventListener('appinstalled', aoInstalar)
    return () => {
      window.removeEventListener('beforeinstallprompt', aoPoder)
      window.removeEventListener('appinstalled', aoInstalar)
    }
  }, [])

  return {
    instalado,
    podeInstalar: Boolean(pedido),
    async instalar() {
      if (!pedido) return
      pedido.prompt()
      await pedido.userChoice.catch(() => null)
      setPedido(null)
    },
  }
}
