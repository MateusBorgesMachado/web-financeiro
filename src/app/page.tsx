import { redirect } from 'next/navigation';

export default function HomePage() {
  // Assim que o usuário entra no site (na rota raiz /), 
  // o Next.js empurra ele direto para o painel.
  redirect('/dashboard');
}