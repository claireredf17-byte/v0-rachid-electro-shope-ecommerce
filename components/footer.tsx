"use client"

import Link from "next/link"
import { Facebook, Instagram, Mail, Phone, MapPin, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

export function Footer() {
  const { t, language } = useLanguage()
  const isRTL = language === "ar"

  return (
    <footer className="border-t bg-muted/30" dir={isRTL ? "rtl" : "ltr"}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className={`flex items-center space-x-2 mb-4 ${isRTL ? "space-x-reverse" : ""}`}>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent" />
              <span className="text-lg font-bold">RachidElectroShop</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {language === "ar"
                ? "وجهتك للحصول على أحدث التقنيات والإلكترونيات بأفضل الأسعار."
                : language === "en"
                  ? "Your destination for the latest technology and electronics at the best prices."
                  : "Votre destination pour les dernières technologies et électroniques aux meilleurs prix."}
            </p>
            <div className="flex gap-3">
              <Link
                href="https://facebook.com"
                target="_blank"
                className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-[#1877F2] hover:text-white smooth-hover transform hover:scale-110"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] hover:text-white smooth-hover transform hover:scale-110"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="https://wa.me/212690703342"
                target="_blank"
                className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-[#25D366] hover:text-white smooth-hover transform hover:scale-110"
              >
                <MessageCircle className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary smooth-hover">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary smooth-hover">
                  {t("products")}
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-primary smooth-hover">
                  {t("categories")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary smooth-hover">
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary smooth-hover">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              {language === "ar" ? "الدعم" : language === "en" ? "Support" : "Support"}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary smooth-hover">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary smooth-hover">
                  {language === "ar" ? "التوصيل" : language === "en" ? "Delivery" : "Livraison"}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary smooth-hover">
                  {language === "ar" ? "الإرجاع" : language === "en" ? "Returns" : "Retours"}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary smooth-hover">
                  {t("warranty")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("contactUs")}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+212690703342" className="hover:text-primary smooth-hover">
                  0690703342
                </a>
              </li>
              <li className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <MessageCircle className="h-4 w-4 text-primary" />
                <a
                  href="https://wa.me/212690703342"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary smooth-hover"
                >
                  WhatsApp: 0690703342
                </a>
              </li>
              <li className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:claireredf17@gmail.com" className="hover:text-primary smooth-hover">
                  claireredf17@gmail.com
                </a>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <MapPin className="h-4 w-4 mt-0.5 text-primary" />
                <span>{language === "ar" ? "الدار البيضاء، المغرب" : "Casablanca, Maroc"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} RachidElectroShop. {t("allRightsReserved")}.
          </p>
        </div>
      </div>
    </footer>
  )
}
