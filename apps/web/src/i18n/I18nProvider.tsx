import { rebrandCopy } from "@pensum/brand/copy";
import { GTProvider } from "gt-react";
import { useSyncExternalStore, type ReactNode } from "react";

import { getFormattingLocale, getI18nSnapshot, persistGTLocale, subscribeI18n } from "./runtime";

const reloadToSetting = (state: { readonly locale: string }) => persistGTLocale(state.locale);

export function useFormattingLocale(): string | undefined {
  return useSyncExternalStore(subscribeI18n, getFormattingLocale);
}

export function I18nProvider({ children }: { readonly children: ReactNode }) {
  const { locale, translations } = useSyncExternalStore(subscribeI18n, getI18nSnapshot);
  const brandedTranslations = (() => {
    const branded: Record<string, Record<string, string>> = {};
    for (const [key, catalog] of Object.entries(
      translations as Record<string, Record<string, string>>,
    )) {
      branded[key] = Object.fromEntries(
        Object.entries(catalog).map(([hash, value]) => [
          hash,
          typeof value === "string" ? rebrandCopy(value) : value,
        ]),
      );
    }
    return branded as typeof translations;
  })();
  return (
    <GTProvider locale={locale} translations={brandedTranslations} _reload={reloadToSetting}>
      {children}
    </GTProvider>
  );
}
