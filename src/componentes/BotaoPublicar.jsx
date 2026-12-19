// Botão de publicar dos formulários.
// Fica cinza (inativo) até tudo estar preenchido. Se a pessoa tocar mesmo assim,
// em vez de "não acontecer nada", mostramos o que falta em cada campo.
import Botao from './Botao'
import MensagemErro from './MensagemErro'

export default function BotaoPublicar({ cor, icone, pronto, enviando, erroGeral, aoPublicar, children }) {
  return (
    <div className="space-y-3">
      {erroGeral && (
        <div role="alert" className="rounded-2xl border-2 border-red-700 bg-red-50 p-4">
          <MensagemErro>{erroGeral}</MensagemErro>
        </div>
      )}
      <Botao
        cor={pronto && !enviando ? cor : 'inativo'}
        icone={icone}
        aria-disabled={!pronto || enviando}
        onClick={aoPublicar}
      >
        {enviando ? 'PUBLICANDO...' : children}
      </Botao>
      {!pronto && <p className="text-center text-lg text-stone-700">Preencha tudo acima para publicar.</p>}
    </div>
  )
}
