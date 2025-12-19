import React from 'react';
import { TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react';

type DataPoint = {
  date: string;
  score: number;
  interactions: number;
};

type ContactTrendChartProps = {
  data: DataPoint[];
  contactName: string;
  currentScore: number;
  variant?: 'compact' | 'full';
};

export const ContactTrendChart: React.FC<ContactTrendChartProps> = ({
  data,
  contactName,
  currentScore,
  variant = 'full',
}) => {
  // Calculate trend
  const firstScore = data[0]?.score || currentScore;
  const lastScore = data[data.length - 1]?.score || currentScore;
  const trendDiff = lastScore - firstScore;
  const trendPercent = firstScore > 0 ? Math.round((trendDiff / firstScore) * 100) : 0;

  const getTrendIcon = () => {
    if (trendDiff > 5) return <TrendingUp className="h-4 w-4" />;
    if (trendDiff < -5) return <TrendingDown className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  const getTrendColor = () => {
    if (trendDiff > 5) return 'text-green-700 bg-green-50';
    if (trendDiff < -5) return 'text-red-700 bg-red-50';
    return 'text-slate-700 bg-slate-50';
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'bg-green-600';
    if (score >= 50) return 'bg-blue-600';
    if (score >= 25) return 'bg-amber-600';
    return 'bg-red-600';
  };

  // Normalize data for visualization
  const maxScore = 100;
  const minScore = 0;
  const chartHeight = variant === 'compact' ? 80 : 160;
  const chartWidth = variant === 'compact' ? 200 : 400;

  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * chartWidth;
    const y = chartHeight - ((point.score - minScore) / (maxScore - minScore)) * chartHeight;
    return { x, y, score: point.score, date: point.date, interactions: point.interactions };
  });

  // Create SVG path for line
  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x},${point.y}`)
    .join(' ');

  // Create SVG path for area fill
  const areaPath = `${linePath} L ${chartWidth},${chartHeight} L 0,${chartHeight} Z`;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-serif text-lg font-semibold text-slate-900">{contactName}</h4>
          <p className="text-sm text-slate-600 mt-0.5">Engagement Trend</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-slate-900 font-serif leading-none">
            {currentScore}
          </div>
          <div className={`flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-1 rounded ${getTrendColor()}`}>
            {getTrendIcon()}
            <span>{trendPercent > 0 ? '+' : ''}{trendPercent}%</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <svg
          width="100%"
          height={chartHeight + 40}
          viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`}
          className="overflow-visible"
        >
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((value) => {
            const y = chartHeight - ((value - minScore) / (maxScore - minScore)) * chartHeight;
            return (
              <g key={value}>
                <line
                  x1="0"
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="hsl(42 15% 88%)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
                <text
                  x="-8"
                  y={y + 4}
                  textAnchor="end"
                  className="text-xs fill-slate-500"
                  style={{ fontSize: '10px' }}
                >
                  {value}
                </text>
              </g>
            );
          })}

          {/* Area fill with gradient */}
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(160 85% 28%)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="hsl(160 85% 28%)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <path
            d={areaPath}
            fill="url(#areaGradient)"
            className="transition-all duration-500"
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="hsl(160 85% 28%)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-500"
          />

          {/* Data points */}
          {points.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r="5"
                fill="white"
                stroke="hsl(160 85% 28%)"
                strokeWidth="3"
                className="cursor-pointer hover:r-6 transition-all"
              />
              {/* Tooltip on hover */}
              <g className="opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                <rect
                  x={point.x - 40}
                  y={point.y - 60}
                  width="80"
                  height="50"
                  rx="4"
                  fill="hsl(160 30% 12%)"
                  opacity="0.95"
                />
                <text
                  x={point.x}
                  y={point.y - 38}
                  textAnchor="middle"
                  className="text-xs fill-white font-semibold"
                  style={{ fontSize: '11px' }}
                >
                  Score: {point.score}
                </text>
                <text
                  x={point.x}
                  y={point.y - 24}
                  textAnchor="middle"
                  className="text-xs fill-slate-300"
                  style={{ fontSize: '9px' }}
                >
                  {point.date}
                </text>
                <text
                  x={point.x}
                  y={point.y - 14}
                  textAnchor="middle"
                  className="text-xs fill-slate-300"
                  style={{ fontSize: '9px' }}
                >
                  {point.interactions} interactions
                </text>
              </g>
            </g>
          ))}

          {/* Date labels */}
          {variant === 'full' && points.map((point, index) => {
            if (index % Math.ceil(points.length / 4) === 0 || index === points.length - 1) {
              return (
                <text
                  key={`label-${index}`}
                  x={point.x}
                  y={chartHeight + 20}
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                  style={{ fontSize: '10px' }}
                >
                  {point.date}
                </text>
              );
            }
            return null;
          })}
        </svg>
      </div>

      {/* Stats */}
      {variant === 'full' && (
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
          <div>
            <p className="text-xs text-slate-600">Avg Score</p>
            <p className="text-lg font-bold text-slate-900 font-serif mt-1">
              {Math.round(data.reduce((sum, d) => sum + d.score, 0) / data.length)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Total Interactions</p>
            <p className="text-lg font-bold text-slate-900 font-serif mt-1">
              {data.reduce((sum, d) => sum + d.interactions, 0)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Trend</p>
            <div className="flex items-center gap-1 mt-1">
              <div className={`flex items-center gap-1 text-sm font-bold ${getTrendColor().split(' ')[0]}`}>
                {getTrendIcon()}
                <span>{Math.abs(trendDiff)} pts</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Churn warning */}
      {trendDiff < -10 && variant === 'full' && (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-900">Engagement Alert</p>
            <p className="text-sm text-red-700 mt-1">
              This contact's engagement has dropped {Math.abs(trendDiff)} points. Consider scheduling a check-in call.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
