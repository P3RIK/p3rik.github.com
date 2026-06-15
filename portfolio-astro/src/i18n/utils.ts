import { ui, defaultLang, languages, type Lang } from './ui';

/** Get the translation table for a language (falls back to default). */
export function useTranslations(lang: Lang) {
  return ui[lang] ?? ui[defaultLang];
}

/** Narrow an arbitrary string to a known Lang, defaulting safely. */
export function asLang(value: string | undefined): Lang {
  return value && value in languages ? (value as Lang) : defaultLang;
}

/** Build a locale-prefixed path. Default language has no prefix. */
export function localizedPath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '' : clean}`;
}

/** Non-default locales, used by getStaticPaths for the [lang] route. */
export const nonDefaultLangs = (Object.keys(languages) as Lang[]).filter(
  (l) => l !== defaultLang,
);
