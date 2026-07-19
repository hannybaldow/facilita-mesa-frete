import { NavLink } from "react-router-dom";
import {
  House,
  Truck,
  CalendarDays,
  UserRound,
  History,
  Settings,
} from "lucide-react";

const menu = [
  {
    nome: "Início",
    rota: "/",
    icone: House,
  },
  {
    nome: "Demanda do Dia",
    rota: "/demanda-dia",
    icone: Truck,
  },
  {
    nome: "Demanda por Período",
    rota: "/demanda-semana",
    icone: CalendarDays,
  },
  {
    nome: "Cadastro",
    rota: "/cadastro-dia",
    icone: UserRound,
  },
  {
    nome: "Histórico",
    rota: "/historico",
    icone: History,
  },
 
];

export default function Sidebar() {
  return (
    <aside className="w-80 bg-gradient-to-b from-[#062B63] to-[#041E47] text-white flex flex-col shadow-2xl">

      {/* Logo */}

      <div className="py-8 border-b border-blue-800 text-center">

        <h1 className="text-5xl font-black tracking-wide">
          FACILITA
        </h1>

        <p className="text-yellow-400 text-2xl font-bold mt-2">
          MESA FRETE
        </p>

      </div>

      {/* Menu */}

      <nav className="flex-1 px-5 py-8">

        {menu.map((item) => {

          const Icon = item.icone;

          return (

            <NavLink
              key={item.nome}
              to={item.rota}
              className={({ isActive }) =>
                `flex items-center gap-5 h-16 px-6 rounded-2xl mb-4 transition-all duration-300 ${
                  isActive
                    ? "bg-[#2563EB] shadow-lg border-l-4 border-white"
                    : "hover:bg-[#0A4FA3]"
                }`
              }
            >

              <Icon size={28} strokeWidth={2.3} />

              <span className="text-lg font-bold">
                {item.nome}
              </span>

            </NavLink>

          );

        })}

      </nav>

      {/* Rodapé */}

      <div className="border-t border-blue-900 p-6">

        <div className="flex items-center gap-4">

          <Truck
            size={40}
            className="text-[#3B82F6]"
          />

          <div>

            <div className="font-bold">
              Facilita Mesa Frete
            </div>

            <div className="text-sm text-slate-300">
              Sistema de Gestão Logística
            </div>

            <div className="text-xs text-slate-400 mt-1">
              Versão 1.0.0
            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}