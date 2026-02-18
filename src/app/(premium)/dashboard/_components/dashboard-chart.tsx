"use client";

import { BarChart, Card, Title } from "@tremor/react";

// Dados simulados agrupados por mês
const chartData = [
  { mes: "Jan", Entradas: 8200, Saídas: 3450 },
  { mes: "Fev", Entradas: 7500, Saídas: 3100 },
  { mes: "Mar", Entradas: 8900, Saídas: 4200 },
  { mes: "Abr", Entradas: 8100, Saídas: 3800 },
  { mes: "Mai", Entradas: 9200, Saídas: 4500 },
  { mes: "Jun", Entradas: 8500, Saídas: 3900 },
];

export function DashboardChart() {
  return (
    <Card className="mt-8 rounded-2xl border border-gray-100 shadow-sm">
      <Title className="text-lg font-semibold text-gray-900">Balanço Mensal</Title>
      <BarChart
        className="mt-4 h-72"
        data={chartData}
        index="mes" // O eixo X usa a propriedade 'mes'
        categories={["Entradas", "Saídas"]}
        colors={["green", "red"]} // Verde para entradas, vermelho para saídas
        yAxisWidth={80} // Dá um espaço extra para o texto do dinheiro não cortar
        valueFormatter={(number) =>
          Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(number)
        }
      />
    </Card>
  );
}