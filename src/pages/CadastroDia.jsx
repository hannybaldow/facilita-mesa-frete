import { useState } from "react";
import { toPng } from "html-to-image";

import DashboardCadastro from "../components/dashboard/DashboardCadastro";
import { lerCadastro } from "../utils/parserCadastro";
import { compararCadastros } from "../utils/compararCadastros";

export default function CadastroDia() {

  const [resumo, setResumo] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function importar(e) {

    const file = e.target.files[0];

    if (!file) return;

    setCarregando(true);

    try {

     const cadastro = await lerCadastro(file);

const hoje = cadastro.registros;

      const historico = JSON.parse(
  localStorage.getItem("historicoCadastros") || "[]"
);

const ontem =
  historico.length > 0
    ? historico[historico.length - 1].registros
    : [];

      const comparacao = compararCadastros(ontem, hoje);

const resultado = {
  ...cadastro,

  novos: comparacao.novos,
  alterados: comparacao.alterados,

  reprovados: cadastro.reprovados,
  status: cadastro.status,
  total: cadastro.total,
};

     const indice = historico.findIndex(
  item => item.data === cadastro.data
);

if (indice >= 0) {

  historico[indice] = {

    data: cadastro.data,
    total: cadastro.total,
    registros: hoje,

  };

} else {

  historico.push({

    data: cadastro.data,
    total: cadastro.total,
    registros: hoje,

  });

}

localStorage.setItem(
  "historicoCadastros",
  JSON.stringify(historico)
);

      localStorage.setItem(
        "cadastroDia",
        JSON.stringify({
          descricao: resultado.data,
          info: `${cadastro.total} cadastros`,
        })
      );

      setResumo(resultado);

    } catch (erro) {

      console.error(erro);

      alert(erro.message);

    }

    setCarregando(false);

  }

  async function baixarPNG() {

  try {

    const elemento = document.getElementById("dashboard-cadastro");

    if (!elemento) {
      alert("Dashboard não encontrado.");
      return;
    }

    const dataUrl = await toPng(elemento, {
      cacheBust: true,
      pixelRatio: 3,
      backgroundColor: "#EEF2F7",
    });

    // Salva a imagem para aparecer na Home
    localStorage.setItem(
      "preview_cadastro",
      dataUrl
    );

    const link = document.createElement("a");

    link.download = `Cadastro_${resumo.data}.png`;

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

            CADASTRO DIÁRIO

          </h1>

          <label className="flex justify-center cursor-pointer bg-[#062B63] hover:bg-[#0A4FA3] text-white rounded-2xl py-5 text-lg font-bold">

            📂 Importar Planilha

            <input
              hidden
              type="file"
              accept=".xlsx,.xls"
              onChange={importar}
            />

          </label>

          {carregando && (

            <div className="text-center mt-8 text-xl font-bold text-[#062B63]">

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

          <DashboardCadastro resumo={resumo} />

        </>

      )}

    </div>

  );

}