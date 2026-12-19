// Valores fixos usados em todo o aplicativo.

// Habilidades da roça.
// "verbo" aparece nas caixas de marcar ("Capinar"), "nome" aparece nas etiquetas dos cartões ("Capina").
export const HABILIDADES = [
  { id: 'capinar', verbo: 'Capinar', nome: 'Capina' },
  { id: 'colher', verbo: 'Colher', nome: 'Colheita' },
  { id: 'rocar', verbo: 'Roçar', nome: 'Roçada' },
  { id: 'cerca', verbo: 'Fazer Cerca', nome: 'Cerca' },
  { id: 'gado', verbo: 'Trato de Gado', nome: 'Trato de Gado' },
  { id: 'ordenhar', verbo: 'Ordenhar', nome: 'Ordenha' },
  { id: 'plantar', verbo: 'Plantar', nome: 'Plantio' },
  { id: 'gerais', verbo: 'Serviços Gerais', nome: 'Serviços Gerais' },
]

// Busca rápida de uma habilidade pelo id
export const habilidadePorId = (id) => HABILIDADES.find((h) => h.id === id)

// Como o serviço é pago
export const FORMAS_PAGAMENTO = [
  { id: 'hora', rotulo: 'Por hora', sufixo: '/ hora' },
  { id: 'dia', rotulo: 'Por dia', sufixo: '/ dia' },
  { id: 'combinar', rotulo: 'Combinar', sufixo: '' },
]

// Quantos dias um anúncio fica no mural antes de vencer
export const DIAS_VALIDADE = 30

// Avisar no perfil quando faltar esta quantidade de dias (ou menos) para vencer
export const DIAS_AVISO_VENCIMENTO = 5

// Máximo de anúncios no ar por pessoa (evita abuso e mural poluído)
export const LIMITE_ANUNCIOS_ATIVOS = 3

// Mensagem que já vai escrita no WhatsApp
export const MENSAGEM_WHATSAPP =
  'Olá! Vi seu anúncio na plataforma da comunidade e gostaria de conversar sobre o serviço.'
