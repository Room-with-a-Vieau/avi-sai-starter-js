'use client';
import type { JSX } from 'react';
import { Image, ImageField, useSitecore } from '@sitecore-content-sdk/nextjs';

type EventImageProps = {
  field?: ImageField;
  alt?: string;
  kind?: 'photo' | 'person' | 'logo';
  className?: string;
};

const SHAPES = {
  photo: <path d="M8 46 24 28l10 11 7-7 15 14M44 20a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />,
  person: <path d="M32 34a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 54c2-11 10-16 20-16s18 5 20 16" />,
  logo: <path d="m32 14 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1 5-12Z" />,
};

/** A Sitecore image that shows a neutral placeholder until a picture is added. */
const EventImage = ({
  field,
  alt,
  kind = 'photo',
  className = '',
}: EventImageProps): JSX.Element => {
  const { page } = useSitecore();
  const hasImage = !!field?.value?.src;

  if (hasImage || page.mode.isEditing) {
    const fieldAlt = field?.value?.alt?.toString();
    return (
      <div className={`event-image event-image-${kind} ${className}`}>
        <Image field={field} alt={fieldAlt || alt || ''} loading="lazy" />
      </div>
    );
  }

  return (
    <div
      className={`event-image event-image-${kind} event-image-empty ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
        {SHAPES[kind]}
      </svg>
    </div>
  );
};

export default EventImage;
