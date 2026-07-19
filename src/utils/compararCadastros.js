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
  const reprovados = [];

  // Novos e Alterados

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

      if (
        item.status &&
        item.status.toUpperCase().includes("REPROV")
      ) {

        reprovados.push({

          cpf: item.cpf,
          motorista: item.motorista,
          statusAnterior: antigo.status,
          statusAtual: item.status,

        });

      }

    }

  });

  // Contagem dos Status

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

    // Remove status zerados
    .filter(item => item.ontem > 0 || item.hoje > 0)

    // Ordena pelo maior número de hoje
    .sort((a, b) => b.hoje - a.hoje);

  return {

    total: hoje.length,

    novos,

    alterados,

    reprovados,

    status,

  };

}
