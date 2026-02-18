import { ReactNode } from "react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Menu Lateral (Sidebar) */}
      <aside className="w-64 bg-brand-dark px-6 py-8 text-white shadow-xl">
        <div className="mb-10 flex items-center gap-2">
          {/* Você pode trocar por uma logo ou ícone depois */}
          <div className="h-8 w-8 rounded-lg bg-white/20"></div>
          <span className="text-xl font-bold tracking-tight">Financeiro</span>
        </div>

        <nav className="flex flex-col gap-2">
          <Link 
            href="/dashboard" 
            className="rounded-lg bg-white/10 px-4 py-3 font-medium text-white transition-colors hover:bg-white/20"
          >
            Visão Geral
          </Link>
          <Link 
            href="#" 
            className="rounded-lg px-4 py-3 font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            Relatórios
          </Link>
        </nav>
      </aside>

      {/* Área Principal (Onde as páginas vão renderizar) */}
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}