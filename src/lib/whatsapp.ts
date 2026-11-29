import { site } from '../config/site';

/** Link do WhatsApp com mensagem pré-preenchida (codificada). Retorna '#contato' se o número não existir. */
export function whatsappUrl(message: string = site.whatsappMessages.general): string {
  const n = site.contact.whatsapp.replace(/\D/g, '');
  if (n.length < 12) return '#contato';
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

/** (31) 97247-6235 */
export function formatPhone(raw: string): string {
  let n = raw.replace(/\D/g, '');
  if (n.length > 11 && n.startsWith('55')) n = n.slice(2);
  const m = n.match(/^(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : raw;
}
