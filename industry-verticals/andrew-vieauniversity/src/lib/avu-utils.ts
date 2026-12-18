// Plain helpers for the AndrewVieauniversity client variants: safe in server and client components.
import { Field, ImageField, LinkField, RichTextField } from '@sitecore-content-sdk/nextjs';

export type IntroFields = {
  IntroEyebrow?: Field<string>;
  IntroHeading?: Field<string>;
  IntroText?: RichTextField;
  IntroLink?: LinkField;
};

/** True when a text/rich-text field has a value. */
export const hasText = (f?: { value?: unknown }): boolean =>
  typeof f?.value === 'string' ? f.value.trim().length > 0 : !!f?.value;
/** True when a link field points somewhere. */
export const hasLink = (f?: LinkField): boolean => !!f?.value?.href;
/** True when an image field has a picture. */
export const hasImage = (f?: ImageField): boolean => !!f?.value?.src;

/** Wrapper class list for a client variant: `component <base> avu avu-<look> <params.styles>`. */
export const avuClass = (base: string, look: string, styles?: string): string =>
  `component ${base} avu avu-${look} variant-andrew-vieauniversity ${styles || ''}`.trim();

