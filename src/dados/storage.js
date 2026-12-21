/*
 * CAMADA DE DADOS do LND Digital
 * ---------------------------------
 * As telas NUNCA mexem no LocalStorage diretamente: elas só chamam as funções daqui.
 * Todas as funções são assíncronas (devolvem Promise) de propósito: quando trocarmos
 * o LocalStorage por um servidor (Supabase/Firebase), basta reescrever ESTE arquivo,
 * mantendo os mesmos nomes de função, e as telas continuam funcionando.
 *
 * Erros que a pessoa deve ver são lançados com mensagens simples em português.
 */
import { criarDadosIniciais } from './dadosIniciais'
import { DIAS_VALIDADE, LIMITE_ANUNCIOS_ATIVOS } from './constantes'
import { somenteDigitos, UM_DIA } from '../utils/formatos'

// As chaves mantêm o nome antigo para ninguém perder os dados já salvos no celular
const CHAVES = {
  anuncios: 'mural-da-roca:anuncios',
  perfil: 'mural-da-roca:perfil',
  aparelho: 'mural-da-roca:aparelho',
  iniciado: 'mural-da-roca:iniciado',
}

// ---------- Leitura e gravação seguras ----------

function ler(chave, padrao) {
  try {
    const texto = localStorage.getItem(chave)
    return texto ? JSON.parse(texto) : padrao
  } catch (erro) {
    console.warn('Não foi possível ler', chave, erro)
    return padrao
  }
}

function gravar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor))
  } catch (erro) {
    console.error('Não foi possível gravar', chave, erro)
    throw new Error('Não deu para guardar no celular. A memória pode estar cheia.')
  }
}

