import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, compact: boolean = false): string {
  if (compact && amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)}Cr`;
  } else if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date, format: 'short' | 'long' = 'short'): string {
  const options: Intl.DateTimeFormatOptions = format === 'long'
    ? { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { year: 'numeric', month: 'short', day: 'numeric' };

  return new Intl.DateTimeFormat('en-IN', options).format(new Date(date));
}

export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(date));
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
}

export function getHealthStatusColor(score: number): {
  bg: string;
  text: string;
  badge: string;
} {
  if (score >= 80) {
    return {
      bg: 'bg-success-50',
      text: 'text-success-700',
      badge: 'bg-success-100 text-success-700 border-success-200',
    };
  }
  if (score >= 60) {
    return {
      bg: 'bg-brand-50',
      text: 'text-brand-700',
      badge: 'bg-brand-100 text-brand-700 border-brand-200',
    };
  }
  if (score >= 40) {
    return {
      bg: 'bg-warning-50',
      text: 'text-warning-700',
      badge: 'bg-warning-100 text-warning-700 border-warning-200',
    };
  }
  return {
    bg: 'bg-danger-50',
    text: 'text-danger-700',
    badge: 'bg-danger-100 text-danger-700 border-danger-200',
  };
}

export function getRiskLevelColor(level: string): {
  bg: string;
  text: string;
  badge: string;
} {
  const colors = {
    low: {
      bg: 'bg-success-50',
      text: 'text-success-700',
      badge: 'bg-success-100 text-success-700 border-success-200',
    },
    medium: {
      bg: 'bg-warning-50',
      text: 'text-warning-700',
      badge: 'bg-warning-100 text-warning-700 border-warning-200',
    },
    high: {
      bg: 'bg-danger-50',
      text: 'text-danger-700',
      badge: 'bg-danger-100 text-danger-700 border-danger-200',
    },
    critical: {
      bg: 'bg-danger-100',
      text: 'text-danger-800',
      badge: 'bg-danger-200 text-danger-800 border-danger-300',
    },
  };
  return colors[level as keyof typeof colors] || colors.medium;
}

export function getHealthStatus(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  if (score >= 20) return 'Poor';
  return 'Critical';
}

export function getRiskLevel(score: number): string {
  if (score >= 70) return 'critical';
  if (score >= 50) return 'high';
  if (score >= 30) return 'medium';
  return 'low';
}

export function calculateTrend(current: number, previous: number): {
  direction: 'up' | 'down' | 'stable';
  change: number;
  percentage: number;
} {
  const change = current - previous;
  const percentage = previous !== 0 ? (change / previous) * 100 : 0;

  let direction: 'up' | 'down' | 'stable' = 'stable';
  if (Math.abs(percentage) > 5) {
    direction = change > 0 ? 'up' : 'down';
  }

  return { direction, change, percentage };
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function generateId(prefix: string = 'id'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
