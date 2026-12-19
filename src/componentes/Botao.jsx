// Botão grande padrão. As cores têm significado fixo em todo o app:
// verde = WhatsApp e salvar | laranja = oferecer trabalho | azul = anunciar serviço | vermelho = excluir
// A borda de baixo mais escura dá cara de "botão de apertar", fácil de reconhecer.
const CORES = {
  verde: 'bg-green-700 text-white border-b-4 border-green-900 hover:bg-green-800',
  laranja: 'bg-orange-700 text-white border-b-4 border-orange-900 hover:bg-orange-800',
  azul: 'bg-blue-700 text-white border-b-4 border-blue-900 hover:bg-blue-800',
  vermelho: 'bg-red-700 text-white border-b-4 border-red-900 hover:bg-red-800',
  neutro: 'bg-white text-terra-900 border-2 border-b-4 border-terra-700 hover:bg-terra-50',
  // Aparência de "ainda não dá para usar" (o formulário explica o que falta)
  inativo: 'bg-stone-300 text-stone-700 border-b-4 border-stone-400 cursor-not-allowed',
}

export const classesBotao = (cor = 'neutro', larguraTotal = true) =>
  [
    'min-h-14 rounded-2xl px-5 py-3 text-xl font-extrabold tracking-wide',
    'flex items-center justify-center gap-3 text-center leading-tight',
    'shadow-md shadow-black/10 select-none transition',
    'active:translate-y-0.5 active:border-b-2',
    larguraTotal ? 'w-full' : '',
    CORES[cor] ?? CORES.neutro,
  ].join(' ')

export default function Botao({ cor, icone: Icone, larguraTotal = true, children, type = 'button', className = '', ...resto }) {
  return (
    <button type={type} className={`${classesBotao(cor, larguraTotal)} ${className}`} {...resto}>
      {Icone && <Icone aria-hidden="true" className="size-7 shrink-0" strokeWidth={2.75} />}
      <span>{children}</span>
    </button>
  )
}
