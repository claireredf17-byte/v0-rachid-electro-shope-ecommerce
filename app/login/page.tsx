import type { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Connexion - RachidElectroShop",
  description: "Connectez-vous à votre compte RachidElectroShop",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Bienvenue</h1>
          <p className="text-muted-foreground">Connectez-vous pour accéder à votre compte</p>
        </div>

        <div className="bg-card border rounded-2xl shadow-lg p-8">
          <LoginForm />

          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Vous n'avez pas de compte?{" "}
              <Link href="/register" className="text-primary hover:underline font-semibold">
                Créer un compte
              </Link>
            </p>
            <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-primary">
              Mot de passe oublié?
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
