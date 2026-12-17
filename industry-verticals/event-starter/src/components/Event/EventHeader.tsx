'use client';
import { JSX, useState } from 'react';
import Link from 'next/link';
import { Field, ImageField, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { QueryField, SiteLookup } from 'src/types/event';
import EventImage from './EventImage';
import { RegisterButton, useEventSite } from './EventSettingsContext';

type HeaderProps = ComponentProps & {
  fields: {
    data?: {
      item?: {
        site?: SiteLookup<{
          settings?: {
            results?: { eventName?: QueryField<Field<string>>; logo?: QueryField<ImageField> }[];
          };
        }>;
      };
    };
  };
};

const EventHeader = ({ fields, params }: HeaderProps): JSX.Element => {
  const [open, setOpen] = useState(false);
  const { page } = useSitecore();
  const folders = fields?.data?.item?.site?.[0]?.children?.results ?? [];
  const settings = folders.flatMap((folder) => folder.settings?.results ?? [])[0];
  const pages = useEventSite().pages.filter((item) => item.showInHeader?.value === '1');
  const logo = settings?.logo?.jsonValue;

  return (
    <nav className={`event-header ${params?.styles || ''}`} aria-label="Main">
      <div className="container">
        <Link href="/" className="event-logo">
          {(logo?.value?.src || page.mode.isEditing) && (
            <EventImage field={logo} alt={settings?.eventName?.jsonValue?.value} kind="logo" />
          )}
          {!logo?.value?.src && <Text tag="span" field={settings?.eventName?.jsonValue} />}
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="event-menu"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <ul id="event-menu" className={open ? 'open' : ''}>
          {pages.map((item) => (
            <li key={item.url.path}>
              <Link href={item.url.path} prefetch={false} onClick={() => setOpen(false)}>
                {item.menuTitle?.value || item.displayName}
              </Link>
            </li>
          ))}
          <li>
            <RegisterButton />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export const Default = EventHeader;
