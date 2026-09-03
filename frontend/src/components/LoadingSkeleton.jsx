import React from 'react';

export function LoadingSkeleton({ className = '', count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`animate-pulse rounded-xl bg-slate-100 ${className}`} />
      ))}
    </>
  );
}

export function KPISkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="h-10 w-10 rounded-lg bg-slate-200" />
            <div className="h-6 w-16 rounded-full bg-slate-200" />
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="h-8 w-32 rounded bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton({ height = 300 }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-6 h-4 w-40 rounded bg-slate-200" />
      <div className={`rounded-lg bg-slate-100`} style={{ height }} />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="rounded-xl border bg-white shadow-sm">
      <div className="border-b border-zinc-200 bg-slate-50 px-6 py-4">
        <div className="flex gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-4 w-20 rounded bg-slate-200" />
          ))}
        </div>
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="border-b border-zinc-100 px-6 py-4">
          <div className="flex gap-8">
            <div className="h-4 w-32 rounded bg-slate-100" />
            <div className="h-4 w-20 rounded bg-slate-100" />
            <div className="h-4 w-16 rounded bg-slate-100" />
            <div className="h-4 w-16 rounded bg-slate-100" />
            <div className="h-4 w-20 rounded bg-slate-100" />
            <div className="h-6 w-20 rounded-full bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
