import enLocales from '../locales/en.json';
import urLocales from '../locales/ur.json';

export type Language = 'en' | 'ur';

export const translations: Record<Language, typeof enLocales> = {
  en: enLocales,
  ur: urLocales as unknown as typeof enLocales
};
