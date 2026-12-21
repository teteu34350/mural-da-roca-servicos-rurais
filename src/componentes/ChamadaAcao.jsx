// Cartão de chamada no topo das listas: pergunta curta + botão de ação colorido.
import Botao from './Botao'

const FUNDOS = {
  laranja: 'from-amber-50 via-white to-orange-50 ring-orange-200/70',
  azul: 'from-indigo-50 via-white to-violet-50 ring-indigo-200/70',
}

export default function ChamadaAcao({ cor, icone, titulo, texto, rotulo, aoTocar }) {
  return (
    <div className={`sombra-cartao rounded-[1.75rem] bg-gradient-to-br p-5 ring-1 ${FUNDOS[cor]}`}>
      <p className="text-xl font-extrabold tracking-tight text-tinta-900">{titulo}</p>
      <p className="mt-1 text-base text-stone-600">{texto}</p>
      <div className="mt-4">
        <Botao cor={cor} icone={icone} onClick={aoTocar}>{rotulo}</Botao>
      </div>
    </div>
  )
}
