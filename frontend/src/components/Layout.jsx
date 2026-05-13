import React from 'react';
import { Sidebar } from './Sidebar';
import { Bell, User } from 'lucide-react';

export function Layout({ children, title }) {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b bg-white px-8">
          <h1 className="text-xl font-semibold text-zinc-900">{title}</h1>
          <div className="flex items-center gap-4">
            <button className="rounded-full p-2 text-zinc-500 hover:bg-slate-100 transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <div className="h-8 w-px bg-zinc-200 mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-zinc-900">Robert Chen</p>
                <p className="text-xs text-zinc-500">Operations Manager</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold">
                RC
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
