import { translations } from "./tanslations";

type Translations = typeof translations;
type Language = keyof Translations;
type TranslationKey = keyof Translations["en"];

export function tr(key: TranslationKey, language: Language): string {
  const dict = (translations[language] ?? translations.en) as any;
  return dict[key] ?? key;
}