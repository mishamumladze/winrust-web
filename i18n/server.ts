import { createTranslator } from "next-intl";
import messages from "@/messages/en.json";

export const locale = "en";
export { messages };

type TranslationValues = Record<string, string | number>;

export type ServerTranslator = {
  (key: string, values?: TranslationValues): string;
  raw(key: string): unknown;
  has(key: string): boolean;
};

/**
 * Server-side translator. With one locale there is no routing or request config to resolve:
 * copy comes straight from messages/en.json, formatted by next-intl's ICU engine.
 */
export function getTranslations(namespace?: string): ServerTranslator {
  const translator = createTranslator({ locale, messages });
  const fullKey = (key: string) => (namespace ? `${namespace}.${key}` : key) as never;

  const translate = ((key: string, values?: TranslationValues) =>
    translator(fullKey(key), values as never)) as ServerTranslator;

  translate.raw = (key: string) => translator.raw(fullKey(key));
  translate.has = (key: string) => translator.has(fullKey(key));

  return translate;
}
