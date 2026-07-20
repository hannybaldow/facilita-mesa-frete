import * as XLSX from "xlsx";

export async function lerCadastro(file) {

  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
  });

  const sheet = workbook.Sheets["Shopee"];

  if (!sheet) {
    throw new Error("A aba 'Shopee' não foi encontrada.");
  }

  const linhas = XLSX.utils.sheet_to_json(sheet, {
    defval: "",
  });

  const dataImportacao = new Date();
  const data = dataImportacao.toLocaleDateString("pt-BR");

  const registros = linhas
    .map((linha) => ({

      cpf: String(linha["CPF"] || "")
        .replace(/\D/g, "")
        .trim(),

      motorista: String(
        linha["Motorista"] || ""
      ).trim(),

      status: String(
        linha["Status"] || ""
      ).trim(),

      responsavel: String(
        linha["Responsável"] || ""
      ).trim(),

      data,

    }))
    .filter((item) => item.cpf !== "");

  const anterior = JSON.parse(
    localStorage.getItem("cadastroAnterior") || "[]"
  );

  const mapaAnterior = {};

  anterior.forEach((item) => {
    mapaAnterior[item.cpf] = item;
  });

  const novos = [];
  const alterados = [];

  registros.forEach((registro) => {

    const antigo = mapaAnterior[registro.cpf];

    if (!antigo) {

      novos.push(registro);

    } else if (antigo.status !== registro.status) {

      alterados.push({

        ...registro,

        statusAnterior: antigo.status,
        statusAtual: registro.status,

      });

    }

  });

  const reprovados = registros
    .filter((registro) => {

      const status = String(registro.status || "")
        .trim()
        .toUpperCase();

      return (
        status === "REPROVADO" ||
        status.includes("REPROV")
      );

    })
    .map((registro) => {

      const antigo = mapaAnterior[registro.cpf];

      return {

        ...registro,

        statusAnterior: antigo
          ? antigo.status
          : "-",

        statusAtual: registro.status,

      };

    });

  localStorage.setItem(
    "cadastroAnterior",
    JSON.stringify(registros)
  );

  const contagemHoje = {};

  registros.forEach((registro) => {

    contagemHoje[registro.status] =
      (contagemHoje[registro.status] || 0) + 1;

  });

  const contagemOntem = {};

  anterior.forEach((registro) => {

    contagemOntem[registro.status] =
      (contagemOntem[registro.status] || 0) + 1;

  });

  const nomesStatus = [
    "Aprovado",
    "Pendente",
    "Processando",
    "Reprovado",
    "Inativo",
  ];

  const status = nomesStatus.map((nome) => ({
    nome,
    ontem: contagemOntem[nome] || 0,
    hoje: contagemHoje[nome] || 0,
    diferenca:
      (contagemHoje[nome] || 0) -
      (contagemOntem[nome] || 0),
  }));
  return {

    data,

    total: registros.length,

    registros,

    novos,

    alterados,

    reprovados,

    status,

  };

}