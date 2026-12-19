// Funções pequenas para formatar números, telefones e datas em português.
import { DIAS_VALIDADE, MENSAGEM_WHATSAPP } from '../dados/constantes'

const UM_DIA = 24 * 60 * 60 * 1000

/** Deixa só os números de um texto. Ex: "(35) 99999-0000" -> "35999990000" */
export const somenteDigitos = (texto = '') => String(texto).replace(/\D/g, '')

/**
 * Máscara automática do WhatsApp enquanto a pessoa digita.
 * Ex: "35999990000" -> "(35) 99999-0000"
 */
export function mascararWhatsApp(texto) {
  const d = somenteDigitos(texto).slice(0, 11)
  if (d.length === 0) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

/** Número válido = DDD + 8 ou 9 dígitos */
export const whatsappValido = (texto) => {
  const n = somenteDigitos(texto).length
  return n === 10 || n === 11
}

/**
 * Monta o link do WhatsApp com a mensagem pronta.
 * Limpa o número, coloca o 55 (Brasil) se faltar.
 */
export function linkWhatsApp(numero) {
  let d = somenteDigitos(numero)
  if (!(d.startsWith('55') && d.length >= 12)) d = `55${d}`
  return `https://wa.me/${d}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`
}

/** Aceita só números e uma vírgula com até 2 casas. Ex: "25,5" */
export function limparValorDigitado(texto = '') {
  let t = String(texto).replace(/\./g, ',').replace(/[^\d,]/g, '')
  const [inteiro, ...resto] = t.split(',')
  if (resto.length === 0) return inteiro.slice(0, 6)
  return `${inteiro.slice(0, 6)},${resto.join('').slice(0, 2)}`
}

/** "25,5" -> 25.5 */
export const lerValor = (texto) => {
  const n = parseFloat(String(texto).replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

/** 25.5 -> "R$ 25,50" */
export const formatarDinheiro = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/** "Publicado hoje", "Publicado ontem", "Publicado há 3 dias" */
export function textoPublicado(dataISO, agora = Date.now()) {
  const dias = Math.floor((agora - new Date(dataISO).getTime()) / UM_DIA)
  if (dias <= 0) return 'Publicado hoje'
  if (dias === 1) return 'Publicado ontem'
  return `Publicado há ${dias} dias`
}

/** Data em que o anúncio vence */
export const dataVencimento = (dataISO) => new Date(new Date(dataISO).getTime() + DIAS_VALIDADE * UM_DIA)

/** Quantos dias faltam para vencer (0 ou negativo = vencido) */
export const diasParaVencer = (dataISO, agora = Date.now()) =>
  Math.ceil((dataVencimento(dataISO).getTime() - agora) / UM_DIA)

/** 18/01 */
export const dataCurta = (data) =>
  data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })

export { UM_DIA }
