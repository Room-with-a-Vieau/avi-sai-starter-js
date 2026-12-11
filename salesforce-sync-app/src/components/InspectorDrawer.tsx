"use client";

import {
  Activity,
  Check,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  CATEGORY_FOLDER_NAMES,
  PRODUCT_TEMPLATES,
  SITECORE_TARGET,
} from "@/lib/sitecore-config";
import {
  buildCreateItemGraphQL,
  buildSitecoreFields,
  buildUpdateItemGraphQL,
  sanitizeSitecoreItemName,
} from "@/lib/sitecore-sync";
import type {
  ProductSyncState,
  SfccProduct,
  SyncFolderMode,
  SyncLogEntry,
} from "@/types/commerce";

interface InspectorDrawerProps {
  product: SfccProduct | null;
  syncState?: ProductSyncState;
  folderMode: SyncFolderMode;
  logs: SyncLogEntry[];
  onClearLogs: () => void;
}

type DrawerTab = "mapping" | "graphql" | "logs";

export function InspectorDrawer({
  product,
  syncState,
  folderMode,
  logs,
  onClearLogs,
}: InspectorDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>("mapping");
  const [copied, setCopied] = useState(false);

  const fields = useMemo(
    () => (product ? buildSitecoreFields(product, product.sfccLastModified) : []),
    [product]
  );

  const graphqlPreview = useMemo(() => {
    if (!product) return null;
    if (syncState?.sitecoreItemId) {
      return buildUpdateItemGraphQL(syncState.sitecoreItemId, fields);
    }
    return buildCreateItemGraphQL(
      product,
      SITECORE_TARGET.productsFolderId,
      fields
    );
  }, [product, syncState?.sitecoreItemId, fields]);

  const targetItemPath = useMemo(() => {
    if (!product) return SITECORE_TARGET.productsFolderPath;
    const itemName = sanitizeSitecoreItemName(product.name);
    if (folderMode === "by_type") {
      return `${SITECORE_TARGET.productsFolderPath}/${CATEGORY_FOLDER_NAMES[product.productType]}/${itemName}`;
    }
    return `${SITECORE_TARGET.productsFolderPath}/${itemName}`;
  }, [product, folderMode]);

  const handleCopyGraphQL = async () => {
    if (!graphqlPreview) return;
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(graphqlPreview, null, 2)
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  return (
    <aside className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e4e7ec] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      {/* Tabs */}
      <div className="flex border-b border-[#e4e7ec] bg-[#f9fafb] px-2 pt-2">
        <button
          type="button"
          onClick={() => setActiveTab("mapping")}
          className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition ${
            activeTab === "mapping"
              ? "border-[#6e3fff] text-[#6e3fff]"
              : "border-transparent text-[#5c6478] hover:text-[#141824]"
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          Field Mapping
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("graphql")}
          className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition ${
            activeTab === "graphql"
              ? "border-[#6e3fff] text-[#6e3fff]"
              : "border-transparent text-[#5c6478] hover:text-[#141824]"
          }`}
        >
          <Code2 className="h-3.5 w-3.5" />
          GraphQL Mutation
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("logs")}
          className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition ${
            activeTab === "logs"
              ? "border-[#6e3fff] text-[#6e3fff]"
              : "border-transparent text-[#5c6478] hover:text-[#141824]"
          }`}
        >
          <Activity className="h-3.5 w-3.5" />
          Sync Log
          {logs.length > 0 && (
            <span className="rounded-full bg-[#f3efff] px-1.5 py-0.2 text-[10px] font-semibold text-[#5828e8]">
              {logs.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "mapping" && (
          <>
            {!product ? (
              <div className="py-12 text-center text-xs text-[#5c6478]">
                Select any product row to inspect its Salesforce Commerce Cloud
                to Sitecore template field mapping.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-[#e4e7ec] bg-[#f9fafb] p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-[#141824]">
                        {product.name}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-[#5c6478]">
                        Template:{" "}
                        <span className="text-[#5828e8]">
                          {PRODUCT_TEMPLATES[product.productType].path}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#5c6478]">
                        Target Path: {targetItemPath}
                      </div>
                    </div>
                    <a
                      href={product.storeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#e4e7ec] bg-white px-2 py-1 text-[10px] font-medium text-[#344054] hover:bg-slate-50"
                    >
                      ISACA Store
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-[11px] font-semibold tracking-wide text-[#5c6478] uppercase">
                    <span>Mapped Sitecore Fields ({fields.length})</span>
                    <span>SFCC Attribute → Sitecore Field</span>
                  </div>
                  <div className="divide-y divide-[#eaecf0] rounded-lg border border-[#e4e7ec]">
                    {fields.map((field) => (
                      <div key={field.name} className="p-2.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#141824]">
                            {field.name}
                          </span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                            {field.fieldType}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#00a1e0]">
                          {field.sfccSource}
                        </div>
                        <div className="mt-1 break-words rounded bg-[#f9fafb] px-2 py-1 font-mono text-[11px] text-[#344054]">
                          {field.value || "(empty)"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === "graphql" && (
          <div className="space-y-3">
            {!product || !graphqlPreview ? (
              <div className="py-12 text-center text-xs text-[#5c6478]">
                Select a product to inspect the{" "}
                <code className="font-mono">xmc.authoring.graphql</code>{" "}
                mutation payload.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#141824]">
                      {syncState?.sitecoreItemId
                        ? "updateItem Mutation"
                        : "createItem Mutation"}
                    </div>
                    <div className="text-[11px] text-[#5c6478]">
                      Executed via{" "}
                      <code className="font-mono text-[#5828e8]">
                        client.mutate(&quot;xmc.authoring.graphql&quot;, ...)
                      </code>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyGraphQL}
                    className="inline-flex items-center gap-1 rounded-md border border-[#e4e7ec] bg-white px-2.5 py-1 text-[11px] font-medium text-[#344054] hover:bg-slate-50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy JSON
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-[540px] overflow-auto rounded-lg bg-[#141824] p-3.5 font-mono text-[11px] leading-relaxed text-slate-100">
                  {JSON.stringify(graphqlPreview, null, 2)}
                </pre>
              </>
            )}
          </div>
        )}

        {activeTab === "logs" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#141824]">
                Synchronization Audit Trail
              </span>
              {logs.length > 0 && (
                <button
                  type="button"
                  onClick={onClearLogs}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5c6478] hover:text-rose-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>

            {logs.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#5c6478]">
                No sync operations recorded yet. Pull the SFCC catalog or sync
                products to see live logs.
              </div>
            ) : (
              <div className="space-y-2">
                {logs.map((entry) => {
                  const tone =
                    entry.level === "success"
                      ? "border-emerald-200 bg-emerald-50/50 text-emerald-900"
                      : entry.level === "error"
                        ? "border-rose-200 bg-rose-50/50 text-rose-900"
                        : entry.level === "warning"
                          ? "border-amber-200 bg-amber-50/50 text-amber-900"
                          : "border-[#e4e7ec] bg-[#f9fafb] text-[#141824]";
                  return (
                    <div
                      key={entry.id}
                      className={`rounded-lg border p-2.5 text-xs ${tone}`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] opacity-80">
                        <span className="font-mono font-semibold uppercase">
                          {entry.operation}
                        </span>
                        <span>
                          {entry.timestamp}
                          {entry.durationMs !== undefined
                            ? ` · ${entry.durationMs}ms`
                            : ""}
                        </span>
                      </div>
                      <div className="mt-1 font-medium">{entry.message}</div>
                      {entry.itemPath && (
                        <div className="mt-1 truncate font-mono text-[10px] opacity-75">
                          {entry.itemPath}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
