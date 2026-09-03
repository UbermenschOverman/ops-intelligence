import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { KPICard } from '../components/KPICard';
import { AlertCard } from '../components/AlertCard';
import { ChartContainer } from '../components/Charts';
import { StoreTable } from '../components/StoreTable';
import { ToastContainer } from '../components/Toast';
import { KPISkeleton, ChartSkeleton, TableSkeleton } from '../components/LoadingSkeleton';
import { useApi } from '../hooks/useApi';
import { useToast } from '../hooks/useToast';
import {
  DollarSign, Users, Clock, Trash2,
  TrendingUp, AlertTriangle
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { getStores, getInsights, getWeeklyReport } from '../services/api';

export default function Dashboard() {
  const stores = useApi(getStores);
  const insights = useApi(getInsights);
  const report = useApi(getWeeklyReport);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    Promise.all([
      stores.execute(),
      insights.execute(),
      report.execute(),
    ]).catch((err) => addToast(err.friendlyMessage || 'Failed to load dashboard'));
  }, []);

  if (stores.loading || report.loading) {
    return (
      <Layout title="Executive Overview">
        <KPISkeleton />
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <ChartSkeleton height={300} />
            <TableSkeleton rows={5} />
          </div>
          <div className="space-y-4">
            <ChartSkeleton height={120} />
            <ChartSkeleton height={120} />
            <ChartSkeleton height={120} />
          </div>
        </div>
      </Layout>
    );
  }

  if (stores.error && !stores.data) {
    return (
      <Layout title="Executive Overview">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertTriangle className="h-12 w-12 text-rose-500 mb-4" />
          <h2 className="text-xl font-bold text-zinc-900 mb-2">Failed to load data</h2>
          <p className="text-sm text-zinc-500 mb-6">{stores.error}</p>
          <button
            onClick={() => { stores.execute(); report.execute(); insights.execute(); }}
            className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Retry
          </button>
        </div>
      </Layout>
    );
  }

  const storeList = stores.data || [];
  const reportData = report.data;
  const insightData = insights.data || { anomalies: [], recommendations: [] };

  return (
    <Layout title="Executive Overview">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Revenue"
          value={`$${reportData?.summary.total_revenue.toLocaleString() || '---'}`}
          trend="up" trendValue={reportData?.summary.revenue_trend}
          icon={DollarSign}
        />
        <KPICard
          title="Labor Cost %"
          value={reportData ? `${reportData.summary.avg_labor_pct}%` : '---'}
          trend="down" trendValue={reportData?.summary.labor_trend}
          icon={Clock} description="System-wide average"
        />
        <KPICard
          title="Inventory Waste"
          value={reportData ? `${reportData.summary.avg_waste_pct}%` : '---'}
          trend="up" trendValue={reportData?.summary.waste_trend}
          icon={Trash2}
        />
        <KPICard
          title="Customer Traffic"
          value={storeList.reduce((s, st) => s + (st.customers || 0), 0).toLocaleString()}
          trend="up" trendValue="+3.1%"
          icon={Users}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <ChartContainer title="Revenue by Location">
            <BarChart data={storeList}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {storeList.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.status === 'critical' ? '#ef4444' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-zinc-900">Store Performance Comparison</h3>
              <button className="text-sm font-medium text-blue-600 hover:underline">View all stores</button>
            </div>
            <StoreTable stores={storeList} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">Critical Alerts</h3>
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">
              {insightData.anomalies.filter(a => a.severity === 'critical').length} Urgent
            </span>
          </div>
          <div className="space-y-4">
            {insightData.anomalies.map((anomaly) => (
              <AlertCard
                key={anomaly.id}
                title={anomaly.message}
                message={anomaly.detail}
                severity={anomaly.severity}
                store={anomaly.store}
                timestamp={anomaly.timestamp}
              />
            ))}
          </div>

          <div className="rounded-xl border border-zinc-200 bg-blue-50 p-6">
            <div className="flex items-center gap-2 text-blue-800">
              <TrendingUp className="h-5 w-5" />
              <h4 className="font-semibold">Growth Insight</h4>
            </div>
            <p className="mt-2 text-sm text-blue-700 leading-relaxed">
              Your "San Antonio Riverwalk" location is outperforming peers by 15% in labor efficiency.
              Consider auditing their scheduling patterns to replicate across other high-volume stores.
            </p>
            <button className="mt-4 text-xs font-bold text-blue-800 hover:underline">
              Analyze scheduling patterns &rarr;
            </button>
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Layout>
  );
}
