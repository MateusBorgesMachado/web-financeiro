// Simulando uma busca no banco de dados (Supabase)
async function fetchMetrics() {
  // Simulando um delay de rede de 1 segundo
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { entradas: 8200, gastos: 3450, saldo: 4750 };
}

export async function SummaryCards() {
  const metrics = await fetchMetrics(); // Busca de dados direto no componente!

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-medium text-gray-500">Gastos do Mês</h3>
        <p className="mt-2 text-3xl font-bold text-red-500">{formatCurrency(metrics.gastos)}</p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-medium text-gray-500">Entradas</h3>
        <p className="mt-2 text-3xl font-bold text-green-500">{formatCurrency(metrics.entradas)}</p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-medium text-gray-500">Saldo Livre</h3>
        <p className="mt-2 text-3xl font-bold text-emerald-600">{formatCurrency(metrics.saldo)}</p>
      </div>
    </div>
  );
}