import type { ProductType } from "@/types/commerce";

export const APP_META = {
  name: "Salesforce Commerce Cloud Synchronization",
  shortName: "SFCC Sync",
  version: "1.0.0",
  sourceSystem: "Salesforce Commerce Cloud (B2C OCAPI / SCAPI)",
  sourceStorefront: "https://www.isaca.org/store2",
  extensionPoint: "Full-Screen Marketplace App",
} as const;

export const SITECORE_TARGET = {
  siteName: "isaca",
  language: "en",
  database: "master",
  dataRootPath: "/sitecore/content/ISACA/isaca/Data",
  productsFolderPath: "/sitecore/content/ISACA/isaca/Data/Products",
  productsFolderId: "{E7F73915-8ED3-497F-9839-D86B4669662D}",
  templatesRootPath: "/sitecore/templates/Project/ISACA/Products",
  templatesRootId: "{928017C8-D479-45A5-83BE-E060594BE6CA}",
} as const;

export const PRODUCT_TEMPLATES: Record<
  ProductType | "ProductFolder" | "BaseProduct",
  { id: string; name: string; path: string }
> = {
  ProductFolder: {
    id: "{2A4B2ABD-7217-4C54-9363-AE74909E471B}",
    name: "Product Folder",
    path: "/sitecore/templates/Project/ISACA/Products/Product Folder",
  },
  BaseProduct: {
    id: "{27AC9CA7-3785-49AC-B0C6-9968BDB2C3EF}",
    name: "_Base Product",
    path: "/sitecore/templates/Project/ISACA/Products/_Base Product",
  },
  Book: {
    id: "{F06B8ED0-2EEC-48CE-BB1E-0259C4F9E3F7}",
    name: "Book",
    path: "/sitecore/templates/Project/ISACA/Products/Book",
  },
  Bundle: {
    id: "{5926E783-63CB-41CA-B23F-767EA36EF025}",
    name: "Bundle",
    path: "/sitecore/templates/Project/ISACA/Products/Bundle",
  },
  Framework: {
    id: "{D439FBC0-BB53-4DDC-9C82-FC514A5BE74C}",
    name: "Framework",
    path: "/sitecore/templates/Project/ISACA/Products/Framework",
  },
};

export const CATEGORY_FOLDER_NAMES: Record<ProductType, string> = {
  Book: "Books",
  Bundle: "Bundles",
  Framework: "Frameworks",
};
