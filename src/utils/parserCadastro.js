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

    .filter(item => item.cpf !== "");

  return {

    data,

    total: registros.length,

    registros,

  };

}