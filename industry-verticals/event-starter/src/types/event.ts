import { Field, ImageField, LinkField } from '@sitecore-content-sdk/nextjs';

/** A field read through a component query. */
export type QueryField<T> = { jsonValue?: T };

export type PageLink = {
  id: string;
  displayName: string;
  url: { path: string };
  menuTitle?: { value?: string };
  showInHeader?: { value?: string };
  showInFooter?: { value?: string };
};

/** Only the id and name are read for speakers listed on a session. */
export type SpeakerReference = Pick<SpeakerCard, 'id' | 'name'>;

export type SpeakerCard = {
  id: string;
  url: { path: string };
  name: QueryField<Field<string>>;
  jobTitle?: QueryField<Field<string>>;
  company?: QueryField<Field<string>>;
  picture?: QueryField<ImageField>;
  featured?: { value?: string };
};

export type SessionCard = {
  id: string;
  url: { path: string };
  name: QueryField<Field<string>>;
  day?: QueryField<Field<string>>;
  startTime?: QueryField<Field<string>>;
  endTime?: QueryField<Field<string>>;
  room?: QueryField<Field<string>>;
  speakers?: { targetItems?: SpeakerReference[] };
};

export type SponsorCard = {
  id: string;
  url: { path: string };
  name: QueryField<Field<string>>;
  level?: QueryField<Field<string>>;
  logo?: QueryField<ImageField>;
  website?: QueryField<LinkField>;
};

/** Children of the site root, each with the matching items found below it. */
export type SiteLookup<T> = {
  children?: { results?: T[] };
}[];
