import { Locale, RESTAURANT_LINKS } from './essence-content';

export interface ReservationFormInput {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guests: number;
  notes?: string;
}

export type ReservationValidationErrorCode =
  | 'missingDate'
  | 'sundayClosed'
  | 'missingTime'
  | 'invalidGuests';

export interface ReservationValidationResult {
  valid: boolean;
  errors: Partial<Record<'date' | 'time' | 'guests', ReservationValidationErrorCode>>;
}

export const DINING_TIME_SLOTS: string[] = [
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
];

/**
 * Checks whether a YYYY-MM-DD calendar date falls on a Sunday (0),
 * parsing strictly in UTC to avoid local timezone drift.
 */
export function isSundayDate(dateStr: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const utcDate = new Date(Date.UTC(year, month, day));
  if (
    utcDate.getUTCFullYear() !== year ||
    utcDate.getUTCMonth() !== month ||
    utcDate.getUTCDate() !== day
  ) {
    return false;
  }
  return utcDate.getUTCDay() === 0;
}

/**
 * Returns the next non-Sunday date formatted as YYYY-MM-DD from a reference Date.
 */
export function getDefaultReservationDate(now: Date = new Date()): string {
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  if (d.getUTCDay() === 0) {
    d.setUTCDate(d.getUTCDate() + 1);
  }
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function validateReservationForm(
  input: ReservationFormInput
): ReservationValidationResult {
  const errors: ReservationValidationResult['errors'] = {};

  if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date.trim())) {
    errors.date = 'missingDate';
  } else if (isSundayDate(input.date)) {
    errors.date = 'sundayClosed';
  }

  if (!input.time || input.time.trim().length === 0) {
    errors.time = 'missingTime';
  }

  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 85) {
    errors.guests = 'invalidGuests';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatReservationMessage(
  locale: Locale,
  input: ReservationFormInput
): string {
  const cleanNotes = input.notes?.trim();

  switch (locale) {
    case 'pt':
      return [
        `Olá Essence Restaurante! Gostaria de reservar mesa:`,
        `• Data: ${input.date}`,
        `• Hora: ${input.time}`,
        `• Pessoas: ${input.guests}`,
        cleanNotes ? `• Notas: ${cleanNotes}` : null,
      ]
        .filter(Boolean)
        .join('\n');

    case 'en':
      return [
        `Hello Essence Restaurante! I would like to book a table:`,
        `• Date: ${input.date}`,
        `• Time: ${input.time}`,
        `• Guests: ${input.guests}`,
        cleanNotes ? `• Notes: ${cleanNotes}` : null,
      ]
        .filter(Boolean)
        .join('\n');

    case 'es':
      return [
        `¡Hola Essence Restaurante! Me gustaría reservar una mesa:`,
        `• Fecha: ${input.date}`,
        `• Hora: ${input.time}`,
        `• Comensales: ${input.guests}`,
        cleanNotes ? `• Notas: ${cleanNotes}` : null,
      ]
        .filter(Boolean)
        .join('\n');

    case 'fr':
      return [
        `Bonjour Essence Restaurante ! Je souhaiterais réserver une table :`,
        `• Date : ${input.date}`,
        `• Heure : ${input.time}`,
        `• Convives : ${input.guests}`,
        cleanNotes ? `• Remarques : ${cleanNotes}` : null,
      ]
        .filter(Boolean)
        .join('\n');

    case 'de':
      return [
        `Hallo Essence Restaurante! Ich möchte gerne einen Tisch reservieren:`,
        `• Datum: ${input.date}`,
        `• Uhrzeit: ${input.time}`,
        `• Personen: ${input.guests}`,
        cleanNotes ? `• Hinweise: ${cleanNotes}` : null,
      ]
        .filter(Boolean)
        .join('\n');
  }
}

export function buildWhatsAppReservationUrl(
  locale: Locale,
  input: ReservationFormInput
): string {
  const text = formatReservationMessage(locale, input);
  return `${RESTAURANT_LINKS.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppEventUrl(locale: Locale): string {
  const messages: Record<Locale, string> = {
    pt: 'Olá Essence Restaurante! Gostaria de pedir uma proposta para um evento privado / jantar de empresa no Parque das Nações.',
    en: 'Hello Essence Restaurante! I would like to request a proposal for a private event / corporate dinner at Parque das Nações.',
    es: '¡Hola Essence Restaurante! Me gustaría solicitar una propuesta para un evento privado / cena de empresa en Parque das Nações.',
    fr: 'Bonjour Essence Restaurante ! Je souhaiterais demander une proposition pour un événement privé / dîner d’entreprise à Parque das Nações.',
    de: 'Hallo Essence Restaurante! Ich möchte gerne ein unverbindliches Angebot für ein privates Event / Firmenessen im Parque das Nações anfragen.',
  };

  return `${RESTAURANT_LINKS.whatsappBase}?text=${encodeURIComponent(messages[locale])}`;
}
