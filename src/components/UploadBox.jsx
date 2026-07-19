import { Upload } from "lucide-react";

export default function UploadBox({ titulo }) {
  return (
    <button
      className="
        w-full
        bg-white
        rounded-2xl
        border-2
        border-dashed
        border-slate-300
        p-8
        flex
        flex-col
        items-center
        justify-center
        gap-3
        hover:border-blue-600
        hover:bg-blue-50
        transition-all
      "
    >
      <Upload size={42} className="text-blue-700" />

      <h2 className="text-lg font-bold text-slate-700">
        {titulo}
      </h2>

      <p className="text-sm text-slate-500">
        Clique para selecionar uma planilha Excel
      </p>
    </button>
  );
}