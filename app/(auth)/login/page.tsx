
import { login } from '@/services/authService'
import { Suspense } from 'react'
import Link from 'next/link'

type SearchParams = Promise<{ error?: string; notice?: string }>;

async function AuthFeedback({ searchParams }: { searchParams: SearchParams }) {
    const { error, notice } = await searchParams;
    if (error === "credentials") return <p role="alert">No se pudo iniciar sesión. Revisa tus credenciales.</p>;
    if (error === "confirmation") return <p role="alert">No se pudo confirmar la cuenta. Usa el enlace más reciente de tu correo.</p>;
    if (notice === "confirm") return <p role="status">Revisa tu correo para confirmar la cuenta.</p>;
    return null;
}

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
    return(
        <div>
            <h1>Login Page</h1>
            <Suspense fallback={null}><AuthFeedback searchParams={searchParams} /></Suspense>
            <form action={login}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="tu@email.com" required/>
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="tu contraseña" required/>
                </div>
                <button type="submit">Login</button>
                <p>Don&apos;t have an account? <Link href="/register">Register here</Link></p>
            </form>
        </div>
    )
}