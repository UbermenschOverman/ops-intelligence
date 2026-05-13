import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { StoreTable } from '../components/StoreTable';
import { KPICard } from '../components/KPICard';
import { 
  Store, 
  MapPin, 
  ArrowUpDown, 
  Filter, 
  Search,
  Plus
} from 'lucide-react';
import { getStores } from '../services/api';

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getStores();
        setStores(data);
      } catch (error) {
        console.error("Failed to fetch stores", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading stores...</div>;

  const topStore = [...stores].sort((a, b) => b.revenue - a.revenue)[0];
  const lowestEfficiency = [...stores].sort((a, b) => b.labor_pct - a.labor_pct)[0];

  return (
    <Layout title="Locations">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <KPICard 
          title="Total Locations" 
          value={stores.length} 
          icon={Store}
          description="Active units"
        />
        <KPICard 
          title="Top Performer" 
          value={topStore?.name} 
          icon={MapPin}
          description={`$${topStore?.revenue.toLocaleString()} / week`}
        />
        <KPICard 
          title="Attention Required" 
          value={lowestEfficiency?.name} 
          icon={ArrowUpDown}
          description={`${lowestEfficiency?.labor_pct}% Labor cost`}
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
        
        <StoreTable stores={stores} />
      </div>
    </Layout>
  );
}
