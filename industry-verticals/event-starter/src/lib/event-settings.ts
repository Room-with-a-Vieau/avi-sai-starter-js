import { Field, ImageField, LinkField } from '@sitecore-content-sdk/nextjs';

/** Site-wide event details, edited once in `<site>/Data/Event Settings`. */
export type EventSettings = {
  EventName?: Field<string>;
  Tagline?: Field<string>;
  StartDate?: Field<string>;
  EndDate?: Field<string>;
  Venue?: Field<string>;
  Logo?: ImageField;
  PrimaryColor?: Field<string>;
  AccentColor?: Field<string>;
  RegistrationLink?: LinkField;
  RegistrationLabel?: Field<string>;
  ContactEmail?: Field<string>;
};
