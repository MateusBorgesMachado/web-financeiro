import { login } from './actions'

// No Next.js 15, searchParams é uma Promise, então a página precisa ser async
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  // Aguardamos os parâmetros da URL para saber se houve erro de login
  const resolvedParams = await searchParams
  const hasError = resolvedParams?.error === 'true'

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Bem-vindo</h1>
          <p className="mt-2 text-sm text-gray-600">
            Acesse seu painel financeiro
          </p>
        </div>

        {/* Aqui está a mágica do Server Action: action={login} */}
        <form action={login} className="flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              placeholder="••••••••"
            />
          </div>

          {/* Feedback visual de erro usando a cor "expense" que configuramos */}
          {hasError && (
            <div className="rounded-md bg-expense/10 p-3 text-center text-sm font-medium text-expense">
              E-mail ou senha incorretos. Tente novamente.
            </div>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white transition-all hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 active:scale-[0.98]"
          >
            Entrar
          </button>
        </form>

      </div>
    </div>
  )
}