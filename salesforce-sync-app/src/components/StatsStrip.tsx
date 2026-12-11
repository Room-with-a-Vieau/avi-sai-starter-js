"use client";

import {
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Package,
  AlertCircle,
} from "lucide-react";

interface StatsStripProps {
  totalProducts: number;
  booksCount: number;
  bundlesCount: number;
  frameworksCount: number;
  syncedCount: number;
  pendingCount: number;
  outOfSyncCount: number;
  lastSyncTime: string | null;
}

export function StatsStrip({
  totalProducts,
  booksCount,
  bundlesCount,
  frameworksCount,
  syncedCount,
  pendingCount,
  outOfSyncCount,
  lastSyncTime,
}: StatsStripProps) {
  return (
    <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-5">
      <div className="rounded-xl border border-[#e4e7ec] bg-white p-4">
        <div className="flex items-center justify-between text-xs font-medium text-[#5c6478]">
          <span>SFCC Catalog</span>
          <Package className="h-4 w-4 text-[#00a1e0]" />
        </div>
        <div className="mt-2 text-2xl font-semibold text-[#141824]">
          {totalProducts}
        </div>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-[#5c6478]">
          <span>{booksCount} Books</span>
          <span>·</span>
          <span>{bundlesCount} Bundles</span>
          <span>·</span>
          <span>{frameworksCount} Frameworks</span>
        </div>
      </div>

      <div className="rounded-xl border border-[#e4e7ec] bg-white p-4">
        <div className="flex items-center justify-between text-xs font-medium text-[#5c6478]">
          <span>Synced in Sitecore</span>
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="mt-2 text-2xl font-semibold text-emerald-700">
          {syncedCount}
        </div>
        <div className="mt-1 text-[11px] text-[#5c6478]">
          Live under <code className="font-mono">Data/Products</code>
        </div>
      </div>

      <div className="rounded-xl border border-[#e4e7ec] bg-white p-4">
        <div className="flex items-center justify-between text-xs font-medium text-[#5c6478]">
          <span>Pending Import</span>
          <BookOpen className="h-4 w-4 text-[#6e3fff]" />
        </div>
        <div className="mt-2 text-2xl font-semibold text-[#141824]">
          {pendingCount}
        </div>
        <div className="mt-1 text-[11px] text-[#5c6478]">
          Ready for <code className="font-mono">createItem</code>
        </div>
      </div>

      <div className="rounded-xl border border-[#e4e7ec] bg-white p-4">
        <div className="flex items-center justify-between text-xs font-medium text-[#5c6478]">
          <span>Changed in SFCC</span>
          <AlertCircle className="h-4 w-4 text-amber-500" />
        </div>
        <div className="mt-2 text-2xl font-semibold text-amber-700">
          {outOfSyncCount}
        </div>
        <div className="mt-1 text-[11px] text-[#5c6478]">
          Ready for <code className="font-mono">updateItem</code>
        </div>
      </div>

      <div className="col-span-2 rounded-xl border border-[#e4e7ec] bg-white p-4 lg:col-span-1">
        <div className="flex items-center justify-between text-xs font-medium text-[#5c6478]">
          <span>Last Sync Run</span>
          <Clock className="h-4 w-4 text-slate-400" />
        </div>
        <div className="mt-2 truncate text-base font-semibold text-[#141824]">
          {lastSyncTime ?? "Not run yet"}
        </div>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-[#5c6478]">
          <Layers className="h-3 w-3 text-[#6e3fff]" />
          <span>3 ISACA Templates Mapped</span>
        </div>
      </div>
    </section>
  );
}
