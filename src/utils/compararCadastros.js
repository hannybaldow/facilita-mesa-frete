export function compararCadastros(ontem, hoje) {

  const mapaOntem = {};
  const mapaHoje = {};

  ontem.forEach((item) => {
    mapaOntem[item.cpf] = item;
  });

  hoje.forEach((item) => {
    mapaHoje[item.cpf] = item;
  });

  const novos = [];
  const alterados = [];

  hoje.forEach((item) => {

    const antigo = mapaOntem[item.cpf];

    if (!antigo) {

      novos.push(item);
      return;

    }

    if (antigo.status !== item.status) {

      alterados.push({

        cpf: item.cpf,
        motorista: item.motorista,
        statusAnterior: antigo.status,
        statusAtual: item.status,

      });

    }

  });

  // TODOS os reprovados da planilha atual
  const reprovados = hoje
    .filter(item =>
      String(item.status)
        .trim()
        .toUpperCase()
        .includes("REPROV")
    )
    .map(item => {

      const antigo = mapaOntem[item.cpf];

      return {

        cpf: item.cpf,
        motorista: item.motorista,
        statusAnterior: antigo ? antigo.status : "-",
        statusAtual: item.status,

      };

    });

  const statusOntem = {};
  const statusHoje = {};

  ontem.forEach((item) => {

    if (!item.status) return;

    statusOntem[item.status] =
      (statusOntem[item.status] || 0) + 1;

  });

  hoje.forEach((item) => {

    if (!item.status) return;

    statusHoje[item.status] =
      (statusHoje[item.status] || 0) + 1;

  });

  const nomesStatus = [
    ...new Set([
      ...Object.keys(statusOntem),
      ...Object.keys(statusHoje),
    ]),
  ];

  const status = nomesStatus
    .map((nome) => ({

      nome,

      ontem: statusOntem[nome] || 0,

      hoje: statusHoje[nome] || 0,

      diferenca:
        (statusHoje[nome] || 0) -
        (statusOntem[nome] || 0),

    }))
    .filter(item => item.ontem > 0 || item.hoje > 0)
    .sort((a, b) => b.hoje - a.hoje);

  return {

    total: hoje.length,

    novos,

    alterados,

    reprovados,

    status,

  };

}