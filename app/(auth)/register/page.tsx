
import { register } from '@/services/authService'
import { Suspense } from 'react'

type SearchParams = Promise<{ error?: string; notice?: string }>;

async function AuthFeedback({ searchParams }: { searchParams: SearchParams }) {
    const { error } = await searchParams;
    if (error === "password") return <p role="alert">Las contraseñas no coinciden.</p>;
    if (error === "fields") return <p role="alert">Completa todos los campos.</p>;
    if (error === "weak-password") return <p role="alert">La contraseña no cumple los requisitos. Prueba con una más larga y menos común.</p>;
    if (error === "invalid-email") return <p role="alert">Introduce una dirección de correo válida.</p>;
    if (error === "rate-limit") return <p role="alert">Se han hecho demasiados intentos. Espera un momento antes de volver a intentarlo.</p>;
    if (error === "signup") return <p role="alert">No se pudo crear la cuenta. Revisa los datos e inténtalo de nuevo.</p>;
    return null;
}

export default function RegisterPage({ searchParams }: { searchParams: SearchParams }) {
    return(
        <div>
            <h1>Register Page</h1>
            <Suspense fallback={null}><AuthFeedback searchParams={searchParams} /></Suspense>
            <form action={register}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="tu nombre" required/>
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="tu@email.com" required/>
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="tu contraseña" required/>
                </div>
                <div>
                    <label htmlFor="repeat-password">Repeat the password</label>
                    <input type="password" id="repeat-password" name="repeat-password" placeholder="repite tu contraseña" required/>
                </div>
                    <button type="submit">Register</button>
            </form>
        </div>
    )
}