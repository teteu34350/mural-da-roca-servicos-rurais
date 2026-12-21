// Campo de texto grande, com rótulo em cima, dica e mensagem de erro.
import MensagemErro from './MensagemErro'

export default function CampoTexto({ id, rotulo, dica, erro, prefixo, ...resto }) {
  const idDica = dica ? `${id}-dica` : undefined
  const idErro = erro ? `${id}-erro` : undefined
  return (
    <div>
      <label htmlFor={id} className="block text-lg font-bold tracking-tight text-tinta-900">
        {rotulo}
      </label>
      {dica && (
        <p id={idDica} className="mt-0.5 text-base text-stone-500">
          {dica}
        </p>
      )}
      <div className="relative mt-2">
        {prefixo && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-lg font-bold text-stone-500">
            {prefixo}
          </span>
        )}
        <input
          id={id}
          aria-invalid={erro ? true : undefined}
          aria-describedby={[idDica, idErro].filter(Boolean).join(' ') || undefined}
          className={[
            'block min-h-14 w-full rounded-2xl bg-stone-50 px-4 py-3 text-lg text-tinta-900 placeholder:text-stone-400',
            'ring-1 transition outline-none focus:bg-white focus:ring-2',
            prefixo ? 'pl-14' : '',
            erro ? 'ring-rose-500 focus:ring-rose-500' : 'ring-stone-300 focus:ring-tinta-900',
          ].join(' ')}
          {...resto}
        />
      </div>
      {erro && <MensagemErro id={idErro}>{erro}</MensagemErro>}
    </div>
  )
}
