'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultTab?: string;
  className?: string;
  onTabChange?: (tabId: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultTab,
  className,
  onTabChange,
}) => {
  const [activeTab, setActiveTab] = React.useState(defaultTab || items[0]?.id);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  const activeItem = items.find((item) => item.id === activeTab);

  return (
    <div className={cn('w-full', className)}>
      <div className="border-b border-slate-200">
        <nav className="flex space-x-8" aria-label="Tabs">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => !item.disabled && handleTabChange(item.id)}
              disabled={item.disabled}
              className={cn(
                'flex items-center gap-2 px-1 py-4 text-sm font-medium border-b-2 transition-colors',
                activeTab === item.id
                  ? 'border-brand-600 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300',
                item.disabled && 'opacity-50 cursor-not-allowed'
              )}
              aria-current={activeTab === item.id ? 'page' : undefined}
            >
              {item.icon && <span>{item.icon}</span>}
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-6">{activeItem?.content}</div>
    </div>
  );
};

Tabs.displayName = 'Tabs';
