import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          response = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Verifica se a URL que o usuário está tentando acessar começa com "/dashboard"
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    
    // Se não tiver usuário (não logado), manda para o /login
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Se estiver logado, vamos no banco checar se ele é PREMIUM
    const { data: usuario } = await supabase
      .from('usuarios') 
      .select('is_premium')
      .eq('id', user.id)
      .single()

    // Se o is_premium for falso ou não existir, bloqueia e manda para a página de vendas!
    if (!usuario?.is_premium) {
      return NextResponse.redirect(new URL('/assine-premium', request.url))
    }
  }

  if (request.nextUrl.pathname.startsWith('/login') && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Se passou por todas as regras e tá tudo certo, entrega a página que ele pediu
  return response
}

// Ignora imagens, arquivos de fonte, CSS, etc. Economiza muito processamento.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}