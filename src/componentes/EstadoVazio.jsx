// Mensagem amigável quando não há nada para mostrar.
export default function EstadoVazio({ icone: Icone, titulo, texto }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-stone-400 bg-white px-5 py-10 text-center">
      {Icone && <Icone aria-hidden="true" className="mx-auto size-14 text-stone-500" strokeWidth={2} />}
      <p className="mt-4 text-2xl font-extrabold text-stone-900">{titulo}</p>
      {texto && <p className="mt-2 text-lg text-stone-700">{texto}</p>}
    </div>
  )
}
