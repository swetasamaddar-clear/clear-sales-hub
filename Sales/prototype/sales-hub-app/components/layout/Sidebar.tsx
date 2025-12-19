'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Users,
  Video,
  MessageSquare,
  Calculator,
  BarChart3,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    label: 'AI Copilot',
    href: '/chat',
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    label: 'Accounts',
    href: '/accounts',
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    label: 'Prospects',
    href: '/prospects',
    icon: <Users className="h-5 w-5" />,
  },
  {
    label: 'Meetings',
    href: '/meetings',
    icon: <Video className="h-5 w-5" />,
  },
  {
    label: 'Pricing',
    href: '/pricing',
    icon: <Calculator className="h-5 w-5" />,
  },
  {
    label: 'Insights',
    href: '/insights',
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-200 px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
            <span className="text-lg font-bold text-white">S</span>
          </div>
          <span className="text-xl font-bold text-slate-900">Sales Hub</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'sidebar-nav-item',
                isActive && 'sidebar-nav-item-active'
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Settings (Bottom) */}
      <div className="border-t border-slate-200 p-3">
        <Link
          href="/settings"
          className={cn(
            'sidebar-nav-item',
            pathname === '/settings' && 'sidebar-nav-item-active'
          )}
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
};

Sidebar.displayName = 'Sidebar';
