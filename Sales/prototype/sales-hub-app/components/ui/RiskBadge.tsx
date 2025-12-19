import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { cn, getRiskLevelColor } from '@/lib/utils';
import { Badge } from './Badge';
import type { RiskLevel } from '@/types';

export interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  showIcon?: boolean;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  score,
  showIcon = true,
  showScore = false,
  size = 'md',
  className,
}) => {
  const colors = getRiskLevelColor(level);

  const iconSizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const levelLabels: Record<RiskLevel, string> = {
    low: 'Low Risk',
    medium: 'Medium Risk',
    high: 'High Risk',
    critical: 'Critical Risk',
  };

  return (
    <Badge size={size} className={cn('risk-badge', colors.badge, 'flex items-center gap-1', className)}>
      {showIcon && <AlertTriangle className={iconSizeClasses[size]} />}
      <span className="capitalize">{levelLabels[level]}</span>
      {showScore && score !== undefined && <span>({score})</span>}
    </Badge>
  );
};

RiskBadge.displayName = 'RiskBadge';
