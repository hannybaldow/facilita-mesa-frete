import * as XLSX from "xlsx";

export async function lerPlanilhaPeriodo(
  file,
  dataInicial,
  dataFinal
) {
  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
  });

  const rotas = [];

  for (const nomeAba of workbook.SheetNames) {

    if (nomeAba === "-") continue;

    const dataAba = converterNomeAba(nomeAba);

    if (!dataAba) continue;

    if (dataAba < dataInicial || dataAba > dataFinal)
      continue;

    const sheet = workbook.Sheets[nomeAba];

   const linhas = XLSX.utils.sheet_to_json(sheet, {
  header: 1,
  defval: "",
});


    const rotasAba = lerRotasDaAba(linhas);


rotas.push(...rotasAba);

  }

  return gerarResumo(rotas, dataInicial, dataFinal);
}

function converterNomeAba(nome) {

  const partes = nome.split("-");

  if (partes.length !== 2)
    return null;

  return `2026-${partes[1]}-${partes[0]}`;

}

function lerRotasDaAba(linhas) {

  const rotas = [];

  let lendo = false;

  let indiceDestino = -1;
  let indiceMotorista = -1;
  let indiceResponsavel = -1;

  for (const linha of linhas) {

    const texto = linha
      .join(" ")
      .toUpperCase()
      .trim();

    if (
      texto.includes("VEÍCULOS SPOT") ||
      texto.includes("VEICULOS SPOT")
    ) {
      break;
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

    if (!lendo)
      continue;

    const destino = String(
      linha[indiceDestino] || ""
    ).trim();

    const motorista = String(
      linha[indiceMotorista] || ""
    ).trim();

    const responsavel = String(
      linha[indiceResponsavel] || ""
    ).trim();

    if (!destino) continue;

    const destinoMaiusculo = destino.toUpperCase();

    if (
      destinoMaiusculo === "DESTINO" ||
      destinoMaiusculo === "DEMANDA DO DIA" ||
      destinoMaiusculo === "CARREGAMENTO DEMANDA EXTRA" ||
      destinoMaiusculo === "VEÍCULOS SPOT" ||
      destinoMaiusculo === "VEICULOS SPOT"
    ) {
      continue;
    }

    rotas.push({
      destino,
      motorista,
      responsavel,
    });

  }

  return rotas;

}

function gerarResumo(rotas, dataInicial, dataFinal) {

  const mapaResponsaveis = {};
  const mapaDestinos = {};

  rotas.forEach((rota) => {

    if (!mapaResponsaveis[rota.responsavel]) {

      mapaResponsaveis[rota.responsavel] = {
        nome: rota.responsavel,
        quantidade: 0,
        destinos: {},
        motoristas: [],
      };

    }

    mapaResponsaveis[rota.responsavel].quantidade++;

    mapaResponsaveis[rota.responsavel].destinos[rota.destino] =
      (mapaResponsaveis[rota.responsavel].destinos[rota.destino] || 0) + 1;

    if (
      rota.motorista &&
      !mapaResponsaveis[rota.responsavel].motoristas.includes(
        rota.motorista
      )
    ) {
      mapaResponsaveis[rota.responsavel].motoristas.push(
        rota.motorista
      );
    }

    mapaDestinos[rota.destino] =
      (mapaDestinos[rota.destino] || 0) + 1;

  });

  const destinos = Object.entries(mapaDestinos)
    .map(([nome, quantidade]) => ({
      nome,
      quantidade,
    }))
    .sort((a, b) => b.quantidade - a.quantidade);

  const responsaveis = Object.values(mapaResponsaveis)
    .map((resp) => ({

      ...resp,

      destinos: Object.entries(resp.destinos)
        .map(([nome, quantidade]) => ({
          nome,
          quantidade,
        }))
        .sort((a, b) => b.quantidade - a.quantidade),

    }))
    .sort((a, b) => b.quantidade - a.quantidade);

  return {

    periodo: `${formatarData(dataInicial)} até ${formatarData(dataFinal)}`,

    totalRotas: rotas.length,

    destinos,

    responsaveis,

  };

}

function formatarData(data) {

  const partes = data.split("-");

  return `${partes[2]}/${partes[1]}/${partes[0]}`;

}