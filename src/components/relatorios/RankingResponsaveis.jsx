import {
  Users,
  User,
  ShoppingBag,
  Briefcase,
} from "lucide-react";

const cores = [
  {
    bg: "bg-[#0A4FA3]",
    icon: <Users size={34} color="white" />,
  },
  {
    bg: "bg-[#FFC928]",
    icon: <User size={34} color="white" />,
  },
  {
    bg: "bg-[#16A34A]",
    icon: <ShoppingBag size={34} color="white" />,
  },
  {
    bg: "bg-[#7C3AED]",
    icon: <Briefcase size={34} color="white" />,
  },
  {
    bg: "bg-[#EF4444]",
    icon: <Briefcase size={34} color="white" />,
  },
  {
    bg: "bg-[#0891B2]",
    icon: <Briefcase size={34} color="white" />,
  },
];

export default function RankingResponsaveis({ responsaveis }) {
  return (
    <div className="bg-white rounded-[34px] shadow-xl border border-slate-200 p-10">

      {responsaveis.map((resp, index) => {

        const cor = cores[index % cores.length];

        return (

          <div
            key={resp.nome}
            className={`flex items-center justify-between py-8 ${
              index !== responsaveis.length - 1
                ? "border-b border-slate-200"
                : ""
            }`}
          >

            <div className="flex items-center gap-6">

              <div
                className={`${cor.bg} w-20 h-20 rounded-full flex items-center justify-center shadow-md`}
              >
                {cor.icon}
              </div>

              <div>

                <div className="text-[42px] leading-none font-black text-[#062B63] uppercase">
                  {resp.nome}
                </div>

                <div className="text-[24px] text-gray-500 mt-2 font-medium">
                  {resp.quantidade} ROTAS
                </div>

              </div>

            </div>

            <div
              className={`${cor.bg} w-[88px] h-[88px] rounded-[22px] flex items-center justify-center text-white font-black text-[54px] shadow-md`}
            >
              {resp.quantidade}
            </div>

          </div>

        );

      })}

    </div>
  );
}