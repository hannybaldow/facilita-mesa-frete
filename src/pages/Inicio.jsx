import { Link } from "react-router-dom";
import {
  Truck,
  CalendarDays,
  UserRound,
  ArrowRight,
} from "lucide-react";

export default function Inicio() {

  const agora = new Date().toLocaleString("pt-BR");

  const demandaDia = JSON.parse(
    localStorage.getItem("demandaDia") || "null"
  );

  const demandaPeriodo = JSON.parse(
    localStorage.getItem("demandaSemana") || "null"
  );

  const cadastro = JSON.parse(
    localStorage.getItem("cadastroDia") || "null"
  );

  const cards = [
    {
      titulo: "Demanda do Dia",
      rota: "/demanda-dia",
      icone: Truck,
      cor: "bg-blue-600",
      dados: demandaDia,
    },
    {
      titulo: "Demanda por Período",
      rota: "/demanda-semana",
      icone: CalendarDays,
      cor: "bg-indigo-600",
      dados: demandaPeriodo,
    },
    {
      titulo: "Cadastro",
      rota: "/cadastro-dia",
      icone: UserRound,
      cor: "bg-green-600",
      dados: cadastro,
    },
  ];

  return (
    <div className="max-w-[1600px] mx-auto p-8">

      <div className="bg-gradient-to-r from-[#062B63] to-[#0A4FA3] rounded-3xl shadow-xl p-10 mb-10">

        <h1 className="text-5xl font-black text-white">
          FACILITA • MESA FRETE
        </h1>

        <p className="text-cyan-300 text-xl mt-3">
          Painel Operacional
        </p>

        <p className="text-white/80 mt-5">
          Última atualização: {agora}
        </p>

      </div>

      <div className="space-y-6">

        {cards.map((card) => {

          const Icon = card.icone;

          return (

            <div
              key={card.titulo}
            className="bg-white rounded-3xl shadow-xl p-10 flex justify-between items-center hover:shadow-2xl transition"
            >

              <div className="flex items-center gap-6">

                <div
                  className={`${card.cor} w-20 h-20 rounded-3xl flex items-center justify-center`}
                >

                  <Icon
                    size={42}
                    className="text-white"
                  />

                </div>

                <div>

                  <h2 className="text-4xl font-black text-[#062B63]">
                    {card.titulo}
                  </h2>

                  <p className="text-slate-500 mt-3 text-lg">
                    {card.dados?.descricao || "Nenhum relatório gerado"}
                  </p>

                  <p className="text-2xl font-black text-[#062B63] mt-1">
                    {card.dados?.info || "-"}
                  </p>

                </div>

              </div>

              <Link
                to={card.rota}
                className="bg-[#062B63] hover:bg-[#0A4FA3] text-white px-10 py-5 text-xl rounded-2xl font-bold text-lg transition"
              >
                Abrir →
              </Link>

            </div>

          );

        })}

      </div>

    </div>
  );

}