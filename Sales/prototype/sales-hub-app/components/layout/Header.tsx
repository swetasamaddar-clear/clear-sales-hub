'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Bell, User } from 'lucide-react';
import { Input } from '@/components/ui';
import { Avatar } from '@/components/ui';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      {/* Search */}
      <div className="w-96">
        <Input
          placeholder="Search accounts, contacts, meetings..."
          leftIcon={<Search className="h-4 w-4" />}
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-lg p-2 hover:bg-slate-100 transition-colors">
          <Bell className="h-5 w-5 text-slate-600" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-danger-500" />
        </button>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900">Rahul Sharma</p>
            <p className="text-xs text-slate-500">Sales Manager</p>
          </div>
          <Avatar
            src="https://ui-avatars.com/api/?name=Rahul+Sharma&background=0ea5e9&color=fff"
            alt="Rahul Sharma"
            size="md"
          />
        </div>
      </div>
    </header>
  );
};

Header.displayName = 'Header';
