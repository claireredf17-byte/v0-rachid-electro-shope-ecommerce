import { Mail, Phone, MapPin, Clock, MessageCircle, Facebook, Instagram } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-6">
          <h2 className="text-2xl font-bold mb-4">Informations de contact</h2>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Téléphone</h3>
                <a href="tel:+212690703342" className="text-muted-foreground hover:text-primary smooth-hover">
                  0690703342
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">WhatsApp</h3>
                <a
                  href="https://wa.me/212690703342"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-green-500 smooth-hover"
                >
                  0690703342
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a
                  href="mailto:claireredf17@gmail.com"
                  className="text-muted-foreground hover:text-primary smooth-hover break-all"
                >
                  claireredf17@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Adresse</h3>
                <p className="text-muted-foreground">Casablanca, Maroc</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Horaires d'ouverture</h3>
                <p className="text-sm text-muted-foreground">Lundi - Samedi: 9h00 - 20h00</p>
                <p className="text-sm text-muted-foreground">Dimanche: 10h00 - 18h00</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-4">Suivez-nous</h2>
          <div className="flex gap-3">
            <Link
              href="https://facebook.com"
              target="_blank"
              className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center hover:bg-[#1877F2] hover:text-white smooth-hover transform hover:scale-110"
            >
              <Facebook className="h-5 w-5" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] hover:text-white smooth-hover transform hover:scale-110"
            >
              <Instagram className="h-5 w-5" />
            </Link>
            <Link
              href="https://wa.me/212690703342"
              target="_blank"
              className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center hover:bg-[#25D366] hover:text-white smooth-hover transform hover:scale-110"
            >
              <MessageCircle className="h-5 w-5" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
