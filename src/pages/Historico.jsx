import { Trash2 } from "lucide-react";
export default function Historico() {

  const demandaDia = JSON.parse(
    localStorage.getItem("historicoDemandaDia") || "[]"
  );

  const demandaPeriodo = JSON.parse(
    localStorage.getItem("historicoDemandaPeriodo") || "[]"
  );

  const cadastro = JSON.parse(
    localStorage.getItem("historicoCadastros") || "[]"
  );

  const historico = [];

  demandaDia.forEach((item) => {

    historico.push({

      data: item.data,
      tipo: "🚚 Demanda do Dia",
      resumo: `${item.totalRotas} rotas`,
      cor: "bg-blue-100 text-blue-700",

    });

  });

  demandaPeriodo.forEach((item) => {

    historico.push({

      data: item.periodo,
      tipo: "📅 Demanda por Período",
      resumo: `${item.totalRotas} rotas`,
      cor: "bg-indigo-100 text-indigo-700",

    });

  });

  cadastro.forEach((item) => {

    historico.push({

      data: item.data,
      tipo: "👤 Cadastro",
      resumo: `${item.total} cadastros`,
      cor: "bg-green-100 text-green-700",

    });

  });

  historico.sort((a, b) => b.data.localeCompare(a.data));

  function limparHistorico() {

    if (!window.confirm("Deseja apagar todo o histórico?"))
      return;

    localStorage.removeItem("historicoDemandaDia");
    localStorage.removeItem("historicoDemandaPeriodo");
    localStorage.removeItem("historicoCadastros");

    window.location.reload();

  }

  return (

    <div className="max-w-[1650px] mx-auto p-8">

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-black text-[#062B63]">

            HISTÓRICO

          </h1>

          <p className="text-slate-500 text-xl mt-2">

            Todos os relatórios gerados.

          </p>

        </div>

        <button
          onClick={limparHistorico}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3"
        >

          <Trash2 size={22} />

          Limpar Histórico

        </button>

      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-[#062B63] text-white">

            <tr>

              <th className="text-left p-6 text-xl">
                Data
              </th>

              <th className="text-left p-6 text-xl">
                Tipo
              </th>

              <th className="text-left p-6 text-xl">
                Resumo
              </th>

              

            </tr>

          </thead>

          <tbody>

            {historico.map((item, index) => (

              <tr
                key={index}
                className="border-b hover:bg-slate-50 transition"
              >

                <td className="p-6 text-lg font-semibold">

                  {item.data}

                </td>

                <td className="p-6">

                  <span className={`${item.cor} px-4 py-2 rounded-full font-bold`}>

                    {item.tipo}

                  </span>

                </td>

                <td className="p-6 text-lg font-bold text-[#062B63]">

                  {item.resumo}

                </td>

                
              </tr>

            ))}

            {historico.length === 0 && (

              <tr>

                <td
                  colSpan={3}
                  className="text-center p-20 text-2xl text-slate-500"
                >

                  Nenhum relatório encontrado.

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}