import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Store, 
  Lightbulb, 
  FileText, 
  Settings, 
  BarChart3,
  LogOut
} from 'lucide-react';
import { cn } from '../utils/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Stores', href: '/stores', icon: Store },
  { name: 'Insights', href: '/insights', icon: Lightbulb },
  { name: 'Reports', href: '/reports', icon: FileText },
];

export function Sidebar() {
  return (
    <div className="flex h-full w-64 flex-col bg-zinc-950 text-white">
      <div className="flex h-16 items-center px-6 border-b border-zinc-800">
        <BarChart3 className="h-8 w-8 text-blue-500" />
        <span className="ml-3 text-lg font-semibold tracking-tight text-zinc-100">Ops Intelligence</span>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                isActive
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              )
            }
          >
            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-zinc-800 p-4">
        <button className="group flex w-full items-center px-3 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-white rounded-md transition-colors">
          <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
