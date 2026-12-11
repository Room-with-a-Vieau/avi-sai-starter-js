"use client";

import {
  CloudDownload,
  CloudUpload,
  FolderTree,
  Loader2,
  PlugZap,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { APP_META, SITECORE_TARGET } from "@/lib/sitecore-config";

interface HeaderBarProps {
  isConnected: boolean;
  isLoadingClient: boolean;
  tenantDisplayName: string | null;
  sitecoreContextId: string | null;
  selectedCount: number;
  isFetchingSfcc: boolean;
  isSyncingBatch: boolean;
  onFetchSfcc: () => void;
  onSimulateSfccDelta: () => void;
  onSyncSelected: () => void;
  onRefreshSitecore: () => void;
}

export function HeaderBar({
  isConnected,
  isLoadingClient,
  tenantDisplayName,
  sitecoreContextId,
  selectedCount,
  isFetchingSfcc,
  isSyncingBatch,
  onFetchSfcc,
  onSimulateSfccDelta,
  onSyncSelected,
  onRefreshSitecore,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#e4e7ec] bg-white px-6 py-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6e3fff] text-white shadow-sm">
            <CloudUpload className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-lg font-semibold tracking-tight text-[#141824]">
                {APP_META.name}
              </h1>
              {isLoadingClient ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Connecting to SitecoreAI...
                </span>
              ) : isConnected ? (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200"
                  title={
                    sitecoreContextId
                      ? `Sitecore Context ID: ${sitecoreContextId}`
                      : undefined
                  }
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  SitecoreAI Connected
                  {tenantDisplayName ? ` · ${tenantDisplayName}` : ""}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
                  <PlugZap className="h-3 w-3" />
                  Standalone Preview Mode
                </span>
              )}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-[#5c6478]">
              <span className="inline-flex items-center gap-1">
                <FolderTree className="h-3.5 w-3.5 text-[#6e3fff]" />
                Target:{" "}
                <code className="rounded bg-[#f3efff] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#5828e8]">
                  {SITECORE_TARGET.productsFolderPath}
                </code>
              </span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span className="hidden sm:inline">
                Source: {APP_META.sourceSystem}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isConnected && (
            <button
              type="button"
              onClick={onRefreshSitecore}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e7ec] bg-white px-3 py-2 text-xs font-medium text-[#344054] transition hover:bg-slate-50"
              title="Refresh existing items from Sitecore"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh Sitecore
            </button>
          )}

          <button
            type="button"
            onClick={onFetchSfcc}
            disabled={isFetchingSfcc}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e7ec] bg-white px-3.5 py-2 text-xs font-medium text-[#141824] transition hover:bg-slate-50 disabled:opacity-60"
          >
            {isFetchingSfcc ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6e3fff]" />
            ) : (
              <CloudDownload className="h-3.5 w-3.5 text-[#00a1e0]" />
            )}
            Pull SFCC Catalog
          </button>

          <button
            type="button"
            onClick={onSimulateSfccDelta}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e7ec] bg-white px-3 py-2 text-xs font-medium text-[#344054] transition hover:bg-slate-50"
            title="Simulate a Salesforce Commerce Cloud price update to test re-syncing existing Sitecore items"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Simulate Price Delta
          </button>

          <button
            type="button"
            onClick={onSyncSelected}
            disabled={selectedCount === 0 || isSyncingBatch}
            className="inline-flex items-center gap-2 rounded-lg bg-[#6e3fff] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#5828e8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSyncingBatch ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CloudUpload className="h-3.5 w-3.5" />
            )}
            {isSyncingBatch
              ? "Syncing to Sitecore..."
              : `Sync Selected (${selectedCount})`}
          </button>
        </div>
      </div>
    </header>
  );
}
