import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../utils/utils';

export function KPICard({ title, value, trend, trendValue, icon: Icon, description }) {
  const isPositive = trend === 'up';
  
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-slate-50 p-2.5">
          <Icon className="h-5 w-5 text-zinc-600" />
        </div>
        {trendValue && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
            isPositive ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50"
          )}>
            {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-sm font-medium text-zinc-500">{title}</h3>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-zinc-900">{value}</span>
          {description && <span className="text-xs text-zinc-400">{description}</span>}
        </div>
      </div>
    </div>
  );
}
