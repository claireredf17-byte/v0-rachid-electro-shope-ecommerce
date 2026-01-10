"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Truck, Sparkles, Star } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

export function HeroSection() {
  const { t, language } = useLanguage()
  const isRTL = language === "ar"

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-16 md:py-24" dir={isRTL ? "rtl" : "ltr"}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            {language === "ar"
              ? "جديد 2024 - شحن مجاني من 500 درهم"
              : language === "en"
                ? "New 2024 - Free shipping from 500 MAD"
                : "Nouveautés 2024 - Livraison gratuite dès 500 MAD"}
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            {language === "ar" ? (
              <>
                أفضل الأسعار على{" "}
                <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  الإلكترونيات
                </span>
                <br />
                في المغرب
              </>
            ) : language === "en" ? (
              <>
                Best Prices on{" "}
                <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Electronics
                </span>
                <br />
                in Morocco
              </>
            ) : (
              <>
                Les Meilleurs Prix sur l{"'"}
                <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Électronique
                </span>
                <br />
                au Maroc
              </>
            )}
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
            {language === "ar"
              ? "اكتشف مجموعتنا الواسعة من الهواتف الذكية والحواسيب والإكسسوارات التقنية مع توصيل سريع في جميع أنحاء المغرب. اطلب عبر واتساب بنقرة واحدة!"
              : language === "en"
                ? "Discover our wide selection of smartphones, computers and high-tech accessories with fast delivery throughout Morocco. Order via WhatsApp in one click!"
                : "Découvrez notre large sélection de smartphones, ordinateurs et accessoires high-tech avec livraison rapide partout au Maroc. Commander via WhatsApp en un clic!"}
          </p>

          <div className={`flex flex-wrap justify-center gap-4 mb-12 ${isRTL ? "flex-row-reverse" : ""}`}>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-14 px-8 text-lg">
              <Link href="/products" className={`flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                {t("shopNow")}
                <ArrowRight className={`h-5 w-5 ${isRTL ? "mr-2 rotate-180" : "ml-2"}`} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg bg-transparent">
              <Link href="/categories">{t("viewCategories")}</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t">
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium">{t("warranty")}</p>
              <p className="text-xs text-muted-foreground">{t("warrantyDesc")}</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium">{t("freeShipping")}</p>
              <p className="text-xs text-muted-foreground">{t("freeShippingDesc")}</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium">{t("securePayment")}</p>
              <p className="text-xs text-muted-foreground">{t("securePaymentDesc")}</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium">{t("support")}</p>
              <p className="text-xs text-muted-foreground">{t("supportDesc")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
    </section>
  )
}
