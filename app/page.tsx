'use client'

import { useState } from 'react'
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google'

// Componente de página principal con implementación de login con Google OAuth
export default function Home() {
  const [user, setUser] = useState<any>(null)
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
          <h1 className="text-4xl font-bold text-center mb-8">
            Login con Google
          </h1>
          
          {!user ? (
            <div className="flex flex-col items-center gap-4">
              <p className="text-gray-600 text-center">
                Inicia sesión con tu cuenta de Google para continuar
              </p>
              {!clientId ? (
                <p className="text-red-600 text-center">
                  Por favor configura NEXT_PUBLIC_GOOGLE_CLIENT_ID en .env.local
                </p>
              ) : (
                <GoogleLogin
                  onSuccess={(credentialResponse) => {
                    setUser(credentialResponse)
                  }}
                  onError={() => {
                    console.log('Login Failed')
                  }}
                />
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <p className="text-green-600 text-center">
                ¡Has iniciado sesión exitosamente!
              </p>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <pre className="text-xs overflow-auto max-w-md">
                  {JSON.stringify(user, null, 2)}
                </pre>
              </div>
              <button
                onClick={() => setUser(null)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </main>
    </GoogleOAuthProvider>
  )
}
