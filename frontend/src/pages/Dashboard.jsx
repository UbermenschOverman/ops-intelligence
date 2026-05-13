import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { KPICard } from '../components/KPICard';
import { AlertCard } from '../components/AlertCard';
import { ChartContainer } from '../components/Charts';
import { StoreTable } from '../components/StoreTable';
import { 
  DollarSign, 
  Users, 
  Clock, 
  Trash2,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { getStores, getInsights, getWeeklyReport } from '../services/api';

export default function Dashboard() {
  const [stores, setStores] = useState([]);
  const [insights, setInsights] = useState({ anomalies: [], recommendations: [] });
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [storesData, insightsData, reportData] = await Promise.all([
          getStores(),
          getInsights(),
          getWeeklyReport()
        ]);
        setStores(storesData);
        setInsights(insightsData);
        setReport(reportData);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading dashboard...</div>;

  return (
    <Layout title="Executive Overview">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard 
          title="Total Revenue" 
          value={`$${report?.summary.total_revenue.toLocaleString()}`} 
          trend="up" 
          trendValue={report?.summary.revenue_trend} 
          icon={DollarSign}
        />
        <KPICard 
          title="Labor Cost %" 
          value={`${report?.summary.avg_labor_pct}%`} 
          trend="down" 
          trendValue={report?.summary.labor_trend} 
          icon={Clock}
          description="System-wide average"
        />
        <KPICard 
          title="Inventory Waste" 
          value={`${report?.summary.avg_waste_pct}%`} 
          trend="up" 
          trendValue={report?.summary.waste_trend} 
          icon={Trash2}
        />
        <KPICard 
          title="Customer Traffic" 
          value="36.5k" 
          trend="up" 
          trendValue="+3.1%" 
          icon={Users}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <ChartContainer title="Revenue by Location">
            <BarChart data={stores}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `$${value/1000}k`}
              />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {stores.map((entry, index) => (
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
            <StoreTable stores={stores} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">Critical Alerts</h3>
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">
              {insights.anomalies.filter(a => a.severity === 'critical').length} Urgent
            </span>
          </div>
          <div className="space-y-4">
            {insights.anomalies.map((anomaly) => (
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
              Analyze scheduling patterns →
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
