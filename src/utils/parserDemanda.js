import * as XLSX from "xlsx";

export async function lerPlanilhaDemanda(file) {
  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
  });

  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  const linhas = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: "",
  });

  return gerarResumo(linhas);
}

function gerarResumo(linhas) {

  // ==========================
  // CAPTURA A DATA DA PLANILHA
  // ==========================

  let dataRelatorio = "";

  for (const linha of linhas) {

    const texto = linha.join(" ");

    const encontrou = texto.match(/(\d{2}\/\d{2}\/\d{4})/);

    if (encontrou) {
      dataRelatorio = encontrou[1];
      break;
    }

  }

  // ==========================

  let indiceDestino = -1;
  let indiceMotorista = -1;
  let indiceResponsavel = -1;

  const rotas = [];

  let lendo = false;

  for (const linha of linhas) {

    const texto = linha.join(" ").toUpperCase();

    if (
      texto.includes("CARREGAMENTO DEMANDA EXTRA") ||
      texto.includes("DEMANDA DO DIA")
    ) {
      lendo = false;
      continue;
    }

    if (
      linha.includes("Destino") &&
      linha.includes("Motorista") &&
      linha.includes("Responsável")
    ) {

      indiceDestino = linha.indexOf("Destino");
      indiceMotorista = linha.indexOf("Motorista");
      indiceResponsavel = linha.indexOf("Responsável");

      lendo = true;

      continue;
    }

    if (!lendo) continue;

    const destino = String(linha[indiceDestino] || "").trim();
    const motorista = String(linha[indiceMotorista] || "").trim();
    const responsavel = String(linha[indiceResponsavel] || "").trim();

    if (!destino || !motorista || !responsavel)
      continue;

    rotas.push({
      destino,
      motorista,
      responsavel,
    });

  }

  const mapa = {};

  rotas.forEach((rota) => {

    if (!mapa[rota.responsavel]) {

      mapa[rota.responsavel] = {

        nome: rota.responsavel,

        quantidade: 0,

        destinos: {},

        motoristas: [],

      };

    }

    mapa[rota.responsavel].quantidade++;

    mapa[rota.responsavel].destinos[rota.destino] =
      (mapa[rota.responsavel].destinos[rota.destino] || 0) + 1;

    if (
      !mapa[rota.responsavel].motoristas.includes(rota.motorista)
    ) {
      mapa[rota.responsavel].motoristas.push(
        rota.motorista
      );
    }

  });

  return {

    data: dataRelatorio,

    totalRotas: rotas.length,

    responsaveis: Object.values(mapa).sort(
      (a, b) => b.quantidade - a.quantidade
    ),

  };

}