import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { 
  Lightbulb, 
  Target, 
  ShieldCheck, 
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { getInsights } from '../services/api';
import { cn } from '../utils/utils';

export default function Insights() {
  const [insights, setInsights] = useState({ anomalies: [], recommendations: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getInsights();
        setInsights(data);
      } catch (error) {
        console.error("Failed to fetch insights", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading insights...</div>;

  return (
    <Layout title="Operational Intelligence">
      <div className="space-y-8">
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-500 fill-amber-500" />
            <h2 className="text-xl font-bold text-zinc-900">Recommended Actions</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {insights.recommendations.map((rec) => (
              <div key={rec.id} className="group relative rounded-xl border bg-white p-6 shadow-sm transition-all hover:border-blue-200 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <div className={cn(
                    "rounded-lg p-2.5",
                    rec.category === 'staffing' ? "bg-blue-50 text-blue-600" :
                    rec.category === 'inventory' ? "bg-rose-50 text-rose-600" :
                    "bg-emerald-50 text-emerald-600"
                  )}>
                    {rec.category === 'staffing' ? <TrendingDown className="h-5 w-5" /> :
                     rec.category === 'inventory' ? <ShieldCheck className="h-5 w-5" /> :
                     <TrendingUp className="h-5 w-5" />}
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    rec.priority === 'high' ? "text-rose-600" : "text-amber-600"
                  )}>
                    {rec.priority} Priority
                  </span>
                </div>
                <h3 className="mt-4 font-bold text-zinc-900">{rec.action}</h3>
                <p className="mt-1 text-sm text-zinc-500">{rec.store}</p>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-zinc-600">
                  <Target className="h-3.5 w-3.5" />
                  Impact: {rec.impact}
                </div>
                <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 py-2 text-sm font-semibold text-zinc-700 transition-colors group-hover:bg-zinc-900 group-hover:text-white">
                  Execute Action <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-xl border bg-white p-8">
            <h2 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-rose-500" />
              Labor Inefficiency Analysis
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="text-sm font-medium text-zinc-900">Over-scheduling on Tuesdays</p>
                  <p className="text-xs text-zinc-500">Dallas Uptown • $450 leakage / week</p>
                </div>
                <div className="h-2 w-24 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-rose-500 w-[75%]" />
                </div>
              </div>
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="text-sm font-medium text-zinc-900">Prep-time overlap</p>
                  <p className="text-xs text-zinc-500">Houston Galleria • $220 leakage / week</p>
                </div>
                <div className="h-2 w-24 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-amber-500 w-[45%]" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-900">Overtime usage spike</p>
                  <p className="text-xs text-zinc-500">Austin Downtown • $180 leakage / week</p>
                </div>
                <div className="h-2 w-24 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[20%]" />
                </div>
              </div>
            </div>
            <button className="mt-8 text-sm font-bold text-blue-600 hover:underline">
              Download full labor report (PDF)
            </button>
          </div>

          <div className="rounded-xl border bg-white p-8">
            <h2 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              Inventory Compliance
            </h2>
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 rounded-lg bg-emerald-50 p-4 border border-emerald-100">
                <p className="text-xs font-bold text-emerald-700 uppercase">Compliance Score</p>
                <p className="text-3xl font-bold text-emerald-900">94%</p>
              </div>
              <div className="flex-1 rounded-lg bg-rose-50 p-4 border border-rose-100">
                <p className="text-xs font-bold text-rose-700 uppercase">Avg Waste</p>
                <p className="text-3xl font-bold text-rose-900">3.2%</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5" />
                <p className="text-sm text-zinc-600">San Antonio Riverwalk: Waste decreased by 1.2% following new storage protocols.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5" />
                <p className="text-sm text-zinc-600">Austin Downtown: Inventory counts completed on time for 4 consecutive weeks.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-5 w-5 rounded-full border-2 border-amber-400 mt-0.5 flex items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                </div>
                <p className="text-sm text-zinc-600">Dallas Uptown: High protein waste detected. Recommend cross-check with sales data.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
