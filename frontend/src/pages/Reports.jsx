import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToastContainer } from '../components/Toast';
import { ChartSkeleton, LoadingSkeleton } from '../components/LoadingSkeleton';
import { useApi } from '../hooks/useApi';
import { useToast } from '../hooks/useToast';
import {
  Calendar, Download, Share2, TrendingUp, TrendingDown, AlertTriangle
} from 'lucide-react';
import { ChartContainer } from '../components/Charts';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { getWeeklyReport } from '../services/api';

export default function Reports() {
  const { data: report, loading, error, execute } = useApi(getWeeklyReport);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    execute().catch((err) => addToast(err.friendlyMessage || 'Failed to load report'));
  }, []);

  if (loading) {
    return (
      <Layout title="Executive Reports">
        <div className="mb-8 flex items-center justify-between">
          <LoadingSkeleton className="h-10 w-64" />
          <LoadingSkeleton className="h-10 w-48" />
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ChartSkeleton height={400} />
          </div>
          <ChartSkeleton height={400} />
        </div>
      </Layout>
    );
  }

  if (error && !report) {
    return (
      <Layout title="Executive Reports">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertTriangle className="h-12 w-12 text-rose-500 mb-4" />
          <h2 className="text-xl font-bold text-zinc-900 mb-2">Failed to load report</h2>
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

  return (
    <Layout title="Executive Reports">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-lg border bg-white px-4 py-2 flex items-center gap-2 text-sm font-medium text-zinc-700">
            <Calendar className="h-4 w-4 text-zinc-400" />
            Week ending May 12, 2026
          </div>
          <span className="text-sm text-zinc-400 font-medium">Last updated: 2 hours ago</span>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-slate-50">
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors">
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="space-y-8">
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ChartContainer title="Network Performance Trend (Revenue vs. Labor %)" height={400}>
              <AreaChart data={report?.historical_data || []}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(v) => `$${v/1000}k`} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(v) => `${v}%`} />
                <Tooltip />
                <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                <Area yAxisId="right" type="monotone" dataKey="labor" stroke="#10b981" fill="none" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ChartContainer>
          </div>

          <div className="rounded-xl border bg-white p-8">
            <h3 className="font-bold text-zinc-900 mb-6 uppercase text-xs tracking-widest opacity-60">Top Performers</h3>
            <div className="space-y-6">
              {(report?.top_performers || []).map((perf, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-zinc-900">{perf.name}</p>
                    <p className="text-xs text-zinc-500">Revenue Growth</p>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 font-bold">
                    <TrendingUp className="h-4 w-4" />
                    {perf.growth}
                  </div>
                </div>
              ))}
            </div>

            <hr className="my-8 border-zinc-100" />

            <h3 className="font-bold text-zinc-900 mb-6 uppercase text-xs tracking-widest opacity-60">Major Issues</h3>
            <div className="space-y-4">
              {(report?.major_issues || []).map((issue, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                  <p className="text-sm text-zinc-600 font-medium leading-tight">{issue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-xl border bg-zinc-950 p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Weekly Executive Summary</h2>
              <p className="text-zinc-400 mt-1">Generated by Ops Intelligence Engine</p>
            </div>
            <div className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium">
              May 06 &ndash; May 12
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Revenue Status</p>
              <p className="mt-2 text-lg font-medium leading-relaxed">
                Total network revenue increased by <span className="text-emerald-400">2.4%</span>. Performance was carried by strong weekend traffic in San Antonio and Austin, offset by significant decline in Houston.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Efficiency Status</p>
              <p className="mt-2 text-lg font-medium leading-relaxed">
                Labor efficiency improved slightly to <span className="text-emerald-400">31.0%</span>. However, inventory waste increased in 3 out of 5 locations, primarily due to over-ordering of perishables.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Recommended Priority</p>
              <p className="mt-2 text-lg font-medium leading-relaxed">
                Immediate focus should be on <span className="text-amber-400">Inventory Control</span>. The current waste rate is leaking approximately $4,200/week across the portfolio.
              </p>
            </div>
          </div>
        </section>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Layout>
  );
}
