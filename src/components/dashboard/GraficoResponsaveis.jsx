import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const cores = [
  "#2563EB",
  "#22C55E",
  "#FACC15",
  "#9333EA",
  "#EF4444",
];

export default function GraficoResponsaveis() {

  const dados = [
    { nome: "Mesa Frete", valor: 72 },
    { nome: "Flávio", valor: 20 },
    { nome: "Shopee", valor: 18 },
    { nome: "Villares", valor: 6 },
  ];

  return (

    <ResponsiveContainer
      width="100%"
      height={320}
    >

      <PieChart>

        <Pie
          data={dados}
          dataKey="valor"
          outerRadius={110}
          label
        >

          {dados.map((item, index) => (

            <Cell
              key={index}
              fill={cores[index]}
            />

          ))}

        </Pie>

        <Tooltip />

      </PieChart>

    </ResponsiveContainer>

  );

}