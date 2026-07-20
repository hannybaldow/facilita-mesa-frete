import HeaderRelatorio from "./HeaderRelatorio";
import TotalRotas from "./TotalRotas";
import RankingResponsaveis from "./RankingResponsaveis";

export default function RelatorioBase({
  titulo,
  data,
  total,
  responsaveis,
}) {
  const cores = [
    "bg-[#0A4FA3]",
    "bg-[#FFC928]",
    "bg-[#1BA64B]",
    "bg-[#7C3AED]",
    "bg-[#EF4444]",
    "bg-[#0891B2]",
  ];

  return (
    <div
      id="relatorio"
      className="w-[1080px] bg-[#F5F8FC] rounded-[36px] overflow-hidden shadow-2xl mx-auto"
    >
      <HeaderRelatorio
        titulo={titulo}
        data={data}
      />

      <div className="px-10 py-8">

        <div className="grid grid-cols-[340px_1fr] gap-8">

          <TotalRotas total={total} />

          <RankingResponsaveis
            responsaveis={responsaveis}
          />

        </div>

        <h2 className="text-center text-[34px] font-black text-[#062B63] mt-12">

          DESTINOS POR RESPONSÁVEL

        </h2>

        <div className="w-44 h-1 bg-cyan-400 rounded-full mx-auto mt-3 mb-8" />

        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: `repeat(${responsaveis.length},1fr)`
          }}
        >

          {responsaveis.map((resp, index) => {

            const cor = cores[index % cores.length];

            return (

              <div
                key={resp.nome}
                className="bg-white rounded-[28px] shadow-lg overflow-hidden border border-slate-200"
              >

                <div
                  className={`${cor} text-white py-5`}
                >

                  <div className="text-center text-[30px] font-black">

                    {resp.nome}

                  </div>

                </div>

                <div className="text-center py-4">

                  <div className="text-[130px] leading-none font-black text-[#062B63]">

                    {resp.quantidade}

                  </div>

                  <div className="text-[24px] font-bold text-[#062B63] mt-2">

                    ROTAS

                  </div>

                </div>

                <div className="px-6 pb-8 space-y-3">
                     {Object.entries(resp.destinos).map(([destino, qtd]) => (

                    <div
                      key={destino}
                      className="flex justify-between items-center border-b border-slate-200 pb-3"
                    >

                      <span className="text-[20px] text-slate-700 font-medium">

                        📍 {destino}

                      </span>

                      <span className="text-[26px] font-black text-[#062B63]">

                        {qtd}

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

  );

}