import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { fr, type Dictionary } from './fr';
import { ar } from './ar';

export type Language = 'fr' | 'ar';
export type Direction = 'ltr' | 'rtl';

const translations: Record<Language, Dictionary> = { fr, ar };

interface I18nContextValue {
  language: Language;
  direction: Direction;
  t: Dictionary;
  setLanguage: (language: Language) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  useEffect(() => {
    const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language]);

  const setLanguageSafe = useCallback((next: Language) => {
    setLanguage(next);
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      direction: language === 'ar' ? 'rtl' : 'ltr',
      t: translations[language],
      setLanguage: setLanguageSafe,
    }),
    [language, setLanguageSafe],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used inside an I18nProvider');
  }
  return context;
}

export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}
