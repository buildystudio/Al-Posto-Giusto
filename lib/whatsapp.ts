import { MENU_TABS, RESTAURANT_INFO } from './menu-data';
import type { BilingualText, Language, MenuCategory, MenuTabId } from './menu-data';

export const WHATSAPP_BASE_URL = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}`;

export const DEFAULT_RESERVATION_MESSAGES: Record<Language, string> = {
  en: 'Hello Al Posto Giusto team, I would like to reserve a table at Marina Parque das Nações. Could you confirm your availability?',
  pt: 'Olá equipa do Al Posto Giusto, gostaria de reservar uma mesa na Marina do Parque das Nações. Poderiam confirmar a disponibilidade?',
  it: 'Ciao team Al Posto Giusto, vorrei prenotare un tavolo alla Marina di Parque das Nações. Potete confermare la disponibilità?',
  fr: 'Bonjour l’équipe d’Al Posto Giusto, je souhaite réserver une table à la Marina do Parque das Nações. Pouvez-vous me confirmer vos disponibilités ?',
  es: 'Hola equipo de Al Posto Giusto, me gustaría reservar una mesa en la Marina de Parque das Nações. ¿Podrían confirmarme disponibilidad?',
  de: 'Hallo Al Posto Giusto Team, ich möchte gerne einen Tisch an der Marina Parque das Nações reservieren. Hätten Sie noch etwas frei?',
};

export const DEFAULT_RESERVATION_MESSAGE = DEFAULT_RESERVATION_MESSAGES.en;

export interface PrivateEventInquiry {
  name: string;
  occasion: string;
  guests: number;
  preferredDate: string;
}

export interface EventValidationResult {
  valid: boolean;
  errorField?: 'name' | 'guests';
}

export interface CrossTabMatch {
  tabId: MenuTabId;
  label: BilingualText;
  count: number;
}

export function buildReservationWhatsAppUrl(
  customMessage?: string,
  lang: Language = 'en'
): string {
  const message = customMessage?.trim() || DEFAULT_RESERVATION_MESSAGES[lang];
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildQuickTableWhatsAppUrl(
  params: { date?: string; time?: string; guests?: number },
  lang: Language = 'pt'
): string {
  const guestsText = params.guests ? `${params.guests}` : '2';
  const datePart = params.date?.trim()
    ? ` (${params.date.trim()}${params.time?.trim() ? ` · ${params.time.trim()}` : ''})`
    : '';
  const templates: Record<Language, string> = {
    pt: `Olá equipa do Al Posto Giusto, gostaria de reservar uma mesa para ${guestsText} pessoas${datePart} na Marina do Parque das Nações.`,
    en: `Hello Al Posto Giusto team, I would like to reserve a table for ${guestsText} guests${datePart} at Marina Parque das Nações.`,
    it: `Ciao team Al Posto Giusto, vorrei prenotare un tavolo per ${guestsText} persone${datePart} alla Marina di Parque das Nações.`,
    fr: `Bonjour l’équipe d’Al Posto Giusto, je souhaite réserver une table pour ${guestsText} personnes${datePart} à la Marina do Parque das Nações.`,
    es: `Hola equipo de Al Posto Giusto, me gustaría reservar una mesa para ${guestsText} personas${datePart} en la Marina de Parque das Nações.`,
    de: `Hallo Al Posto Giusto Team, ich möchte einen Tisch für ${guestsText} Personen${datePart} an der Marina Parque das Nações reservieren.`,
  };
  return buildReservationWhatsAppUrl(templates[lang], lang);
}

export function validatePrivateEventInquiry(
  inquiry: PrivateEventInquiry
): EventValidationResult {
  if (!inquiry.name.trim()) {
    return { valid: false, errorField: 'name' };
  }
  if (!Number.isFinite(inquiry.guests) || inquiry.guests < 8 || inquiry.guests > 60) {
    return { valid: false, errorField: 'guests' };
  }
  return { valid: true };
}

export function buildPrivateEventWhatsAppUrl(
  inquiry: PrivateEventInquiry,
  lang: Language = 'en'
): string {
  const trimmedDate = inquiry.preferredDate.trim();
  const guestName = inquiry.name.trim();
  const templates: Record<Language, string> = {
    pt: `Olá equipa do Al Posto Giusto, o meu nome é ${guestName}. Gostaria de reservar uma mesa de grupo (${inquiry.occasion}) para cerca de ${inquiry.guests} convidados${trimmedDate ? ` na data ${trimmedDate}` : ''} na Marina.`,
    en: `Hello Al Posto Giusto team, my name is ${guestName}. I would like to inquire about hosting a ${inquiry.occasion} for approximately ${inquiry.guests} guests${trimmedDate ? ` on ${trimmedDate}` : ''} at the Marina.`,
    it: `Ciao team Al Posto Giusto, mi chiamo ${guestName}. Vorrei richiedere disponibilità per un evento (${inquiry.occasion}) per circa ${inquiry.guests} ospiti${trimmedDate ? ` il ${trimmedDate}` : ''} alla Marina.`,
    fr: `Bonjour Al Posto Giusto, je m’appelle ${guestName}. Je souhaite organiser un événement (${inquiry.occasion}) pour environ ${inquiry.guests} convives${trimmedDate ? ` le ${trimmedDate}` : ''} à la Marina.`,
    es: `Hola Al Posto Giusto, me llamo ${guestName}. Me gustaría solicitar mesa para un evento (${inquiry.occasion}) para unas ${inquiry.guests} personas${trimmedDate ? ` el ${trimmedDate}` : ''} en la Marina.`,
    de: `Hallo Al Posto Giusto Team, mein Name ist ${guestName}. Ich interessiere mich für eine Gruppenreservierung (${inquiry.occasion}) für ca. ${inquiry.guests} Gäste${trimmedDate ? ` am ${trimmedDate}` : ''} an der Marina.`,
  };
  return buildReservationWhatsAppUrl(templates[lang], lang);
}

export function filterMenuCategories(
  tabId: MenuTabId,
  query: string,
  lang: Language
): MenuCategory[] {
  const tab = MENU_TABS.find((t) => t.id === tabId);
  if (!tab) return [];

  const normalized = query.trim().toLowerCase();
  if (!normalized) return tab.categories;

  return tab.categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const haystack = [
          item.name[lang] ?? '',
          item.name.en,
          item.name.pt,
          item.description?.[lang] ?? '',
          item.description?.en ?? '',
          item.description?.pt ?? '',
          item.meta?.[lang] ?? '',
          item.meta?.en ?? '',
          item.price,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalized);
      }),
    }))
    .filter((category) => category.items.length > 0);
}

export function countTabItems(categories: MenuCategory[]): number {
  return categories.reduce((sum, cat) => sum + cat.items.length, 0);
}

export function findMatchesInOtherTabs(
  activeTabId: MenuTabId,
  query: string,
  lang: Language
): CrossTabMatch[] {
  if (!query.trim()) return [];
  return MENU_TABS.filter((tab) => tab.id !== activeTabId)
    .map((tab) => ({
      tabId: tab.id,
      label: tab.label,
      count: countTabItems(filterMenuCategories(tab.id, query, lang)),
    }))
    .filter((match) => match.count > 0);
}
