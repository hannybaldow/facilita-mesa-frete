import {
  Truck,
  Users,
  ShoppingBag,
  Building2,
  Briefcase,
} from "lucide-react";

const icones = {
  rotas: Truck,
  mesa: Building2,
  flavio: Users,
  shopee: ShoppingBag,
  villares: Briefcase,
};

const cores = {
  rotas: "#062B63",
  mesa: "#2563EB",
  flavio: "#FACC15",
  shopee: "#22C55E",
  villares: "#F97316",
};

export default function CardIndicador({
  tipo,
  titulo,
  valor,
}) {

  const Icon = icones[tipo] || Building2;

  return (

   <div className="bg-white rounded-[34px] shadow-xl border border-slate-200 px-8 py-7 h-[170px] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

      <div className="flex justify-between items-center">

        <div>

          <div className="text-slate-500 font-bold uppercase text-lg">
            {titulo}
          </div>

          <div
  className="font-black mt-4 leading-none"
  style={{
    fontSize: "82px",
              color: cores[tipo] || "#062B63",
            }}
          >
            {valor}
          </div>

        </div>

        <div
  className="w-24 h-24 rounded-[26px] flex items-center justify-center shadow-lg"
          style={{
            background: cores[tipo] || "#062B63",
          }}
        >

          <Icon
            color="white"
            size={46}
          />

        </div>

      </div>

    </div>

  );

}