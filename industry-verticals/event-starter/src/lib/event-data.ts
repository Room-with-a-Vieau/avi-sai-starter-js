import { cache } from 'react';
import { Field } from '@sitecore-content-sdk/nextjs';
import client from 'src/lib/sitecore-client';
import { EventSettings } from 'src/lib/event-settings';
import { PageLink, SessionCard, SpeakerCard, SponsorCard } from 'src/types/event';

/*
 * Reads the event content of the site the current page belongs to. Every lookup starts
 * from the page item, so the same code works for each site created from the template.
 * Sitecore limits how complex one query can be, so lists are read in small batches.
 */

// The SXA base template of every site root
const SITE_TEMPLATE_ID = '{448108A3-CEA9-42E3-A86C-2D2BD325870E}';

const TEMPLATES = {
  page: '{B8CDBCC1-A9BA-5648-B832-9DEEB0F24276}',
  speaker: '{65412963-1CB6-5347-87A0-6C3F97D7B5AC}',
  session: '{32D881EF-8469-5267-9B26-242DC4456B07}',
  sponsor: '{8090AF37-38C0-568D-8FD6-BF9EDE98A622}',
  settings: '{87EE084B-2268-5F7D-B153-A56928B753EC}',
};

type Batch<T> = {
  total?: number;
  pageInfo?: { hasNext: boolean; endCursor: string };
  results?: T[];
};

type SiteFolder = {
  id: string;
  template?: { id: string };
  settings?: Batch<{ fields?: { name: string; jsonValue: Field }[] }>;
};

const CARD_FIELDS = {
  page: `
    id
    displayName
    url { path }
    menuTitle: field(name: "MenuTitle") { value }
    showInHeader: field(name: "ShowInHeader") { value }
    showInFooter: field(name: "ShowInFooter") { value }`,
  speaker: `
    id
    url { path }
    name: field(name: "Name") { jsonValue }
    jobTitle: field(name: "JobTitle") { jsonValue }
    company: field(name: "Company") { jsonValue }
    picture: field(name: "Picture") { jsonValue }
    featured: field(name: "Featured") { value }`,
  session: `
    id
    url { path }
    name: field(name: "Name") { jsonValue }
    day: field(name: "Day") { jsonValue }
    startTime: field(name: "StartTime") { jsonValue }
    endTime: field(name: "EndTime") { jsonValue }
    room: field(name: "Room") { jsonValue }
    speakers: field(name: "Speakers") {
      ... on MultilistField {
        targetItems {
          id
          name: field(name: "Name") { jsonValue }
        }
      }
    }`,
  sponsor: `
    id
    url { path }
    name: field(name: "Name") { jsonValue }
    level: field(name: "Level") { jsonValue }
    logo: field(name: "Logo") { jsonValue }`,
};

type Cards = {
  page: PageLink;
  speaker: SpeakerCard;
  session: SessionCard;
  sponsor: SponsorCard;
};

const BATCH_SIZE = 10;

/** Compares Sitecore ids whether or not they have braces and dashes. */
const sameId = (a?: string, b?: string): boolean =>
  !!a &&
  !!b &&
  a.replace(/[^0-9a-f]/gi, '').toLowerCase() === b.replace(/[^0-9a-f]/gi, '').toLowerCase();

/** All items of one kind directly below a parent, in content tree order. */
export const getChildren = cache(
  async <K extends keyof Cards>(
    kind: K,
    parentId: string | undefined,
    language: string
  ): Promise<Cards[K][]> => {
    const items: Cards[K][] = [];
    let after: string | undefined;

    while (parentId) {
      const data = await client.getData<{ item?: { children?: Batch<Cards[K]> } }>(
        `query EventChildren($id: String!, $language: String!, $after: String) {
          item(path: $id, language: $language) {
            children(includeTemplateIDs: ["${TEMPLATES[kind]}"], first: ${BATCH_SIZE}, after: $after) {
              pageInfo { hasNext endCursor }
              results { ${CARD_FIELDS[kind]} }
            }
          }
        }`,
        { id: parentId, language, after }
      );
      const batch = data?.item?.children;
      items.push(...(batch?.results ?? []));

      const next = batch?.pageInfo?.hasNext ? batch.pageInfo.endCursor : undefined;
      if (!next || next === after) {
        break;
      }
      after = next;
    }

    return items;
  }
);

const getSiteFolders = cache(
  async (itemId: string | undefined, language: string): Promise<SiteFolder[]> => {
    if (!itemId) {
      return [];
    }
    const data = await client.getData<{
      item?: { site?: { children?: Batch<SiteFolder> }[] };
    }>(
      `query EventSite($id: String!, $language: String!) {
        item(path: $id, language: $language) {
          site: ancestors(includeTemplateIDs: ["${SITE_TEMPLATE_ID}"]) {
            children {
              results {
                id
                template { id }
                settings: children(includeTemplateIDs: ["${TEMPLATES.settings}"], first: 1) {
                  results { fields(ownFields: true) { name jsonValue } }
                }
              }
            }
          }
        }
      }`,
      { id: itemId, language }
    );

    return data?.item?.site?.[0]?.children?.results ?? [];
  }
);

/** The pages directly below Home. */
const getTopPages = async (itemId: string | undefined, language: string): Promise<PageLink[]> => {
  const folders = await getSiteFolders(itemId, language);
  const home = folders.find((folder) => sameId(folder.template?.id, TEMPLATES.page));
  return getChildren('page', home?.id, language);
};

/** Site details used on every page. A failed lookup leaves the defaults in place. */
export const getEventSite = cache(
  async (
    itemId: string | undefined,
    language: string
  ): Promise<{ settings: EventSettings; pages: PageLink[] }> => {
    try {
      const [folders, pages] = await Promise.all([
        getSiteFolders(itemId, language),
        getTopPages(itemId, language),
      ]);
      const item = folders.flatMap((folder) => folder.settings?.results ?? [])[0];
      const settings = Object.fromEntries(
        (item?.fields ?? []).map((field) => [field.name, field.jsonValue])
      ) as EventSettings;

      return { settings, pages };
    } catch (error) {
      console.error('Could not load the event settings from Sitecore', error);
      return { settings: {}, pages: [] };
    }
  }
);

/** All items of one kind below any page that sits directly under Home. */
export const getAllInSite = cache(
  async <K extends 'speaker' | 'session' | 'sponsor'>(
    kind: K,
    itemId: string | undefined,
    language: string
  ): Promise<Cards[K][]> => {
    const pages = await getTopPages(itemId, language);
    const lists = await Promise.all(pages.map((page) => getChildren(kind, page.id, language)));
    return lists.flat();
  }
);
