// Mensagem amigável quando não há nada para mostrar.
export default function EstadoVazio({ icone: Icone, titulo, texto }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-terra-300 bg-white/70 px-5 py-10 text-center">
      {Icone && (
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-terra-100">
          <Icone aria-hidden="true" className="size-10 text-terra-700" strokeWidth={2} />
        </div>
      )}
      <p className="mt-4 text-2xl font-extrabold text-stone-900">{titulo}</p>
      {texto && <p className="mt-2 text-lg text-stone-700">{texto}</p>}
    </div>
  )
}
