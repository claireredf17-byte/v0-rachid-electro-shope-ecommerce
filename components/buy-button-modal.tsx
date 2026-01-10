"use client"

import type React from "react"
import { useState } from "react"
import { ShoppingBag, X, User, Phone, Mail, MapPin, MessageSquare, Minus, Plus, Send, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Product } from "@/lib/types"
import { formatPrice } from "@/lib/format"
import { generateWhatsAppOrderMessage } from "@/lib/whatsapp"
import { useLanguage } from "@/lib/i18n"

interface BuyButtonModalProps {
  product: Product
  compact?: boolean
}

export function BuyButtonModal({ product, compact = false }: BuyButtonModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { t, language } = useLanguage()
  const isRTL = language === "ar"
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    quantity: 1,
    notes: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName =
        language === "ar"
          ? "الاسم الكامل مطلوب"
          : language === "en"
            ? "Full name is required"
            : "Le nom complet est requis"
    }

    if (!formData.phone.trim()) {
      newErrors.phone =
        language === "ar"
          ? "رقم الهاتف مطلوب"
          : language === "en"
            ? "Phone number is required"
            : "Le numéro de téléphone est requis"
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone =
        language === "ar"
          ? "رقم الهاتف غير صالح"
          : language === "en"
            ? "Invalid phone number"
            : "Numéro de téléphone invalide"
    }

    if (!formData.address.trim()) {
      newErrors.address =
        language === "ar" ? "العنوان مطلوب" : language === "en" ? "Address is required" : "L'adresse est requise"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    const message = generateWhatsAppOrderMessage({
      productName: product.name,
      price: product.price,
      quantity: formData.quantity,
      clientName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      notes: formData.notes,
    })

    const whatsappUrl = `https://wa.me/212690703342?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    setIsOpen(false)
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      address: "",
      quantity: 1,
      notes: "",
    })
  }

  const totalPrice = product.price * formData.quantity
  const savings = product.original_price ? (product.original_price - product.price) * formData.quantity : 0

  const updateQuantity = (delta: number) => {
    setFormData({
      ...formData,
      quantity: Math.max(1, Math.min(product.stock, formData.quantity + delta)),
    })
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className={`${compact ? "w-full" : "w-full py-6 text-lg"} bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]`}
      >
        <ShoppingBag className={`h-5 w-5 ${isRTL ? "ml-2" : "mr-2"}`} />
        {t("buyNow")}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

          <div
            className="relative bg-background rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-300"
            dir={isRTL ? "rtl" : "ltr"}
          >
            {/* Header with product info */}
            <div className="relative bg-gradient-to-r from-primary to-primary/80 text-white p-6">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} text-white/80 hover:text-white hover:bg-white/20`}
              >
                <X className="h-5 w-5" />
              </Button>

              <div className={`flex gap-4 items-start ${isRTL ? "flex-row-reverse" : ""}`}>
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/10 shrink-0">
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold line-clamp-2">{product.name}</h2>
                  <div className={`flex items-baseline gap-2 mt-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
                    {product.original_price && (
                      <span className="text-sm line-through opacity-70">{formatPrice(product.original_price)}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="fullName"
                    className={`flex items-center gap-2 text-sm font-medium ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    <User className="h-4 w-4 text-primary" />
                    {t("fullName")} *
                  </Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={language === "ar" ? "محمد العلمي" : "Mohamed Alami"}
                    className={`h-12 ${errors.fullName ? "border-destructive ring-destructive/20 ring-2" : ""}`}
                  />
                  {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className={`flex items-center gap-2 text-sm font-medium ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    {t("phone")} *
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0690703342"
                    className={`h-12 ${errors.phone ? "border-destructive ring-destructive/20 ring-2" : ""}`}
                    dir="ltr"
                  />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className={`flex items-center gap-2 text-sm font-medium ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  <Mail className="h-4 w-4 text-primary" />
                  {language === "ar"
                    ? "البريد الإلكتروني (اختياري)"
                    : language === "en"
                      ? "Email (optional)"
                      : "Email (optionnel)"}
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  className="h-12"
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="address"
                  className={`flex items-center gap-2 text-sm font-medium ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  {t("address")} *
                </Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder={
                    language === "ar"
                      ? "الشارع، الحي، المدينة، الرمز البريدي"
                      : language === "en"
                        ? "Street, Neighborhood, City, Postal Code"
                        : "Rue, Quartier, Ville, Code postal"
                  }
                  rows={2}
                  className={errors.address ? "border-destructive ring-destructive/20 ring-2" : ""}
                />
                {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">{t("quantity")}</Label>
                <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="flex items-center border rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateQuantity(-1)}
                      className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                      disabled={formData.quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-14 text-center font-bold text-lg">{formData.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(1)}
                      className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                      disabled={formData.quantity >= product.stock}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.stock} {language === "ar" ? "متوفر" : language === "en" ? "available" : "disponibles"}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="notes"
                  className={`flex items-center gap-2 text-sm font-medium ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  <MessageSquare className="h-4 w-4 text-primary" />
                  {language === "ar"
                    ? "رسالة (اختياري)"
                    : language === "en"
                      ? "Message (optional)"
                      : "Message (optionnel)"}
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={
                    language === "ar"
                      ? "تعليمات خاصة، أسئلة..."
                      : language === "en"
                        ? "Special instructions, questions..."
                        : "Instructions spéciales, questions..."
                  }
                  rows={2}
                />
              </div>

              {/* Order Summary */}
              <div className="bg-muted/50 rounded-2xl p-5 space-y-3">
                <h3 className={`font-semibold flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  {t("orderSummary")}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className={`flex justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-muted-foreground">{t("unitPrice")}</span>
                    <span>{formatPrice(product.price)}</span>
                  </div>
                  <div className={`flex justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-muted-foreground">{t("quantity")}</span>
                    <span>x{formData.quantity}</span>
                  </div>
                  {savings > 0 && (
                    <div className={`flex justify-between text-green-600 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span>{language === "ar" ? "التوفير" : language === "en" ? "Savings" : "Économie"}</span>
                      <span>-{formatPrice(savings)}</span>
                    </div>
                  )}
                  <div
                    className={`flex justify-between text-lg font-bold pt-2 border-t ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    <span>{t("total")}</span>
                    <span className="text-primary">{formatPrice(totalPrice)}</span>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 shadow-lg hover:shadow-xl transition-all"
              >
                <Send className={`h-5 w-5 ${isRTL ? "ml-2" : "mr-2"}`} />
                {t("sendOrder")}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                {language === "ar"
                  ? "بالنقر على هذا الزر، سيتم توجيهك إلى واتساب لإتمام طلبك"
                  : language === "en"
                    ? "By clicking this button, you will be redirected to WhatsApp to finalize your order"
                    : "En cliquant sur ce bouton, vous serez redirigé vers WhatsApp pour finaliser votre commande"}
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
