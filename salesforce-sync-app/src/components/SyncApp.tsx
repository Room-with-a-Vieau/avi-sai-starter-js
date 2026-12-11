"use client";

import { Info } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HeaderBar } from "@/components/HeaderBar";
import { InspectorDrawer } from "@/components/InspectorDrawer";
import { ProductTable } from "@/components/ProductTable";
import { StatsStrip } from "@/components/StatsStrip";
import {
  INITIAL_SFCC_CATALOG,
  simulateSfccPriceRefresh,
} from "@/data/sfcc-catalog";
import { useMarketplaceClient } from "@/hooks/useMarketplaceClient";
import {
  CATEGORY_FOLDER_NAMES,
  SITECORE_TARGET,
} from "@/lib/sitecore-config";
import {
  fetchExistingSitecoreProducts,
  sanitizeSitecoreItemName,
  syncProductToSitecore,
} from "@/lib/sitecore-sync";
import type {
  ProductSyncState,
  ProductType,
  SfccProduct,
  SyncFolderMode,
  SyncLogEntry,
} from "@/types/commerce";

function formatClock(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function makeSimulatedGuid(): string {
  const hex = () =>
    Math.floor((1 + Math.random()) * 0x10000)
      .toString(16)
      .slice(1);
  return `{${hex()}${hex()}-${hex()}-${hex()}-${hex()}-${hex()}${hex()}${hex()}}`.toUpperCase();
}

export function SyncApp() {
  const {
    client,
    sitecoreContextId,
    tenantDisplayName,
    isLoading: isLoadingClient,
    isInitialized,
    isStandalonePreview,
  } = useMarketplaceClient();

  const [catalog, setCatalog] = useState<SfccProduct[]>(INITIAL_SFCC_CATALOG);
  const [selectedSkus, setSelectedSkus] = useState<Set<string>>(
    () => new Set(INITIAL_SFCC_CATALOG.map((p) => p.sku))
  );
  const [activeProductSku, setActiveProductSku] = useState<string | null>(
    INITIAL_SFCC_CATALOG[0]?.sku ?? null
  );
  const [activeFilter, setActiveFilter] = useState<ProductType | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [folderMode, setFolderMode] = useState<SyncFolderMode>("flat");

  const [syncStates, setSyncStates] = useState<
    Record<string, ProductSyncState>
  >({});
  const [logs, setLogs] = useState<SyncLogEntry[]>([]);
  const [isFetchingSfcc, setIsFetchingSfcc] = useState(false);
  const [isSyncingBatch, setIsSyncingBatch] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  const productsFolderIdRef = useRef<string>(SITECORE_TARGET.productsFolderId);
  const knownSubfoldersRef = useRef<Record<string, string>>({});

  const appendLog = useCallback(
    (entry: Omit<SyncLogEntry, "id" | "timestamp">) => {
      setLogs((prev) => [
        {
          ...entry,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: formatClock(new Date()),
        },
        ...prev,
      ]);
    },
    []
  );

  const refreshFromSitecore = useCallback(async () => {
    if (!client || !sitecoreContextId) return;
    const started = performance.now();
    try {
      const result = await fetchExistingSitecoreProducts(
        client,
        sitecoreContextId
      );
      productsFolderIdRef.current = result.productsFolderId;
      knownSubfoldersRef.current = { ...result.subfolders };

      const bySku = new Map(
        result.items
          .filter((i) => i.sku)
          .map((i) => [i.sku as string, i])
      );

      setSyncStates((prev) => {
        const next: Record<string, ProductSyncState> = { ...prev };
        for (const product of catalog) {
          const match = bySku.get(product.sku);
          if (match) {
            const priceChanged =
              match.memberPrice !== undefined &&
              Number(match.memberPrice) !== product.memberPrice;
            next[product.sku] = {
              status: priceChanged ? "out_of_sync" : "synced",
              sitecoreItemId: match.itemId,
              sitecorePath: match.path,
              lastSyncedAt: match.lastSynced,
            };
          } else if (!next[product.sku]) {
            next[product.sku] = { status: "not_synced" };
          }
        }
        return next;
      });

      appendLog({
        level: "info",
        operation: "xmc.authoring.graphql",
        message: `Loaded ${result.items.length} existing product item(s) from ${SITECORE_TARGET.productsFolderPath}`,
        itemPath: SITECORE_TARGET.productsFolderPath,
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      appendLog({
        level: "error",
        operation: "xmc.authoring.graphql",
        message:
          err instanceof Error
            ? err.message
            : "Failed to inspect existing Sitecore products",
        itemPath: SITECORE_TARGET.productsFolderPath,
      });
    }
  }, [client, sitecoreContextId, catalog, appendLog]);

  useEffect(() => {
    if (isInitialized && client && sitecoreContextId) {
      void refreshFromSitecore();
    }
  }, [isInitialized, client, sitecoreContextId, refreshFromSitecore]);

  const handleFetchSfcc = useCallback(async () => {
    setIsFetchingSfcc(true);
    const started = performance.now();
    await new Promise((r) => setTimeout(r, 450));
    setIsFetchingSfcc(false);
    appendLog({
      level: "info",
      operation: "sfcc.catalog.fetch",
      message: `Pulled ${catalog.length} ISACA Store products from Salesforce Commerce Cloud (4 Books, 3 Bundles, 3 Frameworks)`,
      durationMs: Math.round(performance.now() - started),
    });
  }, [catalog.length, appendLog]);

  const handleSimulateSfccDelta = useCallback(() => {
    const { updatedCatalog, changedSkus } = simulateSfccPriceRefresh(catalog);
    setCatalog(updatedCatalog);
    setSyncStates((prev) => {
      const next = { ...prev };
      for (const sku of changedSkus) {
        if (next[sku]?.sitecoreItemId) {
          next[sku] = { ...next[sku], status: "out_of_sync" };
        }
      }
      return next;
    });
    appendLog({
      level: "warning",
      operation: "sfcc.webhook.delta",
      message: `Simulated SFCC member price update for ${changedSkus.join(", ")}. Re-sync to run updateItem.`,
    });
  }, [catalog, appendLog]);

  const syncSingleProduct = useCallback(
    async (product: SfccProduct) => {
      const started = performance.now();
      const existingItemId = syncStates[product.sku]?.sitecoreItemId;

      setSyncStates((prev) => ({
        ...prev,
        [product.sku]: {
          ...prev[product.sku],
          status: "syncing",
          errorMessage: undefined,
        },
      }));

      try {
        if (client && sitecoreContextId) {
          const result = await syncProductToSitecore({
            client,
            sitecoreContextId,
            product,
            folderMode,
            productsFolderId: productsFolderIdRef.current,
            knownSubfolders: knownSubfoldersRef.current,
            existingItemId,
          });

          setSyncStates((prev) => ({
            ...prev,
            [product.sku]: {
              status: "synced",
              sitecoreItemId: result.itemId,
              sitecorePath: result.path,
              lastSyncedAt: result.syncedAt,
            },
          }));
          setLastSyncTime(formatClock(new Date()));

          appendLog({
            level: "success",
            operation:
              result.action === "created" ? "gql.createItem" : "gql.updateItem",
            message: `${result.action === "created" ? "Created" : "Updated"} ${product.productType} "${product.name}" (SKU: ${product.sku})`,
            itemPath: result.path,
            itemId: result.itemId,
            durationMs: Math.round(performance.now() - started),
          });
        } else {
          // Standalone Preview Mode simulation (outside Sitecore Cloud Portal iframe)
          await new Promise((r) => setTimeout(r, 260));
          const itemName = sanitizeSitecoreItemName(product.name);
          const simulatedPath =
            folderMode === "by_type"
              ? `${SITECORE_TARGET.productsFolderPath}/${CATEGORY_FOLDER_NAMES[product.productType]}/${itemName}`
              : `${SITECORE_TARGET.productsFolderPath}/${itemName}`;
          const simulatedId = existingItemId ?? makeSimulatedGuid();
          const action = existingItemId ? "updated" : "created";

          setSyncStates((prev) => ({
            ...prev,
            [product.sku]: {
              status: "synced",
              sitecoreItemId: simulatedId,
              sitecorePath: simulatedPath,
              lastSyncedAt: new Date().toISOString(),
            },
          }));
          setLastSyncTime(formatClock(new Date()));

          appendLog({
            level: "success",
            operation:
              action === "created"
                ? "preview.createItem"
                : "preview.updateItem",
            message: `[Preview] ${action === "created" ? "Created" : "Updated"} ${product.productType} "${product.name}" (SKU: ${product.sku})`,
            itemPath: simulatedPath,
            itemId: simulatedId,
            durationMs: Math.round(performance.now() - started),
          });
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to write item to Sitecore";
        setSyncStates((prev) => ({
          ...prev,
          [product.sku]: {
            ...prev[product.sku],
            status: "error",
            errorMessage: message,
          },
        }));
        appendLog({
          level: "error",
          operation: existingItemId ? "gql.updateItem" : "gql.createItem",
          message: `Failed syncing ${product.sku}: ${message}`,
        });
      }
    },
    [client, sitecoreContextId, folderMode, syncStates, appendLog]
  );

  const handleSyncSelected = useCallback(async () => {
    const queue = catalog.filter((p) => selectedSkus.has(p.sku));
    if (queue.length === 0) return;

    setIsSyncingBatch(true);
    for (const product of queue) {
      await syncSingleProduct(product);
    }
    setIsSyncingBatch(false);
  }, [catalog, selectedSkus, syncSingleProduct]);

  const countsByType = useMemo(() => {
    const counts: Record<ProductType | "All", number> = {
      All: catalog.length,
      Book: 0,
      Bundle: 0,
      Framework: 0,
    };
    for (const p of catalog) {
      counts[p.productType] += 1;
    }
    return counts;
  }, [catalog]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.filter((product) => {
      if (activeFilter !== "All" && product.productType !== activeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.sfccProductId.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      );
    });
  }, [catalog, activeFilter, searchQuery]);

  const stats = useMemo(() => {
    let syncedCount = 0;
    let outOfSyncCount = 0;
    for (const p of catalog) {
      const status = syncStates[p.sku]?.status;
      if (status === "synced") syncedCount += 1;
      else if (status === "out_of_sync") outOfSyncCount += 1;
    }
    return {
      syncedCount,
      outOfSyncCount,
      pendingCount: catalog.length - syncedCount - outOfSyncCount,
    };
  }, [catalog, syncStates]);

  const activeProduct = useMemo(
    () => catalog.find((p) => p.sku === activeProductSku) ?? null,
    [catalog, activeProductSku]
  );

  const handleToggleSelect = (sku: string) => {
    setSelectedSkus((prev) => {
      const next = new Set(prev);
      if (next.has(sku)) next.delete(sku);
      else next.add(sku);
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    const allVisibleSelected =
      filteredProducts.length > 0 &&
      filteredProducts.every((p) => selectedSkus.has(p.sku));

    setSelectedSkus((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        for (const p of filteredProducts) next.delete(p.sku);
      } else {
        for (const p of filteredProducts) next.add(p.sku);
      }
      return next;
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7fb]">
      <HeaderBar
        isConnected={isInitialized && Boolean(sitecoreContextId)}
        isLoadingClient={isLoadingClient}
        tenantDisplayName={tenantDisplayName}
        sitecoreContextId={sitecoreContextId}
        selectedCount={selectedSkus.size}
        isFetchingSfcc={isFetchingSfcc}
        isSyncingBatch={isSyncingBatch}
        onFetchSfcc={handleFetchSfcc}
        onSimulateSfccDelta={handleSimulateSfccDelta}
        onSyncSelected={handleSyncSelected}
        onRefreshSitecore={refreshFromSitecore}
      />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-5 p-6">
        {isStandalonePreview && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <span className="font-semibold">
                Running in Standalone Preview Mode:
              </span>{" "}
              No Sitecore Cloud Portal host iframe was detected. You can test
              catalog filtering, field mapping, GraphQL mutation generation, and
              simulated sync here. When opened inside SitecoreAI Marketplace
              (Full-Screen extension point), the app automatically connects via{" "}
              <code className="rounded bg-amber-100 px-1 font-mono text-[11px]">
                @sitecore-marketplace-sdk/client
              </code>{" "}
              and writes live items to{" "}
              <code className="rounded bg-amber-100 px-1 font-mono text-[11px]">
                {SITECORE_TARGET.productsFolderPath}
              </code>{" "}
              via{" "}
              <code className="rounded bg-amber-100 px-1 font-mono text-[11px]">
                xmc.authoring.graphql
              </code>
              .
            </div>
          </div>
        )}

        <StatsStrip
          totalProducts={catalog.length}
          booksCount={countsByType.Book}
          bundlesCount={countsByType.Bundle}
          frameworksCount={countsByType.Framework}
          syncedCount={stats.syncedCount}
          pendingCount={stats.pendingCount}
          outOfSyncCount={stats.outOfSyncCount}
          lastSyncTime={lastSyncTime}
        />

        <div className="grid flex-1 grid-cols-1 gap-5 xl:grid-cols-12">
          <div className="xl:col-span-8">
            <ProductTable
              products={filteredProducts}
              selectedSkus={selectedSkus}
              activeProductSku={activeProductSku}
              syncStates={syncStates}
              activeFilter={activeFilter}
              searchQuery={searchQuery}
              folderMode={folderMode}
              countsByType={countsByType}
              onFilterChange={setActiveFilter}
              onSearchChange={setSearchQuery}
              onFolderModeChange={setFolderMode}
              onToggleSelect={handleToggleSelect}
              onToggleSelectAll={handleToggleSelectAll}
              onInspectProduct={setActiveProductSku}
              onSyncSingle={syncSingleProduct}
            />
          </div>

          <div className="xl:col-span-4">
            <InspectorDrawer
              product={activeProduct}
              syncState={
                activeProduct ? syncStates[activeProduct.sku] : undefined
              }
              folderMode={folderMode}
              logs={logs}
              onClearLogs={() => setLogs([])}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
