import { toPng } from "html-to-image";
import { useState } from "react";
import DashboardDemanda from "../components/dashboard/DashboardDemanda";
import { lerPlanilhaPeriodo } from "../utils/parserDemandaPeriodo";

export default function DemandaSemana() {

  const [dataInicial, setDataInicial] = useState("");
  const [dataFinal, setDataFinal] = useState("");
  const [resumo, setResumo] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function importarPlanilha(e) {

    const file = e.target.files[0];

    if (!file) return;

    if (!dataInicial || !dataFinal) {
      alert("Selecione a Data Inicial e a Data Final.");
      return;
    }

    setCarregando(true);

    try {

      const resultado = await lerPlanilhaPeriodo(
        file,
        dataInicial,
        dataFinal
      );

      localStorage.setItem(
        "demandaSemana",
        JSON.stringify({
          descricao: resultado.periodo,
          info: `${resultado.totalRotas} rotas`,
        })
      );
    
const historico = JSON.parse(
  localStorage.getItem("historicoDemandaPeriodo") || "[]"
);

historico.push({
  periodo: resultado.periodo,
  totalRotas: resultado.totalRotas,
});

localStorage.setItem(
  "historicoDemandaPeriodo",
  JSON.stringify(historico)
);

console.log(resultado);

setResumo(resultado);

} catch (erro) {

  console.error(erro);

  alert(erro.message);

}

setCarregando(false);

}
   

  async function baixarPNG() {

  try {

    const elemento = document.getElementById("dashboard-demanda");

    if (!elemento) {
      alert("Dashboard não encontrado.");
      return;
    }

    const dataUrl = await toPng(elemento, {
      cacheBust: true,
      pixelRatio: 3,
      backgroundColor: "#EEF2F7",
    });

    // Salva a prévia para a Home
    localStorage.setItem(
      "preview_demanda_periodo",
      dataUrl
    );

    const link = document.createElement("a");

    link.download = `Demanda_${resumo.periodo}.png`;

    link.href = dataUrl;

    link.click();

  } catch (erro) {

    console.error(erro);
    alert("Erro ao gerar imagem.");

  }

}

  return (

    <div className="bg-[#E9EEF5] min-h-screen p-10">

      {!resumo ? (

        <div className="bg-white rounded-[30px] shadow-xl p-10 max-w-3xl mx-auto">

          <h1 className="text-5xl font-black text-[#062B63] text-center mb-10">
            DEMANDA OPERACIONAL
          </h1>

          <div className="grid grid-cols-2 gap-6">

            <div>

              <label className="font-bold text-[#062B63]">
                Data Inicial
              </label>

              <input
                type="date"
                value={dataInicial}
                onChange={(e) => setDataInicial(e.target.value)}
                className="w-full mt-2 border rounded-xl p-4 text-lg"
              />

            </div>

            <div>

              <label className="font-bold text-[#062B63]">
                Data Final
              </label>

              <input
                type="date"
                value={dataFinal}
                onChange={(e) => setDataFinal(e.target.value)}
                className="w-full mt-2 border rounded-xl p-4 text-lg"
              />

            </div>

          </div>

          <label className="mt-8 flex justify-center cursor-pointer bg-[#062B63] hover:bg-[#083a86] text-white rounded-2xl py-5 text-lg font-bold">

            📂 Importar Planilha

            <input
              hidden
              type="file"
              accept=".xlsx,.xls"
              onChange={importarPlanilha}
            />

          </label>

          {carregando && (

            <div className="text-center mt-6 text-lg font-bold text-[#062B63]">
              Lendo planilha...
            </div>

          )}

        </div>

      ) : (

        <>
         <div className="max-w-[1450px] mx-auto flex justify-end gap-4 mb-6">

          <button
            onClick={baixarPNG}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl transition"
          >
            🖼 Baixar PNG
          </button>

          <button
            onClick={() => setResumo(null)}
            className="bg-[#062B63] hover:bg-[#0A4FA3] text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl transition"
          >
            ↩ Nova Planilha
          </button>

        </div>

        <DashboardDemanda
          resumo={resumo}
        />

        </>
            )}

    </div>

  );

}