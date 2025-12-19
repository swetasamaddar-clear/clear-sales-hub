'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserSettings {
  // Profile
  name: string;
  email: string;
  phone: string;
  title: string;
  department: string;

  // Notifications
  emailNotifications: boolean;
  meetingReminders: boolean;
  evaluationAlerts: boolean;
  dealUpdates: boolean;
  weeklyDigest: boolean;

  // Preferences
  theme: 'light' | 'dark';
  language: string;
  timezone: string;
  dateFormat: string;
  currency: string;

  // AI Copilot
  copilotEnabled: boolean;
}

interface SettingsContextType {
  settings: UserSettings;
  updateSettings: (updates: Partial<UserSettings>) => void;
  saveSettings: () => void;
  resetSettings: () => void;
}

const defaultSettings: UserSettings = {
  // Profile
  name: 'Rahul Sharma',
  email: 'rahul.sharma@saleshub.com',
  phone: '+91-98765-43210',
  title: 'Senior Sales Executive',
  department: 'Enterprise Sales',

  // Notifications
  emailNotifications: true,
  meetingReminders: true,
  evaluationAlerts: true,
  dealUpdates: true,
  weeklyDigest: false,

  // Preferences
  theme: 'light',
  language: 'en',
  timezone: 'Asia/Kolkata',
  dateFormat: 'DD/MM/YYYY',
  currency: 'INR',

  // AI Copilot
  copilotEnabled: false,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);

  // Load settings from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('salesHubSettings');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setSettings({ ...defaultSettings, ...parsed });
        } catch (error) {
          console.error('Failed to parse settings:', error);
        }
      }
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('salesHubSettings', JSON.stringify(settings));
    }
  };

  // Update settings
  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  // Reset to defaults
  const resetSettings = () => {
    setSettings(defaultSettings);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('salesHubSettings');
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, saveSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
