import { cache } from 'react';
import client from 'src/lib/sitecore-client';

// Data/Config of the site: holds the event name shown in front of every page title.
const CONFIG_ITEM_ID = '{4790380A-3F0C-443A-A954-269ECB2D5566}';

const QUERY = `
  query SiteTitle($id: String!, $language: String!) {
    item(path: $id, language: $language) {
      field(name: "SiteBrowserTitle") {
        value
      }
    }
  }
`;

type SiteTitleResult = { item?: { field?: { value?: string } } };

/** Event name used as the page title prefix. A failed lookup leaves the title without a prefix. */
export const getTitlePrefix = cache(async (language: string): Promise<string | undefined> => {
  try {
    const data = await client.getData<SiteTitleResult>(QUERY, { id: CONFIG_ITEM_ID, language });
    return data?.item?.field?.value || undefined;
  } catch (error) {
    console.error('Could not load the site title prefix from Sitecore', error);
    return undefined;
  }
});
