import React from 'react';
import { cn } from '../utils/utils';

export function StoreTable({ stores }) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 border-b border-zinc-200">
          <tr>
            <th className="px-6 py-4 font-semibold text-zinc-900">Location</th>
            <th className="px-6 py-4 font-semibold text-zinc-900 text-right">Revenue</th>
            <th className="px-6 py-4 font-semibold text-zinc-900 text-right">Labor %</th>
            <th className="px-6 py-4 font-semibold text-zinc-900 text-right">Waste %</th>
            <th className="px-6 py-4 font-semibold text-zinc-900 text-right">Foot traffic</th>
            <th className="px-6 py-4 font-semibold text-zinc-900 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {stores.map((store) => (
            <tr key={store.id} className="hover:bg-slate-50 transition-colors cursor-pointer group">
              <td className="px-6 py-4">
                <div className="font-medium text-zinc-900">{store.name}</div>
                <div className="text-xs text-zinc-500">{store.city}</div>
              </td>
              <td className="px-6 py-4 text-right tabular-nums">
                ${store.revenue.toLocaleString()}
                <div className={cn(
                  "text-[10px] font-bold",
                  store.trends.revenue.startsWith('+') ? "text-emerald-600" : "text-rose-600"
                )}>
                  {store.trends.revenue}
                </div>
              </td>
              <td className="px-6 py-4 text-right tabular-nums">
                {store.labor_pct}%
              </td>
              <td className="px-6 py-4 text-right tabular-nums">
                {store.waste_pct}%
              </td>
              <td className="px-6 py-4 text-right tabular-nums text-zinc-500">
                {store.customers.toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-center">
                  <span className={cn(
                    "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset",
                    store.status === 'healthy' ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20" :
                    store.status === 'warning' ? "bg-amber-50 text-amber-700 ring-amber-600/20" :
                    "bg-rose-50 text-rose-700 ring-rose-600/20"
                  )}>
                    {store.status.charAt(0).toUpperCase() + store.status.slice(1)}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
