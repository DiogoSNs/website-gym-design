import { address, brand, contact } from '../data/brand'

/** Link wa.me com mensagem pré-preenchida (padrão: agendar aula experimental). */
export function whatsappUrl(message: string = contact.whatsapp.message): string {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`
}

/** Endereço em uma linha, como aparece no Maps. */
export function addressLine(): string {
  return `${address.street}, ${address.number} – ${address.unit}, ${address.district}, ${address.city} – ${address.state}`
}

/** Busca no Google Maps pela marca + endereço (API de URLs, sem chave). */
export function mapsUrl(): string {
  const query = `${brand.name}, ${address.street}, ${address.number}, ${address.district}, ${address.city} - ${address.state}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function instagramUrl(): string {
  return contact.instagram.url
}
