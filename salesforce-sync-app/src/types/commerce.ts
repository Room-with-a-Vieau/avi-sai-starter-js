export type ProductType = "Book" | "Bundle" | "Framework";

export type SyncStatus = "not_synced" | "synced" | "out_of_sync" | "syncing" | "error";

export type SyncFolderMode = "flat" | "by_type";

export interface SfccBaseProduct {
  sfccProductId: string;
  sku: string;
  name: string;
  productType: ProductType;
  category: string;
  shortDescription: string;
  descriptionHtml: string;
  memberPrice: number;
  nonMemberPrice: number;
  currency: string;
  storeUrl: string;
  availability: "In Stock" | "Digital Instant Access" | "Subscription Active";
  sfccLastModified: string;
}

export interface SfccBookProduct extends SfccBaseProduct {
  productType: "Book";
  isbn: string;
  edition: string;
  format: string;
  pageCount: number;
  publicationYear: string;
  languages: string;
  certificationDomain: string;
}

export interface SfccBundleProduct extends SfccBaseProduct {
  productType: "Bundle";
  includedItems: string[];
  bundleSavings: string;
  accessDuration: string;
  includesExamRegistration: boolean;
  cpeCredits: string;
  targetCredential: string;
}

export interface SfccFrameworkProduct extends SfccBaseProduct {
  productType: "Framework";
  frameworkFamily: string;
  version: string;
  accessTier: string;
  subscriptionTerm: string;
  governanceFocusArea: string;
  deliveryFormat: string;
}

export type SfccProduct =
  | SfccBookProduct
  | SfccBundleProduct
  | SfccFrameworkProduct;

export interface SitecoreFieldValue {
  name: string;
  value: string;
  sfccSource: string;
  fieldType: string;
}

export interface SitecoreItemRecord {
  itemId: string;
  name: string;
  path: string;
  templateName: string;
  sku?: string;
  lastSynced?: string;
  memberPrice?: string;
}

export interface ProductSyncState {
  status: SyncStatus;
  sitecoreItemId?: string;
  sitecorePath?: string;
  lastSyncedAt?: string;
  errorMessage?: string;
}

export interface SyncLogEntry {
  id: string;
  timestamp: string;
  level: "info" | "success" | "warning" | "error";
  operation: string;
  message: string;
  itemPath?: string;
  itemId?: string;
  durationMs?: number;
}
