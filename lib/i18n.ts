"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Language = "fr" | "en" | "ar"

export const translations = {
  fr: {
    // Header
    home: "Accueil",
    products: "Produits",
    categories: "Catégories",
    about: "À propos",
    contact: "Contact",
    search: "Rechercher",
    searchPlaceholder: "Rechercher un produit...",
    cart: "Panier",
    admin: "Admin",

    // Hero
    heroTitle: "La Technologie à Portée de Main",
    heroSubtitle: "Découvrez notre sélection de produits high-tech aux meilleurs prix",
    shopNow: "Acheter maintenant",
    viewCategories: "Voir les catégories",
    freeShipping: "Livraison Gratuite",
    freeShippingDesc: "À partir de 500 MAD",
    securePayment: "Paiement Sécurisé",
    securePaymentDesc: "Via WhatsApp",
    support: "Support 24/7",
    supportDesc: "Assistance continue",
    warranty: "Garantie",
    warrantyDesc: "Produits garantis",

    // Products
    featuredProducts: "Produits Vedettes",
    newArrivals: "Nouveautés",
    allProducts: "Tous les Produits",
    new: "Nouveau",
    featured: "Vedette",
    addToCart: "Ajouter au panier",
    buyNow: "Acheter",
    inStock: "En stock",
    outOfStock: "Rupture de stock",
    items: "articles",

    // Cart
    yourCart: "Votre Panier",
    emptyCart: "Votre panier est vide",
    subtotal: "Sous-total",
    shipping: "Livraison",
    freeShippingLabel: "Gratuite",
    total: "Total",
    checkout: "Passer la commande",
    continueShopping: "Continuer vos achats",
    removeItem: "Supprimer",

    // Order Form
    orderNow: "Commander maintenant",
    orderViaWhatsApp: "Commande via WhatsApp",
    yourInfo: "Vos Informations",
    fullName: "Nom complet",
    phone: "Téléphone",
    city: "Ville",
    address: "Adresse",
    quantity: "Quantité",
    orderSummary: "Récapitulatif",
    unitPrice: "Prix unitaire",
    totalPrice: "Prix total",
    sendOrder: "Envoyer la commande via WhatsApp",
    cancel: "Annuler",

    // Footer
    followUs: "Suivez-nous",
    quickLinks: "Liens rapides",
    contactUs: "Contactez-nous",
    allRightsReserved: "Tous droits réservés",

    // Admin
    dashboard: "Tableau de bord",
    manageProducts: "Gérer les produits",
    manageCategories: "Gérer les catégories",
    orders: "Commandes",
    settings: "Paramètres",
    addProduct: "Ajouter un produit",
    editProduct: "Modifier le produit",
    deleteProduct: "Supprimer le produit",
    addCategory: "Ajouter une catégorie",
    editCategory: "Modifier la catégorie",
    deleteCategory: "Supprimer la catégorie",
    save: "Enregistrer",
    delete: "Supprimer",
    confirmDelete: "Confirmer la suppression",
    deleteConfirmMessage: "Êtes-vous sûr de vouloir supprimer cet élément ?",

    // Misc
    price: "Prix",
    stock: "Stock",
    description: "Description",
    specifications: "Spécifications",
    relatedProducts: "Produits similaires",
    language: "Langue",
  },
  en: {
    // Header
    home: "Home",
    products: "Products",
    categories: "Categories",
    about: "About",
    contact: "Contact",
    search: "Search",
    searchPlaceholder: "Search for a product...",
    cart: "Cart",
    admin: "Admin",

    // Hero
    heroTitle: "Technology at Your Fingertips",
    heroSubtitle: "Discover our selection of high-tech products at the best prices",
    shopNow: "Shop Now",
    viewCategories: "View Categories",
    freeShipping: "Free Shipping",
    freeShippingDesc: "Orders over 500 MAD",
    securePayment: "Secure Payment",
    securePaymentDesc: "Via WhatsApp",
    support: "24/7 Support",
    supportDesc: "Always here to help",
    warranty: "Warranty",
    warrantyDesc: "Guaranteed products",

    // Products
    featuredProducts: "Featured Products",
    newArrivals: "New Arrivals",
    allProducts: "All Products",
    new: "New",
    featured: "Featured",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    items: "items",

    // Cart
    yourCart: "Your Cart",
    emptyCart: "Your cart is empty",
    subtotal: "Subtotal",
    shipping: "Shipping",
    freeShippingLabel: "Free",
    total: "Total",
    checkout: "Checkout",
    continueShopping: "Continue Shopping",
    removeItem: "Remove",

    // Order Form
    orderNow: "Order Now",
    orderViaWhatsApp: "Order via WhatsApp",
    yourInfo: "Your Information",
    fullName: "Full Name",
    phone: "Phone",
    city: "City",
    address: "Address",
    quantity: "Quantity",
    orderSummary: "Order Summary",
    unitPrice: "Unit Price",
    totalPrice: "Total Price",
    sendOrder: "Send Order via WhatsApp",
    cancel: "Cancel",

    // Footer
    followUs: "Follow Us",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    allRightsReserved: "All rights reserved",

    // Admin
    dashboard: "Dashboard",
    manageProducts: "Manage Products",
    manageCategories: "Manage Categories",
    orders: "Orders",
    settings: "Settings",
    addProduct: "Add Product",
    editProduct: "Edit Product",
    deleteProduct: "Delete Product",
    addCategory: "Add Category",
    editCategory: "Edit Category",
    deleteCategory: "Delete Category",
    save: "Save",
    delete: "Delete",
    confirmDelete: "Confirm Deletion",
    deleteConfirmMessage: "Are you sure you want to delete this item?",

    // Misc
    price: "Price",
    stock: "Stock",
    description: "Description",
    specifications: "Specifications",
    relatedProducts: "Related Products",
    language: "Language",
  },
  ar: {
    // Header
    home: "الرئيسية",
    products: "المنتجات",
    categories: "الفئات",
    about: "من نحن",
    contact: "اتصل بنا",
    search: "بحث",
    searchPlaceholder: "ابحث عن منتج...",
    cart: "السلة",
    admin: "لوحة التحكم",

    // Hero
    heroTitle: "التكنولوجيا في متناول يدك",
    heroSubtitle: "اكتشف مجموعتنا من المنتجات التقنية بأفضل الأسعار",
    shopNow: "تسوق الآن",
    viewCategories: "عرض الفئات",
    freeShipping: "شحن مجاني",
    freeShippingDesc: "للطلبات فوق 500 درهم",
    securePayment: "دفع آمن",
    securePaymentDesc: "عبر واتساب",
    support: "دعم 24/7",
    supportDesc: "مساعدة مستمرة",
    warranty: "ضمان",
    warrantyDesc: "منتجات مضمونة",

    // Products
    featuredProducts: "منتجات مميزة",
    newArrivals: "وصل حديثاً",
    allProducts: "جميع المنتجات",
    new: "جديد",
    featured: "مميز",
    addToCart: "أضف للسلة",
    buyNow: "اشتري الآن",
    inStock: "متوفر",
    outOfStock: "غير متوفر",
    items: "منتجات",

    // Cart
    yourCart: "سلة التسوق",
    emptyCart: "سلتك فارغة",
    subtotal: "المجموع الفرعي",
    shipping: "الشحن",
    freeShippingLabel: "مجاني",
    total: "المجموع",
    checkout: "إتمام الطلب",
    continueShopping: "متابعة التسوق",
    removeItem: "حذف",

    // Order Form
    orderNow: "اطلب الآن",
    orderViaWhatsApp: "طلب عبر واتساب",
    yourInfo: "معلوماتك",
    fullName: "الاسم الكامل",
    phone: "الهاتف",
    city: "المدينة",
    address: "العنوان",
    quantity: "الكمية",
    orderSummary: "ملخص الطلب",
    unitPrice: "سعر الوحدة",
    totalPrice: "السعر الإجمالي",
    sendOrder: "إرسال الطلب عبر واتساب",
    cancel: "إلغاء",

    // Footer
    followUs: "تابعنا",
    quickLinks: "روابط سريعة",
    contactUs: "اتصل بنا",
    allRightsReserved: "جميع الحقوق محفوظة",

    // Admin
    dashboard: "لوحة التحكم",
    manageProducts: "إدارة المنتجات",
    manageCategories: "إدارة الفئات",
    orders: "الطلبات",
    settings: "الإعدادات",
    addProduct: "إضافة منتج",
    editProduct: "تعديل المنتج",
    deleteProduct: "حذف المنتج",
    addCategory: "إضافة فئة",
    editCategory: "تعديل الفئة",
    deleteCategory: "حذف الفئة",
    save: "حفظ",
    delete: "حذف",
    confirmDelete: "تأكيد الحذف",
    deleteConfirmMessage: "هل أنت متأكد من حذف هذا العنصر؟",

    // Misc
    price: "السعر",
    stock: "المخزون",
    description: "الوصف",
    specifications: "المواصفات",
    relatedProducts: "منتجات مشابهة",
    language: "اللغة",
  },
}

interface LanguageStore {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: keyof typeof translations.fr) => string
}

export const useLanguage = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: "fr",
      setLanguage: (lang) => set({ language: lang }),
      t: (key) => {
        const lang = get().language
        return translations[lang][key] || translations.fr[key] || key
      },
    }),
    {
      name: "language-store",
    },
  ),
)

export const languageNames: Record<Language, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
}

export const languageFlags: Record<Language, string> = {
  fr: "🇫🇷",
  en: "🇬🇧",
  ar: "🇸🇦",
}
