import type { Metadata } from "next"
import { RegisterForm } from "@/components/auth/register-form"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Créer un compte - RachidElectroShop",
  description: "Créez votre compte RachidElectroShop",
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Créer un compte</h1>
          <p className="text-muted-foreground">Rejoignez RachidElectroShop aujourd'hui</p>
        </div>

        <div className="bg-card border rounded-2xl shadow-lg p-8">
          <RegisterForm />

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Vous avez déjà un compte?{" "}
              <Link href="/login" className="text-primary hover:underline font-semibold">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
