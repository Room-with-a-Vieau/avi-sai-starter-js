import type { ClientSDK } from "@sitecore-marketplace-sdk/client";
import {
  CATEGORY_FOLDER_NAMES,
  PRODUCT_TEMPLATES,
  SITECORE_TARGET,
} from "@/lib/sitecore-config";
import type {
  ProductType,
  SfccProduct,
  SitecoreFieldValue,
  SitecoreItemRecord,
  SyncFolderMode,
} from "@/types/commerce";

interface GraphQLError {
  message?: string;
}

interface AuthoringGraphQLPayload<T> {
  data?: T;
  errors?: GraphQLError[];
}

interface ExistingItemNode {
  itemId: string;
  name: string;
  path: string;
  template?: { name?: string };
  fields?: {
    nodes?: Array<{ name: string; value: string }>;
  };
  children?: {
    nodes?: ExistingItemNode[];
  };
}

function escapeXmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Formats an external URL as valid Sitecore General Link XML so the layout
 * service and Content Editor resolve it cleanly.
 */
export function buildExternalLinkXml(url: string, text: string): string {
  return `<link text="${escapeXmlAttr(text)}" linktype="external" url="${escapeXmlAttr(url)}" anchor="" target="_blank" />`;
}

/**
 * Sitecore item names cannot contain punctuation such as commas, colons, or ampersands.
 */
