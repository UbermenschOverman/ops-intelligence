import React from 'react';
import { AlertCircle, AlertTriangle, Info, ArrowRight } from 'lucide-react';
import { cn } from '../utils/utils';

export function AlertCard({ title, message, severity, store, timestamp }) {
  const icons = {
    critical: AlertCircle,
    warning: AlertTriangle,
    info: Info
  };
  
  const colors = {
    critical: "border-rose-200 bg-rose-50 text-rose-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    info: "border-blue-200 bg-blue-50 text-blue-800"
  };

  const Icon = icons[severity] || Info;

  return (
    <div className={cn("rounded-lg border p-4 shadow-sm transition-all hover:shadow-md", colors[severity])}>
      <div className="flex items-start gap-3">
        <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">{title}</h4>
            <span className="text-[10px] uppercase tracking-wider font-bold opacity-70">{store}</span>
          </div>
          <p className="mt-1 text-sm opacity-90 leading-relaxed">{message}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs opacity-60">
              {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button className="flex items-center gap-1 text-xs font-bold hover:underline">
              View Details <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
