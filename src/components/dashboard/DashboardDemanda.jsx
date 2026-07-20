export default function DashboardDemanda({
  resumo,
  baixarPNG,
  novaPlanilha,
}) {

  if (!resumo) return null;

  const totalRotas = resumo.totalRotas || 0;

  return (

    <>

      {/* Botões */}

      <div className="flex justify-end gap-4 mb-6">

        <button
          onClick={baixarPNG}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition"
        >
          🖼 Baixar PNG
        </button>

        <button
          onClick={novaPlanilha}
          className="bg-[#062B63] hover:bg-[#083a86] text-white px-8 py-3 rounded-xl font-bold shadow-lg transition"
        >
          📂 Nova Planilha
        </button>

      </div>

      <div
        id="dashboard-demanda"
       className="w-[1200px] mx-auto bg-[#EEF2F7] rounded-[40px] overflow-hidden shadow-2xl"
      >

        {/* Cabeçalho */}

        <div className="bg-gradient-to-r from-[#062B63] via-[#0A4FA3] to-[#062B63] px-14 py-8">

          <div className="flex items-center">

            <div className="w-[150px] flex justify-center">

              <img
                src="/truck.png"
                className="w-24"
                alt="Truck"
              />

            </div>

            <div className="flex-1 text-center">

              <h1 className="text-white text-[66px] italic font-black">

                DEMANDA OPERACIONAL

              </h1>

              <div className="flex justify-center items-center gap-6 mt-5">

                <div className="w-32 h-1 bg-cyan-400 rounded-full" />

                <span className="text-cyan-300 text-[30px] font-bold">

                  {resumo.periodo}

                </span>

                <div className="w-32 h-1 bg-cyan-400 rounded-full" />

              </div>

              <div className="mt-8">

                <div className="text-[105px] leading-none font-black text-white">

                  {totalRotas}

                </div>

                <div className="text-white text-[34px] font-black tracking-wide mt-2">

                  TOTAL DE ROTAS EXPEDIDAS

                </div>

                <div className="text-cyan-300 text-lg font-bold mt-1">

                  (PERÍODO)

                </div>

              </div>

            </div>

            <div className="w-[150px]" />

          </div>

        </div>

        {/* Resumo Executivo */}

        <div className="px-8 py-8">

          <div className="bg-white rounded-[30px] shadow-xl p-8 min-h-[520px]">

            <h2 className="text-3xl font-black text-[#062B63] mb-8">

              📍 DESTINOS POR RESPONSÁVEL

            </h2>

            <div className="grid grid-cols-2 gap-8">
                {resumo.responsaveis.map((resp) => {

                const nome = resp.nome.toUpperCase();

                let cor = "#2563EB";

                if (nome.includes("FLAVIO"))
                  cor = "#FACC15";

                if (nome.includes("SHOPEE"))
                  cor = "#22C55E";

                if (nome.includes("VILL"))
                  cor = "#F97316";

                return (

                  <div
                    key={resp.nome}
                    className="bg-slate-50 rounded-[25px] border-2 shadow-md overflow-hidden"
                    style={{
                      borderColor: cor,
                    }}
                  >

                    <div
                      className="px-6 py-5 flex justify-between items-center"
                      style={{
                        background: cor,
                      }}
                    >

                      <div>

                        <h3 className="text-3xl font-black text-white">

                          {resp.nome}

                        </h3>

                        <p className="text-white/90 text-lg">

                        

                        </p>

                      </div>

                      <div className="text-5xl font-black text-white">

                        {resp.quantidade}

                      </div>

                    </div>

                    <div className="p-6 space-y-4">

                      {(resp.destinos || []).map((destino) => (

                        <div
                          key={destino.nome}
                          className="flex justify-between items-center border-b border-slate-200 pb-3"
                        >

                          <span className="text-xl font-semibold text-[#062B63]">

                            {destino.nome}

                          </span>

                          <span
                            className="text-2xl font-black"
                            style={{ color: cor }}
                          >

                            {destino.quantidade}

                          </span>

                        </div>

                      ))}

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

        </div>
          {/* Resumo */}

        <div className="px-8 pb-8">

          <div className="bg-white rounded-[30px] shadow-xl p-8 min-h-[520px]">

            <h2 className="text-3xl font-black text-[#062B63] mb-8">

              RESUMO GERAL

            </h2>

            <div className="grid grid-cols-4 gap-6">

              <div className="bg-slate-100 rounded-2xl p-6 text-center">

                <div className="text-slate-500 font-bold text-lg">
                  🚚 TOTAL DE ROTAS
                </div>

                <div className="text-6xl font-black text-[#062B63] mt-4">

                  {totalRotas}

                </div>

              </div>

              <div className="bg-slate-100 rounded-2xl p-6 text-center">

                <div className="text-slate-500 font-bold text-lg">
                  📍 DESTINOS
                </div>

                <div className="text-6xl font-black text-[#062B63] mt-4">

                  {resumo.destinos.length}

                </div>

              </div>

              <div className="bg-slate-100 rounded-2xl p-6 text-center">

                <div className="text-slate-500 font-bold text-lg">
                  👥 RESPONSÁVEIS
                </div>

                <div className="text-6xl font-black text-[#062B63] mt-4">

                  {resumo.responsaveis.length}

                </div>

              </div>

              <div className="bg-slate-100 rounded-2xl p-6 text-center">

                <div className="text-slate-500 font-bold text-lg">
                  📅 PERÍODO
                </div>

                <div className="text-2xl font-black text-[#062B63] mt-6 leading-8">

                  {resumo.periodo}

                </div>

              </div>

            </div>

          
        </div>
           </div>

    </div>

    </>

  );

}