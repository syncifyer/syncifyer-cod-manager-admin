/**
 * Wrapper over wp.i18n (provided by WordPress). The text domain is typed as a literal so
 * every call passes 'syncifyer-cod-manager', which `wp i18n make-pot` needs.
 * Standalone dev (no WordPress): English source strings are returned.
 */
type TextDomain = "syncifyer-cod-manager";

const wpI18n = (): WpI18n | undefined => window.wp?.i18n;

/** Dev-only fallback for sprintf: %s, %d, %1$s and %%. */
const fallbackSprintf = (format: string, ...args: Array<string | number>): string => {
  let index = 0;
  return format.replace(
    /%(?:(\d+)\$)?([sd%])/g,
    (match, position: string | undefined, type: string) => {
      if (type === "%") return "%";
      const value = position ? args[Number(position) - 1] : args[index++];
      if (value === undefined) return match;
      return type === "d" ? String(Math.trunc(Number(value))) : String(value);
    },
  );
};

export const __ = (text: string, domain: TextDomain): string =>
  wpI18n()?.__(text, domain) ?? text;

export const _x = (text: string, context: string, domain: TextDomain): string =>
  wpI18n()?._x(text, context, domain) ?? text;

export const _n = (single: string, plural: string, count: number, domain: TextDomain): string =>
  wpI18n()?._n(single, plural, count, domain) ?? (count === 1 ? single : plural);

export const sprintf = (format: string, ...args: Array<string | number>): string =>
  wpI18n()?.sprintf(format, ...args) ?? fallbackSprintf(format, ...args);

export const isRTL = (): boolean =>
  wpI18n()?.isRTL() ?? document.documentElement.dir === "rtl";
