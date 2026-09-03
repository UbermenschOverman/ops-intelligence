import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { StoreTable } from '../components/StoreTable';
import { KPICard } from '../components/KPICard';
import { ToastContainer } from '../components/Toast';
import { KPISkeleton, TableSkeleton } from '../components/LoadingSkeleton';
import { useApi } from '../hooks/useApi';
import { useToast } from '../hooks/useToast';
import { Store, MapPin, ArrowUpDown, Search, Plus, Filter, AlertTriangle } from 'lucide-react';
import { getStores } from '../services/api';

export default function Stores() {
  const { data: stores, loading, error, execute } = useApi(getStores);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    execute().catch((err) => addToast(err.friendlyMessage || 'Failed to load stores'));
  }, []);

  if (loading) {
    return (
      <Layout title="Locations">
        <KPISkeleton />
        <div className="mt-8">
          <TableSkeleton rows={5} />
        </div>
      </Layout>
    );
  }

  if (error && !stores) {
    return (
      <Layout title="Locations">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertTriangle className="h-12 w-12 text-rose-500 mb-4" />
          <h2 className="text-xl font-bold text-zinc-900 mb-2">Failed to load stores</h2>
          <p className="text-sm text-zinc-500 mb-6">{error}</p>
          <button
            onClick={() => execute()}
            className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Retry
          </button>
        </div>
      </Layout>
    );
  }

  const storeList = stores || [];
  const topStore = [...storeList].sort((a, b) => b.revenue - a.revenue)[0];
  const lowestEfficiency = [...storeList].sort((a, b) => b.labor_pct - a.labor_pct)[0];

  return (
    <Layout title="Locations">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <KPICard title="Total Locations" value={storeList.length} icon={Store} description="Active units" />
        <KPICard
          title="Top Performer"
          value={topStore?.name || '---'}
          icon={MapPin}
          description={topStore ? `$${topStore.revenue.toLocaleString()} / week` : ''}
        />
        <KPICard
          title="Attention Required"
          value={lowestEfficiency?.name || '---'}
          icon={ArrowUpDown}
          description={lowestEfficiency ? `${lowestEfficiency.labor_pct}% Labor cost` : ''}
        />
      </div>

      <div className="mt-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by store name or city..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors">
              <Plus className="h-4 w-4" />
              Add Store
            </button>
          </div>
        </div>
        <StoreTable stores={storeList} />
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Layout>
  );
}
