// Anúncios de exemplo para o mural não começar vazio (interior de Minas Gerais).
// ATENÇÃO: os números de WhatsApp são fictícios. Apague estes exemplos antes de usar de verdade.
import { UM_DIA } from '../utils/formatos'

const diasAtras = (n) => new Date(Date.now() - n * UM_DIA).toISOString()

export function criarDadosIniciais() {
  return [
    // ---------- VAGAS (quem precisa de mão de obra) ----------
    {
      id: 'ex-vaga-1',
      tipo: 'vaga',
      autorId: 'exemplo',
      habilidade: 'capinar',
      titulo: 'Capina de Milho',
      valor: 25,
      pagamento: 'hora',
      local: 'Sítio Água Limpa - Perto da escola',
      nome: 'Zé Carlos',
      whatsapp: '35999000001',
      publicadoEm: diasAtras(2),
    },
    {
      id: 'ex-vaga-2',
      tipo: 'vaga',
      autorId: 'exemplo',
      habilidade: 'colher',
      titulo: 'Colheita de Café',
      valor: 130,
      pagamento: 'dia',
      local: 'Fazenda Santa Rita - Depois da ponte do Rio Verde',
      nome: 'Marcos do Café',
      whatsapp: '35999000002',
      publicadoEm: diasAtras(0),
    },
    {
      id: 'ex-vaga-3',
      tipo: 'vaga',
      autorId: 'exemplo',
      habilidade: 'ordenhar',
      titulo: 'Ordenha de madrugada',
      valor: 90,
      pagamento: 'dia',
      local: 'Sítio dos Pereira - Córrego Fundo',
      nome: 'Seu Geraldo',
      whatsapp: '35999000003',
      publicadoEm: diasAtras(1),
    },
    {
      id: 'ex-vaga-4',
      tipo: 'vaga',
      autorId: 'exemplo',
      habilidade: 'cerca',
      titulo: 'Cerca de arame no pasto',
      valor: 0,
      pagamento: 'combinar',
      local: 'Fazenda Boa Vista - Estrada do Cruzeiro',
      nome: 'Dona Lurdes',
      whatsapp: '35999000004',
      publicadoEm: diasAtras(5),
    },

    // ---------- TRABALHADORES (quem procura serviço) ----------
    {
      id: 'ex-trab-1',
      tipo: 'trabalhador',
      autorId: 'exemplo',
      nome: 'Sr. Antônio',
      habilidades: ['capinar', 'rocar', 'cerca'],
      local: 'Bairro dos Coutos',
      whatsapp: '35999000005',
      publicadoEm: diasAtras(3),
    },
    {
      id: 'ex-trab-2',
      tipo: 'trabalhador',
      autorId: 'exemplo',
      nome: 'Dona Maria das Graças',
      habilidades: ['colher', 'plantar', 'gerais'],
      local: 'Sítio Vargem Grande',
      whatsapp: '35999000006',
      publicadoEm: diasAtras(1),
    },
    {
      id: 'ex-trab-3',
      tipo: 'trabalhador',
      autorId: 'exemplo',
      nome: 'Tião do Leite',
      habilidades: ['ordenhar', 'gado'],
      local: 'Comunidade do Pinhal',
      whatsapp: '35999000007',
      publicadoEm: diasAtras(6),
    },
    {
      id: 'ex-trab-4',
      tipo: 'trabalhador',
      autorId: 'exemplo',
      nome: 'Juninho',
      habilidades: ['rocar', 'capinar', 'colher', 'gerais'],
      local: 'Perto da igreja de São Sebastião',
      whatsapp: '35999000008',
      publicadoEm: diasAtras(0),
    },
  ]
}