const novoId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`

/**
 * Identificação deste aparelho. Serve para saber quais anúncios são "meus"
 * sem precisar de senha. (Com backend, vira o id do usuário logado.)
 */
function idDoAparelho() {
  let id = ler(CHAVES.aparelho, null)
  if (!id) {
    id = novoId()
    try { gravar(CHAVES.aparelho, id) } catch { /* segue sem guardar */ }
  }
  return id
}

/** Coloca os anúncios de exemplo só na primeira vez que o app abre */
function prepararPrimeiroUso() {
  if (ler(CHAVES.iniciado, false)) return
  try {
    gravar(CHAVES.anuncios, criarDadosIniciais())
    gravar(CHAVES.iniciado, true)
  } catch { /* sem espaço: o mural só começa vazio */ }
}

function todosAnuncios() {
  prepararPrimeiroUso()
  const lista = ler(CHAVES.anuncios, [])
  return Array.isArray(lista) ? lista : []
}

// ---------- Regras de validade ----------

export const estaVencido = (anuncio, agora = Date.now()) =>
  agora - new Date(anuncio.publicadoEm).getTime() > DIAS_VALIDADE * UM_DIA

const maisNovosPrimeiro = (a, b) => new Date(b.publicadoEm) - new Date(a.publicadoEm)

const ativosDoTipo = (tipo) =>
  todosAnuncios()
    .filter((a) => a.tipo === tipo && !estaVencido(a))
    .sort(maisNovosPrimeiro)

/**
 * Proteção contra abuso e repetição:
 * - no máximo LIMITE_ANUNCIOS_ATIVOS no ar por aparelho ou por número de WhatsApp;
 * - não deixa publicar o mesmo anúncio duas vezes.
 */
function conferirSePodePublicar(novo) {
  const ativos = todosAnuncios().filter((a) => !estaVencido(a))
  const numero = somenteDigitos(novo.whatsapp)
  const daPessoa = ativos.filter(
    (a) => a.autorId === novo.autorId || somenteDigitos(a.whatsapp) === numero
  )

  if (daPessoa.length >= LIMITE_ANUNCIOS_ATIVOS) {
    throw new Error(
      `Você já tem ${LIMITE_ANUNCIOS_ATIVOS} anúncios no ar. Encerre um deles em "Perfil" para publicar outro.`
    )
  }

  const repetido = daPessoa.some((a) =>
    novo.tipo === 'trabalhador'
      ? a.tipo === 'trabalhador'
      : a.tipo === 'vaga' &&
        a.habilidade === novo.habilidade &&
        (a.titulo || '').trim().toLowerCase() === (novo.titulo || '').trim().toLowerCase()
  )
  if (repetido) {
    throw new Error(
      novo.tipo === 'trabalhador'
        ? 'Você já tem um anúncio do seu serviço no ar. Para mudar, encerre o antigo em "Perfil".'
        : 'Esse mesmo anúncio já está no ar. Não precisa publicar de novo.'
    )
  }
}

function salvarNovoAnuncio(dados, tipo) {
  const novo = {
    ...dados,
    id: novoId(),
    tipo,
    autorId: idDoAparelho(),
    whatsapp: somenteDigitos(dados.whatsapp),
    publicadoEm: new Date().toISOString(),
  }
  conferirSePodePublicar(novo)
  gravar(CHAVES.anuncios, [novo, ...todosAnuncios()])
  return novo
}

// ================== FUNÇÕES USADAS PELAS TELAS ==================

/** Vagas no ar (não vencidas), das mais novas para as mais antigas */
export async function listarVagas() {
  return ativosDoTipo('vaga')
}

/** Trabalhadores no ar (não vencidos) */
export async function listarTrabalhadores() {
  return ativosDoTipo('trabalhador')
}

/** Publica uma vaga: { habilidade, titulo, valor, pagamento, local, nome, whatsapp } */
export async function criarVaga(dados) {
  return salvarNovoAnuncio(dados, 'vaga')
}

/** Publica um trabalhador: { nome, habilidades[], local, whatsapp } */
export async function criarAnuncioTrabalhador(dados) {
  return salvarNovoAnuncio(dados, 'trabalhador')
}

/** Todos os anúncios feitos neste aparelho, inclusive os vencidos (para renovar) */
export async function listarMeusAnuncios() {
  const eu = idDoAparelho()
  return todosAnuncios().filter((a) => a.autorId === eu).sort(maisNovosPrimeiro)
}

/** Encerra (apaga) um anúncio. Só o dono consegue. */
export async function excluirAnuncio(id) {
  const eu = idDoAparelho()
  const lista = todosAnuncios()
  const alvo = lista.find((a) => a.id === id)
  if (!alvo || alvo.autorId !== eu) throw new Error('Esse anúncio não é seu ou já foi encerrado.')
  gravar(CHAVES.anuncios, lista.filter((a) => a.id !== id))
}

/** Renova por mais DIAS_VALIDADE dias (volta para o topo do mural) */
export async function renovarAnuncio(id) {
  const eu = idDoAparelho()
  const lista = todosAnuncios()
  const alvo = lista.find((a) => a.id === id)
  if (!alvo || alvo.autorId !== eu) throw new Error('Esse anúncio não é seu ou já foi encerrado.')
  gravar(
    CHAVES.anuncios,
    lista.map((a) => (a.id === id ? { ...a, publicadoEm: new Date().toISOString() } : a))
  )
}

const PERFIL_VAZIO = { nome: '', whatsapp: '', local: '', habilidades: [] }

/** Dados da pessoa guardados no aparelho */
export async function lerPerfil() {
  const p = ler(CHAVES.perfil, null)
  return p && typeof p === 'object' ? { ...PERFIL_VAZIO, ...p } : { ...PERFIL_VAZIO }
}

/** Guarda os dados da pessoa */
export async function salvarPerfil(perfil) {
  const limpo = {
    nome: (perfil.nome || '').trim(),
    whatsapp: somenteDigitos(perfil.whatsapp),
    local: (perfil.local || '').trim(),
    habilidades: Array.isArray(perfil.habilidades) ? perfil.habilidades : [],
  }
  gravar(CHAVES.perfil, limpo)
  return limpo
}
