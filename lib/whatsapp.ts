import type { CartItem } from "./types"
import { formatPrice } from "./format"

export function generateWhatsAppOrderMessage(
  items: CartItem[],
  customerInfo: {
    name: string
    phone: string
    email?: string
    address?: string
    notes?: string
  },
  pricing: {
    subtotal: number
    shipping: number
    total: number
  },
): string {
  let message = `🛒 *Nouvelle Commande - RachidElectroShop*\n\n`
  message += `👤 *Client:* ${customerInfo.name}\n`
  message += `📱 *Téléphone:* ${customerInfo.phone}\n`
  if (customerInfo.email) message += `📧 *Email:* ${customerInfo.email}\n`
  if (customerInfo.address) message += `📍 *Adresse:* ${customerInfo.address}\n`
  message += `\n*Produits:*\n`

  items.forEach((item, index) => {
    message += `\n${index + 1}. ${item.product.name}\n`
    message += `   Quantité: ${item.quantity}\n`
    message += `   Prix unitaire: ${formatPrice(item.product.price)}\n`
    message += `   Sous-total: ${formatPrice(item.product.price * item.quantity)}\n`
  })

  message += `\n*Résumé:*\n`
  message += `Sous-total: ${formatPrice(pricing.subtotal)}\n`
  message += `Livraison: ${pricing.shipping === 0 ? "Gratuite" : formatPrice(pricing.shipping)}\n`
  message += `*Total: ${formatPrice(pricing.total)}*\n`

  if (customerInfo.notes) {
    message += `\n📝 *Notes:* ${customerInfo.notes}\n`
  }

  return message
}

export function getWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = phoneNumber.replace(/\D/g, "")
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`
}
