"use client";

import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  Eye,
  FolderKanban,
  Layers,
  Loader2,
  Package,
  Search,
} from "lucide-react";
import type {
  ProductSyncState,
  ProductType,
  SfccProduct,
  SyncFolderMode,
} from "@/types/commerce";

interface ProductTableProps {
  products: SfccProduct[];
  selectedSkus: Set<string>;
  activeProductSku: string | null;
  syncStates: Record<string, ProductSyncState>;
  activeFilter: ProductType | "All";
  searchQuery: string;
  folderMode: SyncFolderMode;
  countsByType: Record<ProductType | "All", number>;
  onFilterChange: (filter: ProductType | "All") => void;
  onSearchChange: (q: string) => void;
  onFolderModeChange: (mode: SyncFolderMode) => void;
  onToggleSelect: (sku: string) => void;
  onToggleSelectAll: () => void;
  onInspectProduct: (sku: string) => void;
  onSyncSingle: (product: SfccProduct) => void;
}

const TYPE_STYLES: Record<
  ProductType,
  { badge: string; icon: typeof BookOpen }
> = {
  Book: {
    badge: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
    icon: BookOpen,
  },
  Bundle: {
    badge: "bg-violet-50 text-violet-700 ring-1 ring-violet-200",
    icon: Package,
  },
  Framework: {
    badge: "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
    icon: Layers,
  },
};

