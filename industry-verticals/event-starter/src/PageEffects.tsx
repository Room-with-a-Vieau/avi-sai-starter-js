'use client';
import { useEffect } from 'react';
import { useSitecore } from '@sitecore-content-sdk/nextjs';

/** Keeps the document language in step with the page language. */
const PageEffects = (): null => {
  const { page } = useSitecore();
  const { language } = page.layout.sitecore.context;

  useEffect(() => {
    if (language) {
      document.documentElement.lang = language;
    }
  }, [language]);

  return null;
};

export default PageEffects;
