// Botão grande padrão. As cores têm significado fixo em todo o app:
// verde = WhatsApp e salvar | laranja = oferecer trabalho | azul = anunciar serviço | vermelho = excluir
const CORES = {
  verde: 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-600/25 hover:from-emerald-600 hover:to-emerald-700',
  laranja: 'bg-gradient-to-b from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-600/25 hover:from-orange-600 hover:to-orange-700',
  azul: 'bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-600/25 hover:from-indigo-600 hover:to-indigo-700',
  vermelho: 'bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-600/25 hover:from-rose-600 hover:to-rose-700',
  escuro: 'bg-tinta-900 text-white shadow-lg shadow-tinta-900/20 hover:bg-tinta-800',
  lima: 'bg-lima-400 text-tinta-900 shadow-lg shadow-lima-500/30 hover:bg-lima-300',
  neutro: 'bg-white text-tinta-900 ring-1 ring-tinta-900/10 shadow-sm hover:bg-stone-50',
  // Aparência de "ainda não dá para usar" (o formulário explica o que falta)
  inativo: 'bg-stone-200 text-stone-600 cursor-not-allowed',
}

export const classesBotao = (cor = 'neutro', larguraTotal = true) =>
  [
    'min-h-14 rounded-2xl px-5 py-3 text-lg font-bold',
    'flex items-center justify-center gap-2.5 text-center leading-tight',
    'select-none transition-all duration-150 active:scale-[0.98]',
    larguraTotal ? 'w-full' : '',
    CORES[cor] ?? CORES.neutro,
  ].join(' ')

export default function Botao({ cor, icone: Icone, larguraTotal = true, children, type = 'button', className = '', ...resto }) {
  return (
    <button type={type} className={`${classesBotao(cor, larguraTotal)} ${className}`} {...resto}>
      {Icone && <Icone aria-hidden="true" className="size-6 shrink-0" strokeWidth={2.5} />}
      <span>{children}</span>
    </button>
  )
}
