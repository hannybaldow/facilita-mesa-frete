export default function TotalRotas({ total }) {
  return (
    <div className="bg-white rounded-[34px] shadow-xl p-8 border border-slate-200">

      <h2 className="text-[#0A2F73] text-[26px] font-black uppercase tracking-wide">

        TOTAL EXPEDIDAS

      </h2>

      <div className="mt-5 flex justify-center">

        <div
          className="w-[305px] h-[395px] rounded-[34px] flex flex-col items-center justify-center"
          style={{
            background:
              "linear-gradient(180deg,#062B63 0%,#072A67 100%)",
          }}
        >

          <div
            className="text-white font-black leading-none"
            style={{
              fontSize: "170px",
              lineHeight: "150px",
            }}
          >
            {total}
          </div>

          <div
            className="text-white font-bold tracking-wide"
            style={{
              fontSize: "58px",
              marginTop: "-6px",
            }}
          >
            ROTAS
          </div>

        </div>

      </div>

    </div>
  );
}