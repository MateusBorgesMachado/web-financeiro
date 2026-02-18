import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "App Financeiro - Dashboard",
  description: "Controle financeiro inteligente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}