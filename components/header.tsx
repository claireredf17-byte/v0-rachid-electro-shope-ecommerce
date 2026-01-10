"use client"

import Link from "next/link"
import { ShoppingCart, Menu, Search, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { useCartStore } from "@/lib/cart-store"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { CartSheet } from "@/components/cart-sheet"
import { SearchDialog } from "@/components/search-dialog"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/i18n"

export function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems())
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { t, language } = useLanguage()

  const isRTL = language === "ar"

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div
        className={`container mx-auto flex h-16 items-center justify-between px-4 ${isRTL ? "flex-row-reverse" : ""}`}
      >
        <div className={`flex items-center gap-6 ${isRTL ? "flex-row-reverse" : ""}`}>
          <Link href="/" className={`flex items-center space-x-2 ${isRTL ? "space-x-reverse" : ""}`}>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent" />
            <span className="text-xl font-bold">RachidElectroShop</span>
          </Link>

          <nav className={`hidden md:flex items-center gap-6 ${isRTL ? "flex-row-reverse" : ""}`}>
            <Link href="/" className="text-sm font-medium hover:text-primary smooth-hover">
              {t("home")}
            </Link>
            <Link href="/products" className="text-sm font-medium hover:text-primary smooth-hover">
              {t("products")}
            </Link>
            <Link href="/categories" className="text-sm font-medium hover:text-primary smooth-hover">
              {t("categories")}
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary smooth-hover">
              {t("about")}
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary smooth-hover">
              {t("contact")}
            </Link>
          </nav>
        </div>

        <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
          <Button variant="ghost" size="icon" className="hidden md:flex" onClick={() => setSearchOpen(true)}>
            <Search className="h-5 w-5" />
          </Button>

          <LanguageSwitcher />

          <ThemeToggle />

          <Link href="/admin">
            <Button variant="ghost" size="icon" title={t("admin")}>
              <Settings className="h-5 w-5" />
            </Button>
          </Link>

          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-xs text-white flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Button>
          </CartSheet>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={isRTL ? "left" : "right"}>
              <nav className={`flex flex-col gap-4 mt-8 ${isRTL ? "items-end" : ""}`}>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setSearchOpen(true)
                  }}
                  className={`text-lg font-medium hover:text-primary smooth-hover text-left flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  <Search className="h-5 w-5" />
                  {t("search")}
                </button>
                <Link
                  href="/"
                  className="text-lg font-medium hover:text-primary smooth-hover"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("home")}
                </Link>
                <Link
                  href="/products"
                  className="text-lg font-medium hover:text-primary smooth-hover"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("products")}
                </Link>
                <Link
                  href="/categories"
                  className="text-lg font-medium hover:text-primary smooth-hover"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("categories")}
                </Link>
                <Link
                  href="/about"
                  className="text-lg font-medium hover:text-primary smooth-hover"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("about")}
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-medium hover:text-primary smooth-hover"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("contact")}
                </Link>
                <Link
                  href="/admin"
                  className="text-lg font-medium hover:text-primary smooth-hover"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("admin")}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