export function sanitizeSitecoreItemName(rawName: string): string {
  return rawName
    .replace(/&/g, "and")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

/**
 * Maps an SFCC product into the exact Sitecore field array matching
 * /sitecore/templates/Project/ISACA/Products/{Book|Bundle|Framework}
 * (inheriting _Base Product).
 */
export function buildSitecoreFields(
  product: SfccProduct,
  syncedAtIso: string = new Date().toISOString()
): SitecoreFieldValue[] {
  const baseFields: SitecoreFieldValue[] = [
    {
      name: "SKU",
      value: product.sku,
      sfccSource: "product.id / sku",
      fieldType: "Single-Line Text",
    },
    {
      name: "SFCC Product ID",
      value: product.sfccProductId,
      sfccSource: "product.sfccProductId",
      fieldType: "Single-Line Text",
    },
    {
      name: "Product Name",
      value: product.name,
      sfccSource: "product.name",
      fieldType: "Single-Line Text",
    },
    {
      name: "Product Type",
      value: product.productType,
      sfccSource: "product.c_productType",
      fieldType: "Single-Line Text",
    },
    {
      name: "Category",
      value: product.category,
      sfccSource: "product.primary_category_id",
      fieldType: "Single-Line Text",
    },
    {
      name: "Short Description",
      value: product.shortDescription,
      sfccSource: "product.short_description",
      fieldType: "Multi-Line Text",
    },
    {
      name: "Description",
      value: product.descriptionHtml,
      sfccSource: "product.long_description",
      fieldType: "Rich Text",
    },
    {
      name: "Member Price",
      value: String(product.memberPrice),
      sfccSource: "pricebook[isaca-member].price",
      fieldType: "Number",
    },
    {
      name: "Non-Member Price",
      value: String(product.nonMemberPrice),
      sfccSource: "pricebook[isaca-list].price",
      fieldType: "Number",
    },
    {
      name: "Currency",
      value: product.currency,
      sfccSource: "product.currency",
      fieldType: "Single-Line Text",
    },
    {
      name: "Store URL",
      value: buildExternalLinkXml(product.storeUrl, "View in ISACA Store"),
      sfccSource: "product.storefront_url",
      fieldType: "General Link",
    },
    {
      name: "Availability",
      value: product.availability,
      sfccSource: "inventory.availability_status",
      fieldType: "Single-Line Text",
    },
    {
      name: "Last Synced",
      value: syncedAtIso,
      sfccSource: "sync.timestamp_utc",
      fieldType: "Single-Line Text",
    },
  ];

  if (product.productType === "Book") {
    return [
      ...baseFields,
      {
        name: "ISBN",
        value: product.isbn,
        sfccSource: "product.c_isbn",
        fieldType: "Single-Line Text",
      },
      {
        name: "Edition",
        value: product.edition,
        sfccSource: "product.c_edition",
        fieldType: "Single-Line Text",
      },
      {
        name: "Format",
        value: product.format,
        sfccSource: "product.c_format",
        fieldType: "Single-Line Text",
      },
      {
        name: "Page Count",
        value: String(product.pageCount),
        sfccSource: "product.c_pageCount",
        fieldType: "Integer",
      },
      {
        name: "Publication Year",
        value: product.publicationYear,
        sfccSource: "product.c_publicationYear",
        fieldType: "Single-Line Text",
      },
      {
        name: "Languages",
        value: product.languages,
        sfccSource: "product.c_languages",
        fieldType: "Single-Line Text",
      },
      {
        name: "Certification Domain",
        value: product.certificationDomain,
        sfccSource: "product.c_certDomain",
        fieldType: "Single-Line Text",
      },
    ];
  }

  if (product.productType === "Bundle") {
    return [
      ...baseFields,
      {
        name: "Included Items",
        value: product.includedItems.join("\n"),
        sfccSource: "product.bundled_products[]",
        fieldType: "Multi-Line Text",
      },
      {
        name: "Bundle Savings",
        value: product.bundleSavings,
        sfccSource: "product.c_bundleSavings",
        fieldType: "Single-Line Text",
      },
      {
        name: "Access Duration",
        value: product.accessDuration,
        sfccSource: "product.c_accessDuration",
        fieldType: "Single-Line Text",
      },
      {
        name: "Includes Exam Registration",
        value: product.includesExamRegistration ? "1" : "",
        sfccSource: "product.c_includesExamReg",
        fieldType: "Checkbox",
      },
      {
        name: "CPE Credits",
        value: product.cpeCredits,
        sfccSource: "product.c_cpeCredits",
        fieldType: "Single-Line Text",
      },
      {
        name: "Target Credential",
        value: product.targetCredential,
        sfccSource: "product.c_targetCredential",
        fieldType: "Single-Line Text",
      },
    ];
  }

  return [
    ...baseFields,
    {
      name: "Framework Family",
      value: product.frameworkFamily,
      sfccSource: "product.c_frameworkFamily",
      fieldType: "Single-Line Text",
    },
    {
      name: "Version",
      value: product.version,
      sfccSource: "product.c_frameworkVersion",
      fieldType: "Single-Line Text",
    },
    {
      name: "Access Tier",
      value: product.accessTier,
      sfccSource: "product.c_accessTier",
      fieldType: "Single-Line Text",
    },
    {
      name: "Subscription Term",
      value: product.subscriptionTerm,
      sfccSource: "product.c_subscriptionTerm",
      fieldType: "Single-Line Text",
    },
    {
      name: "Governance Focus Area",
      value: product.governanceFocusArea,
      sfccSource: "product.c_governanceFocus",
      fieldType: "Single-Line Text",
    },
    {
      name: "Delivery Format",
      value: product.deliveryFormat,
      sfccSource: "product.c_deliveryFormat",
      fieldType: "Single-Line Text",
    },
  ];
}

export function buildCreateItemGraphQL(
  product: SfccProduct,
  parentId: string,
  fields: SitecoreFieldValue[]
) {
  const template = PRODUCT_TEMPLATES[product.productType];
  const itemName = sanitizeSitecoreItemName(product.name);

  return {
    query: `mutation CreateProductItem($input: CreateItemInput!) {
  createItem(input: $input) {
    item {
      itemId
      name
      path
    }
  }
}`,
    variables: {
      input: {
        name: itemName,
        templateId: template.id,
        parent: parentId,
        language: SITECORE_TARGET.language,
        fields: fields.map((f) => ({ name: f.name, value: f.value })),
      },
    },
  };
}

export function buildUpdateItemGraphQL(
  itemId: string,
  fields: SitecoreFieldValue[]
) {
  return {
    query: `mutation UpdateProductItem($input: UpdateItemInput!) {
  updateItem(input: $input) {
    item {
      itemId
      name
      path
    }
  }
}`,
    variables: {
      input: {
        itemId,
        database: SITECORE_TARGET.database,
        language: SITECORE_TARGET.language,
        fields: fields.map((f) => ({
          name: f.name,
          value: f.value,
          reset: false,
        })),
      },
    },
  };
}

async function runAuthoringGraphQL<T>(
  client: ClientSDK,
  sitecoreContextId: string,
  body: { query: string; variables?: Record<string, unknown> }
): Promise<T> {
  const rawResponse = (await client.mutate("xmc.authoring.graphql", {
    params: {
      query: { sitecoreContextId },
      body,
    },
  })) as { data?: AuthoringGraphQLPayload<T> } | undefined;

  const payload = rawResponse?.data;
  if (payload?.errors && payload.errors.length > 0) {
    const msg = payload.errors
      .map((e) => e.message ?? "Unknown GraphQL error")
      .join("; ");
    throw new Error(msg);
  }
  if (!payload?.data) {
    throw new Error("Empty response from Sitecore Authoring GraphQL API");
  }
  return payload.data;
}

function flattenProductNodes(nodes: ExistingItemNode[]): SitecoreItemRecord[] {
  const records: SitecoreItemRecord[] = [];
  for (const node of nodes) {
    const templateName = node.template?.name ?? "";
    if (templateName === "Product Folder" || templateName === "Folder") {
      if (node.children?.nodes) {
        records.push(...flattenProductNodes(node.children.nodes));
      }
      continue;
    }

    const fieldMap = new Map<string, string>();
    for (const f of node.fields?.nodes ?? []) {
      fieldMap.set(f.name, f.value);
    }

    records.push({
      itemId: node.itemId,
      name: node.name,
      path: node.path,
      templateName,
      sku: fieldMap.get("SKU"),
      lastSynced: fieldMap.get("Last Synced"),
      memberPrice: fieldMap.get("Member Price"),
    });
  }
  return records;
}

/**
 * Queries /sitecore/content/ISACA/isaca/Data/Products via xmc.authoring.graphql
 * to discover already-synced product items and existing category subfolders.
 */
export async function fetchExistingSitecoreProducts(
  client: ClientSDK,
  sitecoreContextId: string
): Promise<{
  productsFolderId: string;
  items: SitecoreItemRecord[];
  subfolders: Record<string, string>;
}> {
  const query = `query GetProductsFolder($path: String!) {
  item(where: { database: "master", path: $path }) {
    itemId
    name
    path
    children {
      nodes {
        itemId
        name
        path
        template { name }
        fields(ownFields: false, excludeStandardFields: true) {
          nodes { name value }
        }
        children {
          nodes {
            itemId
            name
            path
            template { name }
            fields(ownFields: false, excludeStandardFields: true) {
              nodes { name value }
            }
          }
        }
      }
    }
  }
}`;

  const data = await runAuthoringGraphQL<{ item?: ExistingItemNode | null }>(
    client,
    sitecoreContextId,
    {
      query,
      variables: { path: SITECORE_TARGET.productsFolderPath },
    }
  );

  const folder = data.item;
  if (!folder) {
    throw new Error(
      `Target folder ${SITECORE_TARGET.productsFolderPath} was not found in Sitecore.`
    );
  }

  const children = folder.children?.nodes ?? [];
  const subfolders: Record<string, string> = {};
  for (const child of children) {
    if (
      child.template?.name === "Product Folder" ||
      child.template?.name === "Folder"
    ) {
      subfolders[child.name] = child.itemId;
    }
  }

  return {
    productsFolderId: folder.itemId,
    items: flattenProductNodes(children),
    subfolders,
  };
}

export async function ensureCategorySubfolder(
  client: ClientSDK,
  sitecoreContextId: string,
  productsFolderId: string,
  productType: ProductType,
  knownSubfolders: Record<string, string>
): Promise<string> {
  const folderName = CATEGORY_FOLDER_NAMES[productType];
  if (knownSubfolders[folderName]) {
    return knownSubfolders[folderName];
  }

  const mutation = `mutation CreateCategoryFolder($input: CreateItemInput!) {
  createItem(input: $input) {
    item {
      itemId
      name
      path
    }
  }
}`;

  const data = await runAuthoringGraphQL<{
    createItem?: { item?: { itemId: string; name: string; path: string } };
  }>(client, sitecoreContextId, {
    query: mutation,
    variables: {
      input: {
        name: folderName,
        templateId: PRODUCT_TEMPLATES.ProductFolder.id,
        parent: productsFolderId,
        language: SITECORE_TARGET.language,
      },
    },
  });

  const createdId = data.createItem?.item?.itemId;
  if (!createdId) {
    throw new Error(`Failed to create category subfolder "${folderName}".`);
  }
  knownSubfolders[folderName] = createdId;
  return createdId;
}

export async function syncProductToSitecore(params: {
  client: ClientSDK;
  sitecoreContextId: string;
  product: SfccProduct;
  folderMode: SyncFolderMode;
  productsFolderId: string;
  knownSubfolders: Record<string, string>;
  existingItemId?: string;
}): Promise<{
  action: "created" | "updated";
  itemId: string;
  path: string;
  syncedAt: string;
}> {
  const {
    client,
    sitecoreContextId,
    product,
    folderMode,
    productsFolderId,
    knownSubfolders,
    existingItemId,
  } = params;

  const syncedAt = new Date().toISOString();
  const fields = buildSitecoreFields(product, syncedAt);

  if (existingItemId) {
    const body = buildUpdateItemGraphQL(existingItemId, fields);
    const data = await runAuthoringGraphQL<{
      updateItem?: { item?: { itemId: string; path: string } };
    }>(client, sitecoreContextId, body);

    const item = data.updateItem?.item;
    if (!item) {
      throw new Error(`updateItem returned no item for SKU ${product.sku}`);
    }
    return {
      action: "updated",
      itemId: item.itemId,
      path: item.path,
      syncedAt,
    };
  }

  const parentId =
    folderMode === "by_type"
      ? await ensureCategorySubfolder(
          client,
          sitecoreContextId,
          productsFolderId,
          product.productType,
          knownSubfolders
        )
      : productsFolderId;

  const body = buildCreateItemGraphQL(product, parentId, fields);
  const data = await runAuthoringGraphQL<{
    createItem?: { item?: { itemId: string; path: string } };
  }>(client, sitecoreContextId, body);

  const item = data.createItem?.item;
  if (!item) {
    throw new Error(`createItem returned no item for SKU ${product.sku}`);
  }

  return {
    action: "created",
    itemId: item.itemId,
    path: item.path,
    syncedAt,
  };
}
