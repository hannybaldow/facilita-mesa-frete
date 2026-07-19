import { CalendarDays } from "lucide-react";

export default function HeaderRelatorio({ titulo, data }) {
  return (
    <header
      className="rounded-t-[34px] overflow-hidden"
      style={{
        background:
          "linear-gradient(90deg,#061F55 0%,#082B6E 55%,#0A2E73 100%)",
      }}
    >
      <div className="h-[190px] px-10 flex items-center">

        <div className="w-[150px] flex justify-center">

          <div className="w-[112px] h-[112px] rounded-xl bg-[#08245F] flex items-center justify-center">

            <img
              src="/truck.png"
              alt="Truck"
              className="w-[82px]"
            />

          </div>

        </div>

        <div className="flex-1">

          <h1 className="text-white text-[72px] italic font-black tracking-wide text-center leading-[0.95]">

            {titulo}

          </h1>

          <div className="flex items-center justify-center mt-6">

            <div className="w-[150px] h-[3px] bg-[#18C8FF]" />

            <div className="mx-10 flex items-center gap-3">

              <CalendarDays
                size={34}
                color="#18C8FF"
                strokeWidth={2.5}
              />

              <span className="text-[#18C8FF] text-[24px] font-bold tracking-wide">
                {data}
              </span>

            </div>

            <div className="w-[150px] h-[3px] bg-[#18C8FF]" />

          </div>

        </div>

        <div className="w-[150px]" />

      </div>
    </header>
  );
}