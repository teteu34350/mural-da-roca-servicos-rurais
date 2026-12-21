// Mensagem amigável quando não há nada para mostrar.
export default function EstadoVazio({ icone: Icone, titulo, texto }) {
  return (
    <div className="rounded-[1.75rem] border-2 border-dashed border-stone-300 bg-white/60 px-6 py-12 text-center">
      {Icone && (
        <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-tinta-900 shadow-xl shadow-tinta-900/20">
          <Icone aria-hidden="true" className="size-9 text-lima-400" strokeWidth={2} />
        </div>
      )}
      <p className="mt-5 text-xl font-extrabold tracking-tight text-tinta-900">{titulo}</p>
      {texto && <p className="mx-auto mt-2 max-w-xs text-base text-stone-600">{texto}</p>}
    </div>
  )
}
