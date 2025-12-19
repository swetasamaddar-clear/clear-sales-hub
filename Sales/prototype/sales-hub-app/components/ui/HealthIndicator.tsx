import React from 'react';
import { Activity } from 'lucide-react';
import { cn, getHealthStatusColor, getHealthStatus } from '@/lib/utils';
import { Badge } from './Badge';

export interface HealthIndicatorProps {
  score: number;
  showLabel?: boolean;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const HealthIndicator: React.FC<HealthIndicatorProps> = ({
  score,
  showLabel = true,
  showScore = true,
  size = 'md',
  className,
}) => {
  const colors = getHealthStatusColor(score);
  const status = getHealthStatus(score);

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const iconSizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <div className={cn('health-indicator', sizeClasses[size], className)}>
      <Activity className={cn(iconSizeClasses[size], colors.text)} />
      {showLabel && <span className={colors.text}>{status}</span>}
      {showScore && (
        <Badge variant="default" size={size === 'sm' ? 'sm' : 'md'} className={colors.badge}>
          {score}
        </Badge>
      )}
    </div>
  );
};

HealthIndicator.displayName = 'HealthIndicator';
