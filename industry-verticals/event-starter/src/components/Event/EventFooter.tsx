'use client';
import type { JSX } from 'react';
import Link from 'next/link';
import {
  Field,
  Link as SitecoreLink,
  LinkField,
  Text,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { QueryField, SiteLookup } from 'src/types/event';
import Phrase from './Phrase';
import { useEventSite } from './EventSettingsContext';

type FooterSettings = {
  eventName?: QueryField<Field<string>>;
  tagline?: QueryField<Field<string>>;
  contactEmail?: QueryField<Field<string>>;
  linkedIn?: QueryField<LinkField>;
  instagram?: QueryField<LinkField>;
  facebook?: QueryField<LinkField>;
  youTube?: QueryField<LinkField>;
};

type FooterProps = ComponentProps & {
  fields: {
    data?: {
      item?: {
        site?: SiteLookup<{
          settings?: { results?: FooterSettings[] };
        }>;
      };
    };
  };
};

const EventFooter = ({ fields, params }: FooterProps): JSX.Element => {
  const { page } = useSitecore();
  const folders = fields?.data?.item?.site?.[0]?.children?.results ?? [];
  const settings = folders.flatMap((folder) => folder.settings?.results ?? [])[0];
  const pages = useEventSite().pages.filter((item) => item.showInFooter?.value === '1');
  const social = [settings?.linkedIn, settings?.instagram, settings?.facebook, settings?.youTube]
    .map((field) => field?.jsonValue)
    .filter((field) => field && (field.value?.href || page.mode.isEditing));

  return (
    <div className={`event-footer ${params?.styles || ''}`}>
      <div className="container footer-columns">
        <div>
          <Text tag="p" className="footer-name" field={settings?.eventName?.jsonValue} />
          <Text tag="p" field={settings?.tagline?.jsonValue} />
        </div>
        <ul>
          {pages.map((item) => (
            <li key={item.url.path}>
              <Link href={item.url.path} prefetch={false}>
                {item.menuTitle?.value || item.displayName}
              </Link>
            </li>
          ))}
        </ul>
        <ul>
          {settings?.contactEmail?.jsonValue?.value && (
            <li>
              <a href={`mailto:${settings.contactEmail.jsonValue.value}`}>
                <Text field={settings.contactEmail.jsonValue} />
              </a>
            </li>
          )}
          {social.map((field, index) => (
            <li key={index}>
              <SitecoreLink field={field} />
            </li>
          ))}
        </ul>
      </div>
      <p className="container footer-legal">
        <Phrase>Copyright</Phrase> © {new Date().getFullYear()}{' '}
        {settings?.eventName?.jsonValue?.value}
      </p>
    </div>
  );
};

export const Default = EventFooter;
