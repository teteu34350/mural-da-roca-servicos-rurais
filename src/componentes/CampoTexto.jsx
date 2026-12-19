// Campo de texto grande, com rótulo em cima, dica e mensagem de erro.
import MensagemErro from './MensagemErro'

export default function CampoTexto({ id, rotulo, dica, erro, prefixo, ...resto }) {
  const idDica = dica ? `${id}-dica` : undefined
  const idErro = erro ? `${id}-erro` : undefined
  return (
    <div>
      <label htmlFor={id} className="block text-xl font-bold text-stone-900">
        {rotulo}
      </label>
      {dica && (
        <p id={idDica} className="mt-1 text-lg text-stone-700">
          {dica}
        </p>
      )}
      <div className="relative mt-2">
        {prefixo && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-xl font-bold text-stone-700">
            {prefixo}
          </span>
        )}
        <input
          id={id}
          aria-invalid={erro ? true : undefined}
          aria-describedby={[idDica, idErro].filter(Boolean).join(' ') || undefined}
          className={[
            'block min-h-14 w-full rounded-2xl border-2 bg-white px-4 py-3 text-xl text-stone-900 placeholder:text-stone-500',
            prefixo ? 'pl-14' : '',
            erro ? 'border-red-700' : 'border-stone-500',
          ].join(' ')}
          {...resto}
        />
      </div>
      {erro && <MensagemErro id={idErro}>{erro}</MensagemErro>}
    </div>
  )
}
