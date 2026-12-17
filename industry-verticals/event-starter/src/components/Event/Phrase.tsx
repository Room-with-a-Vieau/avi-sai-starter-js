'use client';
import type { JSX } from 'react';
import { useI18n } from 'src/hooks/useI18n';

/** A fixed text, replaced by the site dictionary phrase with the same key when there is one. */
const Phrase = ({ children }: { children: string }): JSX.Element => {
  const { t } = useI18n();
  return <>{t(children) || children}</>;
};

export default Phrase;
