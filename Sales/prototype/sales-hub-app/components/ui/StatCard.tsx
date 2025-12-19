import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from './Card';
import { cn } from '@/lib/utils';

export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    direction: 'up' | 'down' | 'stable';
    value: string;
    isPositive?: boolean;
  };
  className?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  trend,
  className,
  onClick,
}) => {
  const getTrendIcon = () => {
    switch (trend?.direction) {
      case 'up':
        return <TrendingUp className="h-4 w-4" />;
      case 'down':
        return <TrendingDown className="h-4 w-4" />;
      case 'stable':
        return <Minus className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getTrendColor = () => {
    if (!trend) return '';

    if (trend.isPositive !== undefined) {
      return trend.isPositive ? 'text-success-600' : 'text-danger-600';
    }

    switch (trend.direction) {
      case 'up':
        return 'text-success-600';
      case 'down':
        return 'text-danger-600';
      case 'stable':
        return 'text-slate-600';
      default:
        return '';
    }
  };

  return (
    <Card
      className={cn('stat-card', onClick && 'cursor-pointer', className)}
      hover={!!onClick}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="stat-card-label">{label}</p>
          <p className="stat-card-value mt-2">{value}</p>
          {trend && (
            <div className={cn('flex items-center gap-1 mt-2 stat-card-trend', getTrendColor())}>
              {getTrendIcon()}
              <span>{trend.value}</span>
            </div>
          )}
        </div>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>
    </Card>
  );
};

StatCard.displayName = 'StatCard';
