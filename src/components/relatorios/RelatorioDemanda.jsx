import RelatorioBase from "./RelatorioBase";

export default function RelatorioDemanda({ resumo }) {
  if (!resumo) return null;

  return (
    <RelatorioBase
      titulo="FECHAMENTO DO DIA - LH"
      data={resumo.data}
      total={resumo.totalRotas}
      responsaveis={resumo.responsaveis}
    />
  );
}