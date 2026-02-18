import { Suspense } from "react";
import { SummaryCards } from "./_components/sumary-card";
import { DashboardChart } from "./_components/dashboard-chart";

// Skeleton Simples para mostrar enquanto os cards carregam
function CardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-32 rounded-2xl bg-gray-200 animate-pulse"></div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Visão Geral</h1>
        <p className="mt-1 text-gray-500">Confira o resumo das suas finanças neste mês.</p>
      </header>

      {/* A MÁGICA: O header acima renderiza instantaneamente. 
        Os cards abaixo mostram o Skeleton enquanto buscam dados no servidor.
      */}
      <Suspense fallback={<CardsSkeleton />}>
        <SummaryCards />
      </Suspense>

      {/* O Gráfico é injetado logo abaixo */}
      <DashboardChart />
      
    </div>
  );
}