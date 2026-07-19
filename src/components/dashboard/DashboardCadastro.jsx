export default function DashboardCadastro({ resumo }) {

  if (!resumo) return null;

  return (

    <div
      id="dashboard-cadastro"
      className="w-[1450px] mx-auto bg-[#EEF2F7] rounded-[40px] overflow-hidden shadow-2xl"
    >

      {/* Cabeçalho */}

      <div className="bg-gradient-to-r from-[#062B63] via-[#0A4FA3] to-[#062B63] px-14 py-8">

        <div className="text-center">

          <h1 className="text-white text-[60px] font-black tracking-wide">

            CADASTROS MOTORISTAS

          </h1>

          <div className="mt-4 text-cyan-300 text-3xl font-bold">

            📅 {resumo.data}

          </div>

        </div>

      </div>

      {/* Total */}

      <div className="px-8 pt-8">

        <div className="bg-white rounded-[30px] shadow-xl p-10 text-center">

          <div className="text-slate-500 text-2xl font-bold">

            TOTAL DE CADASTROS

          </div>

          <div className="text-[100px] font-black text-[#062B63] leading-none mt-5">

            {resumo.total}

          </div>

        </div>

      </div>

      {/* Indicadores */}

      <div className="grid grid-cols-3 gap-8 px-8 py-8">

        <div className="bg-green-600 rounded-[25px] text-white text-center p-8">

          <div className="text-2xl font-bold">

            NOVOS

          </div>

          <div className="text-7xl font-black mt-4">

            {resumo.novos.length}

          </div>

        </div>

        <div className="bg-blue-600 rounded-[25px] text-white text-center p-8">

          <div className="text-2xl font-bold">

            ALTERARAM STATUS

          </div>

          <div className="text-7xl font-black mt-4">

            {resumo.alterados.length}

          </div>

        </div>

        <div className="bg-red-600 rounded-[25px] text-white text-center p-8">

          <div className="text-2xl font-bold">

           CADASTROS REPROVADOS

          </div>

          <div className="text-7xl font-black mt-4">

            {resumo.reprovados.length}

          </div>

        </div>

      </div>

      {/* Status */}

      <div className="px-8">

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          <h2 className="text-4xl font-black text-[#062B63] mb-8">

            STATUS

          </h2>

          <div className="grid grid-cols-4 gap-4 pb-4 border-b-2 border-slate-200 font-black text-[#062B63] text-xl">

            <div>Status</div>

            <div className="text-center">Ontem</div>

            <div className="text-center">Hoje</div>

            <div className="text-center">Dif.</div>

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
                className="grid grid-cols-4 gap-4 items-center py-4 border-b border-slate-200"
              >

                <div className="text-xl font-bold text-[#062B63]">

                  {status.nome}

                </div>

                <div className="text-center text-2xl font-black">

                  {status.ontem}

                </div>

                <div className="text-center text-2xl font-black">

                  {status.hoje}

                </div>

                <div className={`text-center text-2xl font-black ${cor}`}>

                  {status.diferenca > 0 ? "▲" : status.diferenca < 0 ? "▼" : "•"}{" "}
                  {Math.abs(status.diferenca)}

                </div>

              </div>

            );

          })}

        </div>

      </div>

      {/* Listas */}

      <div className="grid grid-cols-3 gap-8 px-8 py-8">

        {/* Novos */}

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-green-600 mb-6">

            NOVOS CADASTROS

          </h2>

          <div className="space-y-4">

            {resumo.novos.slice(0,8).map((item) => (

              <div
                key={item.cpf}
                className="border-b border-slate-200 pb-3"
              >

                <div className="font-black text-lg">

                  {item.motorista}

                </div>

                <div className="text-slate-500">

                  {item.cpf}

                </div>

              </div>

            ))}

            {resumo.novos.length > 8 && (

              <div className="text-center font-bold text-slate-500">

                +{resumo.novos.length - 8} cadastros...

              </div>

            )}

          </div>

        </div>
           {/* Alterados */}

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-blue-600 mb-6">

            ALTERARAM STATUS

          </h2>

          <div className="space-y-4">

            {resumo.alterados.slice(0,8).map((item) => (

              <div
                key={item.cpf}
                className="border-b border-slate-200 pb-4"
              >

                <div className="font-black text-lg">

                  {item.motorista}

                </div>

                <div className="text-slate-500 text-sm mt-1">

                  {item.cpf}

                </div>

                <div className="flex justify-between items-center mt-3">

                  <span className="bg-slate-200 rounded-lg px-3 py-1 font-semibold">

                    {item.statusAnterior}

                  </span>

                  <span className="text-2xl font-black text-[#062B63]">

                    →

                  </span>

                  <span className="bg-green-500 text-white rounded-lg px-3 py-1 font-semibold">

                    {item.statusAtual}

                  </span>

                </div>

              </div>

            ))}

            {resumo.alterados.length > 8 && (

              <div className="text-center font-bold text-slate-500">

                +{resumo.alterados.length - 8} alterações...

              </div>

            )}

          </div>

        </div>

        {/* Removidos */}

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          <h2 className="text-3xl font-black text-red-600 mb-6">

          CADASTROS REPROVADOS

          </h2>

          <div className="space-y-4">
{resumo.reprovados.slice(0,8).map((item) => (

  <div
    key={item.cpf}
    className="border-b border-slate-200 pb-4"
  >

    <div className="font-black text-lg">

      {item.motorista}

    </div>

    <div className="text-slate-500 text-sm">

      {item.cpf}

    </div>

    <div className="flex justify-between items-center mt-3">

      <span className="bg-slate-200 rounded-lg px-3 py-1 font-semibold">

        {item.statusAnterior}

      </span>

      <span className="text-2xl font-black">

        →

      </span>

      <span className="bg-red-600 text-white rounded-lg px-3 py-1 font-semibold">

        {item.statusAtual}

      </span>

    </div>

  </div>

))}

{resumo.reprovados.length > 8 && (

  <div className="text-center font-bold text-slate-500">

    +{resumo.reprovados.length - 8} reprovados...

  </div>

)}

          </div>

        </div>

      </div>
          </div>

  );

}