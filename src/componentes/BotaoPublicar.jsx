// Botão de publicar dos formulários.
// Fica cinza (inativo) até tudo estar preenchido. Se a pessoa tocar mesmo assim,
// em vez de "não acontecer nada", mostramos o que falta em cada campo.
import Botao from './Botao'
import MensagemErro from './MensagemErro'

export default function BotaoPublicar({ cor, icone, pronto, enviando, erroGeral, aoPublicar, children }) {
  return (
    <div className="space-y-3">
      {erroGeral && (
        <div role="alert" className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
          <MensagemErro>{erroGeral}</MensagemErro>
        </div>
      )}
      <Botao
        cor={pronto && !enviando ? cor : 'inativo'}
        icone={icone}
        aria-disabled={!pronto || enviando}
        onClick={aoPublicar}
        className="min-h-16 text-xl"
      >
        {enviando ? 'Publicando...' : children}
      </Botao>
      {!pronto && <p className="text-center text-base text-stone-500">Preencha tudo acima para publicar.</p>}
    </div>
  )
}
