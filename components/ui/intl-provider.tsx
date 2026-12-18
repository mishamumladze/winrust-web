"use client";

import { NextIntlClientProvider } from "next-intl";

type IntlProviderProps = {
  locale: string;
  messages: Record<string, unknown>;
  children: React.ReactNode;
};

/**
 * Client-side next-intl provider. The site currently ships one locale, so messages are
 * passed in explicitly from the root layout instead of going through next-intl's routing.
 */
export function IntlProvider({ locale, messages, children }: IntlProviderProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
      {children}
    </NextIntlClientProvider>
  );
}
