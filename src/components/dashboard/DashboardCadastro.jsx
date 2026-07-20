export default function DashboardCadastro({ resumo }) {

  if (!resumo) return null;

  const corStatus = (status) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-600 text-white";
      case "Pendente":
        return "bg-yellow-400 text-black";
      case "Processando":
        return "bg-blue-600 text-white";
      case "Inativo":
        return "bg-gray-700 text-white";
      case "Reprovado":
        return "bg-red-600 text-white";
      default:
        return "bg-slate-300 text-black";
    }
  };

  return (

    <div
      id="dashboard-cadastro"
      className="w-[1700px] mx-auto bg-white rounded-[40px] overflow-hidden shadow-2xl"
    >

      <div className="bg-gradient-to-r from-[#062B63] via-[#0A4FA3] to-[#062B63] px-14 py-5">

        <div className="flex items-center justify-center gap-8">

          <div className="text-6xl">
            👤
          </div>

          <div className="text-center">

            <h1 className="text-white text-[40px] font-black italic">
              RELATÓRIO CADASTRO DE MOTORISTAS
            </h1>

            <div className="flex items-center justify-center gap-4 mt-4 text-cyan-300 text-xl font-black">
              📅 {resumo.data}
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-[1.2fr_0.8fr] gap-6 p-6">

        <div className="bg-white rounded-[35px] shadow-xl p-8">

          <h2 className="text-[#062B63] text-3xl font-black uppercase">
            Total de Cadastros
          </h2>

          <div className="mt-6 bg-[#062B63] rounded-[30px] text-white flex flex-col items-center justify-center py-4">

            <div className="text-[90px] font-black leading-none">
              {resumo.total}
            </div>

            <div className="text-3xl font-black">
              CADASTROS
            </div>

          </div>

        </div>

        <div className="bg-white rounded-[35px] shadow-xl p-8 flex flex-col justify-center gap-8">

          <div className="flex items-center justify-between border-b pb-6">

            <div className="text-3xl font-black text-green-600">
              NOVOS
            </div>

            <div className="bg-green-600 text-white text-3xl font-black rounded-2xl w-24 h-24 flex items-center justify-center">
              {resumo.novos.length}
            </div>

          </div>

          <div className="flex items-center justify-between border-b pb-6">

            <div className="text-3xl font-black text-blue-600">
              ALTERADOS
            </div>

            <div className="bg-blue-600 text-white text-3xl font-black rounded-2xl w-24 h-24 flex items-center justify-center">
              {resumo.alterados.length}
            </div>

          </div>

          <div className="flex items-center justify-between">

            <div className="text-3xl font-black text-red-600">
              REPROVADOS
            </div>

            <div className="bg-red-600 text-white text-3xl font-black rounded-2xl w-24 h-24 flex items-center justify-center">
              {resumo.reprovados.length}
            </div>

          </div>

        </div>

      </div>

      <div className="px-8">

        <div className="bg-white rounded-[35px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-[#062B63] mb-8">
            STATUS DOS CADASTROS
          </h2>

          <div className="grid grid-cols-4 bg-[#062B63] text-white rounded-2xl py-2 px-6 font-black text-xl">

            <div>Status</div>
            <div className="text-center">Ontem</div>
            <div className="text-center">Hoje</div>
            <div className="text-center">Diferença</div>

          </div>

          {resumo.status.map((status) => {

            const cor =
              status.diferenca > 0
                ? "text-green-600"
                : status.diferenca < 0
                ? "text-red-600"
                : "text-slate-500";

            return (

              <div
                key={status.nome}
                className="grid grid-cols-4 items-center border-b border-slate-200 px-6 py-2"
              >

                <div className="text-xl font-black text-[#062B63]">
                  {status.nome}
                </div>

                <div className="text-center text-xl font-black">
                  {status.ontem}
                </div>

                <div className="text-center text-xl font-black">
                  {status.hoje}
                </div>

                <div className={`text-center text-xl font-black ${cor}`}>
                  {status.diferenca > 0 ? "▲" : status.diferenca < 0 ? "▼" : "•"} {Math.abs(status.diferenca)}
                </div>

              </div>

            );

          })}

        </div>

      </div>

      <div className="grid grid-cols-[1fr_1.4fr_1fr] gap-6 p-6">

  {/* NOVOS CADASTROS */}

  <div className="bg-white rounded-[35px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-green-600 mb-8">

            NOVOS CADASTROS

          </h2>

          <div className="3">

            {resumo.novos.slice(0, 8).map((item) => (

              <div
                key={item.cpf}
                className="bg-green-50 border-l-[8px] border-green-600 rounded-2xl p-3"
              >

                <div className="text-xl font-black text-[#062B63]">

                  {item.motorista}

                </div>

                <div className="text-slate-500 mt-2">

                  CPF: {item.cpf}

                </div>

              </div>

            ))}

            {resumo.novos.length === 0 && (

              <div className="flex items-center justify-center h-[420px] text-3xl font-black text-slate-400">

                Nenhum novo cadastro

              </div>

            )}

            {resumo.novos.length > 8 && (

              <div className="text-center mt-6 border-2 border-green-600 rounded-2xl py-2 text-green-600 font-black text-xl">

                +{resumo.novos.length - 8} novos cadastros

              </div>

            )}

          </div>

        </div>
          {/* ALTERARAM STATUS */}

        <div className="bg-white rounded-[35px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-blue-600 mb-8">

            ALTERARAM STATUS

          </h2>

          <div className="space-y-3">

            {resumo.alterados.slice(0, 8).map((item) => (

              <div
                key={item.cpf}
                className="bg-blue-50 border-l-[8px] border-blue-600 rounded-2xl p-3"
              >

                <div className="text-xl font-black text-[#062B63]">

                  {item.motorista}

                </div>

                <div className="text-slate-500 mt-2">

                  CPF: {item.cpf}

                </div>

                <div className="flex justify-between items-center mt-5">

                  <span
                    className={`rounded-xl px-4 py-2 font-bold ${corStatus(
                      item.statusAnterior
                    )}`}
                  >

                    {item.statusAnterior}

                  </span>

                  <span className="text-3xl font-black text-[#062B63]">

                    →

                  </span>

                  <span
                    className={`rounded-xl px-4 py-2 font-bold ${corStatus(
                      item.statusAtual
                    )}`}
                  >

                    {item.statusAtual}

                  </span>

                </div>

              </div>

            ))}

            {resumo.alterados.length === 0 && (

              <div className="flex items-center justify-center h-[420px] text-3xl font-black text-slate-400">

                Nenhuma alteração

              </div>

            )}

            {resumo.alterados.length > 8 && (

              <div className="text-center mt-6 border-2 border-blue-600 rounded-2xl py-2 text-blue-600 font-black text-xl">

                +{resumo.alterados.length - 8} alterações

              </div>

            )}

          </div>

        </div>
         {/* REPROVADOS */}

        <div className="bg-white rounded-[35px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-red-600 mb-8">

            CADASTROS REPROVADOS

          </h2>

          <div className="space-y-3">

            {resumo.reprovados.slice(0, 8).map((item) => (

              <div
                key={item.cpf}
                className="bg-red-50 border-l-[8px] border-red-600 rounded-2xl p-3"
              >

                <div className="text-xl font-black text-[#062B63]">

                  {item.motorista}

                </div>

                <div className="text-slate-500 mt-2">

                  CPF: {item.cpf}

                </div>

                <div className="flex justify-between items-center mt-5">

                  <span
                    className={`rounded-xl px-4 py-2 font-bold ${corStatus(
                      item.statusAnterior
                    )}`}
                  >

                    {item.statusAnterior}

                  </span>

                  <span className="text-3xl font-black text-[#062B63]">

                    →

                  </span>

                  <span
                    className={`rounded-xl px-4 py-2 font-bold ${corStatus(
                      item.statusAtual
                    )}`}
                  >

                    {item.statusAtual}

                  </span>

                </div>

              </div>

            ))}

            {resumo.reprovados.length === 0 && (

              <div className="flex items-center justify-center h-[420px] text-3xl font-black text-slate-400">

                Nenhum cadastro reprovado

              </div>

            )}

            {resumo.reprovados.length > 8 && (

              <div className="text-center mt-6 border-2 border-red-600 rounded-2xl py-2 text-red-600 font-black text-xl">

                +{resumo.reprovados.length - 8} reprovados

              </div>

            )}

          </div>

        </div>

      </div>

    </div>

  );

}