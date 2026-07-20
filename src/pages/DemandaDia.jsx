import { useState } from "react";
import { toPng } from "html-to-image";

import RelatorioDemanda from "../components/relatorios/RelatorioDemanda";
import { lerPlanilhaDemanda } from "../utils/parserDemanda";

export default function DemandaDia() {

  const [resumo, setResumo] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function importarPlanilha(e) {

    const file = e.target.files[0];

    if (!file) return;

    setCarregando(true);

    try {

      const resultado = await lerPlanilhaDemanda(file);

      localStorage.setItem(
        "demandaDia",
        JSON.stringify({
          descricao: resultado.data,
          info: `${resultado.totalRotas} rotas`,
        })
      );
      const historico = JSON.parse(
  localStorage.getItem("historicoDemandaDia") || "[]"
);

const existe = historico.find(
  item => item.data === resultado.data
);

if (!existe) {

  historico.push({

    data: resultado.data,

    totalRotas: resultado.totalRotas,

  });

  localStorage.setItem(
    "historicoDemandaDia",
    JSON.stringify(historico)
  );

}

      console.log(resultado);
      setResumo(resultado);

    } catch (erro) {

      console.error(erro);
      alert(erro.message);

    }

    setCarregando(false);

  }

  async function gerarImagem() {

  try {

    const elemento = document.getElementById("relatorio");

    if (!elemento) {
      alert("Relatório não encontrado.");
      return;
    }

    const dataUrl = await toPng(elemento, {
      cacheBust: true,
      pixelRatio: 3,
      backgroundColor: "#ffffff",
    });

    // Salva a miniatura para aparecer na Home
    localStorage.setItem(
      "preview_demanda_dia",
      dataUrl
    );

    const link = document.createElement("a");

    link.download = `Fechamento_${resumo.data}.png`;

    link.href = dataUrl;

    link.click();

  } catch (erro) {

    console.error(erro);
    alert(erro.message);

  }

}

  return (

    <div className="p-8">

      <div className="flex items-center gap-4 mb-8">

        <label className="cursor-pointer bg-[#062B63] hover:bg-[#083a86] text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-lg transition">

          📂 Importar Planilha

          <input
            hidden
            type="file"
            accept=".xlsx,.xls"
            onChange={importarPlanilha}
          />

        </label>

        <button
          onClick={gerarImagem}
          disabled={!resumo}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-lg transition"
        >

          🖼️ Baixar PNG

        </button>

      </div>
       {carregando && (

        <div className="bg-white rounded-2xl shadow p-8 text-center">

          <h2 className="text-2xl font-bold text-[#062B63]">
            Lendo planilha...
          </h2>

        </div>

      )}

      {!carregando && !resumo && (

        <div className="bg-white rounded-3xl border-2 border-dashed border-gray-300 shadow-xl p-20 text-center">

          <div className="text-5xl mb-5">
            📄
          </div>

          <h2 className="text-3xl font-bold text-[#062B63] mb-3">

            Importe a planilha da Demanda

          </h2>

          <p className="text-gray-500 text-lg">

            Selecione um arquivo Excel para gerar automaticamente o fechamento.

          </p>

        </div>

      )}

      {resumo && (

        <div className="mt-8 flex justify-center">

          <RelatorioDemanda
            resumo={resumo}
          />

        </div>

      )}

    </div>

  );

}