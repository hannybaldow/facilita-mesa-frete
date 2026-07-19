export default function Card({
  titulo,
  valor,
  cor = "bg-white",
  texto = "text-slate-800",
}) {
  return (
    <div
      className={`
        ${cor}
        rounded-2xl
        shadow-md
        p-6
        border
        border-slate-200
        transition-all
        duration-300
        hover:shadow-xl
      `}
    >
      <h3 className="text-sm font-semibold uppercase text-slate-500 mb-3">
        {titulo}
      </h3>

      <h1 className={`text-5xl font-bold ${texto}`}>
        {valor}
      </h1>
    </div>
  );
}