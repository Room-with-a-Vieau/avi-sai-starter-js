'use client';
import type { JSX } from 'react';
import { LayoutServiceContext, Placeholder } from '@sitecore-content-sdk/nextjs';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { routing } from 'src/i18n/routing';
import { HeaderProps } from './Header';

export type HeaderContentProps = HeaderProps & {
  canChangeLanguage?: boolean;
  sitecoreContext: LayoutServiceContext;
};

const HeaderContent = (props: HeaderContentProps): JSX.Element => {
  const [languageLabels, setLanguageLabels] = useState([]);

  const sxaStyles = `${props.params?.styles || ''}`;

  const languageNames = new Intl.DisplayNames(['en'], {
    type: 'language',
  });

  const languageList = routing.locales;

  useEffect(() => {
    const labels = languageList.map((language) => languageNames.of(language));

    setLanguageLabels(labels);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeLanguage = (lang: string) => {
    if (props.canChangeLanguage) {
      const { pathname, search } = window.location;
      const localePattern = new RegExp(`^/(${routing.locales.join('|')})(?=/|$)`, 'i');
      const path = pathname.replace(localePattern, '') || '/';
      const prefix = lang === routing.defaultLocale ? '' : `/${lang}`;
      window.location.assign(`${prefix}${path === '/' && prefix ? '' : path}${search}`);
    }
  };

  const languageSelector = languageList.length > 1 && languageLabels.length > 0 && (
    <select
      onChange={(e) => changeLanguage(e.currentTarget.value)}
      className="languagePicker"
      value={props.sitecoreContext.language}
    >
      {languageList.map((language, index) => (
        <option
          key={index}
          value={language}
          label={languageLabels[index]}
          className="languageItem"
        >
          {languageNames.of(language)}
        </option>
      ))}
    </select>
  );

  const links = props.fields?.data?.item?.children?.results?.map((item, index) => (
    <Link key={index} href={item.field?.jsonValue?.value?.href ?? '#'} prefetch={false}>
      {item.displayName}
    </Link>
  ));

  return (
    <>
      <div className={`header-eyebrow ${sxaStyles}`}>
        <div className="content">
          {languageSelector}
          {links}
        </div>
      </div>
      <Placeholder name="jss-header-content" rendering={props.rendering} />
    </>
  );
};

export default HeaderContent;