function formatUsd(amount: number): string {
  if (amount === 0) return "Free";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ProductTable({
  products,
  selectedSkus,
  activeProductSku,
  syncStates,
  activeFilter,
  searchQuery,
  folderMode,
  countsByType,
  onFilterChange,
  onSearchChange,
  onFolderModeChange,
  onToggleSelect,
  onToggleSelectAll,
  onInspectProduct,
  onSyncSingle,
}: ProductTableProps) {
  const allVisibleSelected =
    products.length > 0 && products.every((p) => selectedSkus.has(p.sku));

  const filterTabs: Array<ProductType | "All"> = [
    "All",
    "Book",
    "Bundle",
    "Framework",
  ];

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#e4e7ec] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e7ec] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            const label = tab === "All" ? "All Products" : `${tab}s`;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onFilterChange(tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-[#6e3fff] text-white shadow-xs"
                    : "bg-slate-100 text-[#475467] hover:bg-slate-200/70"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#475467]"
                  }`}
                >
                  {countsByType[tab]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter by title, SKU, or SFCC ID..."
              className="w-56 rounded-lg border border-[#e4e7ec] bg-[#f9fafb] py-1.5 pr-3 pl-8 text-xs text-[#141824] placeholder:text-slate-400 focus:border-[#6e3fff] focus:bg-white focus:outline-none"
            />
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-[#e4e7ec] bg-[#f9fafb] p-0.5 text-[11px]"
            title="Choose whether synced items are created directly under /Data/Products or grouped into Books/Bundles/Frameworks subfolders"
          >
            <FolderKanban className="mx-1.5 h-3.5 w-3.5 text-[#5c6478]" />
            <button
              type="button"
              onClick={() => onFolderModeChange("flat")}
              className={`rounded-md px-2 py-1 font-medium transition ${
                folderMode === "flat"
                  ? "bg-white text-[#141824] shadow-xs"
                  : "text-[#5c6478] hover:text-[#141824]"
              }`}
            >
              Direct in Products
            </button>
            <button
              type="button"
              onClick={() => onFolderModeChange("by_type")}
              className={`rounded-md px-2 py-1 font-medium transition ${
                folderMode === "by_type"
                  ? "bg-white text-[#141824] shadow-xs"
                  : "text-[#5c6478] hover:text-[#141824]"
              }`}
            >
              Type Subfolders
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#e4e7ec] bg-[#f9fafb] text-[11px] font-semibold tracking-wide text-[#5c6478] uppercase">
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all visible products"
                  className="h-3.5 w-3.5 rounded border-slate-300 accent-[#6e3fff]"
                />
              </th>
              <th className="px-3 py-3">Product &amp; SFCC Metadata</th>
              <th className="px-3 py-3">Template / Type</th>
              <th className="px-3 py-3">Pricing (Member / List)</th>
              <th className="px-3 py-3">Sitecore Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eaecf0]">
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-sm text-[#5c6478]"
                >
                  No Salesforce Commerce Cloud products match the current filter.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const isSelected = selectedSkus.has(product.sku);
                const isActive = activeProductSku === product.sku;
                const sync = syncStates[product.sku] ?? {
                  status: "not_synced" as const,
                };
                const typeStyle = TYPE_STYLES[product.productType];
                const TypeIcon = typeStyle.icon;

                return (
                  <tr
                    key={product.sku}
                    onClick={() => onInspectProduct(product.sku)}
                    className={`cursor-pointer transition ${
                      isActive
                        ? "bg-[#f3efff]/60"
                        : "hover:bg-slate-50/80"
                    }`}
                  >
                    <td
                      className="px-4 py-3.5 align-top"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(product.sku)}
                        aria-label={`Select ${product.name}`}
                        className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 accent-[#6e3fff]"
                      />
                    </td>

                    <td className="max-w-md px-3 py-3.5 align-top">
                      <div className="font-semibold text-[#141824]">
                        {product.name}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[#5c6478]">
                        {product.shortDescription}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#667085]">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">
                          SKU: {product.sku}
                        </span>
                        <span>ID: {product.sfccProductId}</span>
                      </div>
                    </td>

                    <td className="px-3 py-3.5 align-top">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${typeStyle.badge}`}
                      >
                        <TypeIcon className="h-3 w-3" />
                        {product.productType}
                      </span>
                      <div className="mt-1 text-[10px] text-[#667085]">
                        ISACA/Products/{product.productType}
                      </div>
                    </td>

                    <td className="px-3 py-3.5 align-top whitespace-nowrap">
                      <div className="font-semibold text-[#141824]">
                        {formatUsd(product.memberPrice)}{" "}
                        <span className="text-[10px] font-normal text-[#667085]">
                          member
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#5c6478]">
                        {formatUsd(product.nonMemberPrice)} non-member
                      </div>
                    </td>

                    <td className="px-3 py-3.5 align-top whitespace-nowrap">
                      {sync.status === "syncing" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 ring-1 ring-indigo-200">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          Syncing...
                        </span>
                      )}
                      {sync.status === "synced" && (
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200">
                            <CheckCircle2 className="h-3 w-3" />
                            Synced
                          </span>
                          {sync.sitecorePath && (
                            <div
                              className="mt-1 max-w-[180px] truncate font-mono text-[10px] text-[#667085]"
                              title={sync.sitecorePath}
                            >
                              {sync.sitecorePath.replace(
                                "/sitecore/content/ISACA/isaca/Data/",
                                "Data/"
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {sync.status === "out_of_sync" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-amber-200">
                          <AlertTriangle className="h-3 w-3" />
                          Delta Pending
                        </span>
                      )}
                      {sync.status === "not_synced" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          Not Synced
                        </span>
                      )}
                      {sync.status === "error" && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-medium text-rose-700 ring-1 ring-rose-200"
                          title={sync.errorMessage}
                        >
                          <AlertTriangle className="h-3 w-3" />
                          Sync Error
                        </span>
                      )}
                    </td>

                    <td
                      className="px-4 py-3.5 text-right align-top whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product.sku)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#e4e7ec] bg-white px-2.5 py-1 text-[11px] font-medium text-[#344054] transition hover:bg-slate-50"
                        >
                          <Eye className="h-3 w-3" />
                          Inspect
                        </button>
                        <button
                          type="button"
                          onClick={() => onSyncSingle(product)}
                          disabled={sync.status === "syncing"}
                          className="inline-flex items-center gap-1 rounded-md bg-[#f3efff] px-2.5 py-1 text-[11px] font-semibold text-[#5828e8] transition hover:bg-[#e7deff] disabled:opacity-50"
                        >
                          <CloudUpload className="h-3 w-3" />
                          {sync.sitecoreItemId ? "Update" : "Sync"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
