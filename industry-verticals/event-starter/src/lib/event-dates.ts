const parseDate = (value?: string): Date | undefined => {
  const date = value ? new Date(value) : undefined;
  // Sitecore returns year 1 for an empty date field
  return date && !Number.isNaN(date.getTime()) && date.getUTCFullYear() > 1 ? date : undefined;
};

/** For example "June 3 – 5, 2030". Empty when no start date is set. */
export const formatEventDates = (start?: string, end?: string, locale = 'en-US'): string => {
  const from = parseDate(start);
  if (!from) {
    return '';
  }
  const to = parseDate(end);
  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });

  const dates = to && to > from ? formatter.formatRange(from, to) : formatter.format(from);

  // Node.js and browsers put different kinds of spaces around the dash
  return dates.replace(/\s/g, ' ');
};
