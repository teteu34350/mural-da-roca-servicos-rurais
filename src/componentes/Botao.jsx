// Botão grande padrão. As cores têm significado fixo em todo o app:
// verde = WhatsApp e salvar | laranja = oferecer trabalho | azul = anunciar serviço | vermelho = excluir
const CORES = {
  verde: 'bg-green-700 text-white hover:bg-green-800 active:bg-green-900',
  laranja: 'bg-orange-700 text-white hover:bg-orange-800 active:bg-orange-900',
  azul: 'bg-blue-700 text-white hover:bg-blue-800 active:bg-blue-900',
  vermelho: 'bg-red-700 text-white hover:bg-red-800 active:bg-red-900',
  neutro: 'bg-white text-stone-900 border-2 border-stone-800 hover:bg-stone-100 active:bg-stone-200',
  // Aparência de "ainda não dá para usar" (o formulário explica o que falta)
  inativo: 'bg-stone-300 text-stone-700 cursor-not-allowed',
}

export const classesBotao = (cor = 'neutro', larguraTotal = true) =>
  [
    'min-h-14 rounded-2xl px-5 py-3 text-xl font-extrabold tracking-wide',
    'flex items-center justify-center gap-3 text-center leading-tight',
    'select-none transition-colors',
    larguraTotal ? 'w-full' : '',
    CORES[cor] ?? CORES.neutro,
  ].join(' ')

export default function Botao({ cor, icone: Icone, larguraTotal = true, children, type = 'button', className = '', ...resto }) {
  return (
    <button type={type} className={`${classesBotao(cor, larguraTotal)} ${className}`} {...resto}>
      {Icone && <Icone aria-hidden="true" className="size-7 shrink-0" strokeWidth={2.5} />}
      <span>{children}</span>
    </button>
  )
}
