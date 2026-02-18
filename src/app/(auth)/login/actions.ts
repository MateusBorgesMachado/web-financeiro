'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  // 1. Instanciamos o nosso cliente do Supabase no servidor
  const supabase = await createClient()

  // 2. Extraímos os dados que o usuário digitou no form
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // 3. Tentamos fazer o login
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  // 4. Se der erro (senha errada), redirecionamos de volta com um aviso na URL
  if (error) {
    return redirect('/login?error=true')
  }

  // 5. Se deu tudo certo, o cookie de sessão já foi salvo automaticamente
  redirect('/dashboard')
}