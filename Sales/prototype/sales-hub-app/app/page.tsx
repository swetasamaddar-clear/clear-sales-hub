'use client';

import React from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  DollarSign,
  Users,
  Calendar,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Package,
  BarChart3,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import {
  StatCard,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
  HealthIndicator,
  RiskBadge,
  Avatar,
  Button,
} from '@/components/ui';
import { seedData } from '@/lib/seed-data';
import { formatCurrency, formatDate, formatRelativeTime } from '@/lib/utils';

export default function DashboardPage() {
  // Memoize expensive calculations
  const metrics = React.useMemo(() => {
    const totalAccounts = seedData.accounts.length;
    const totalDealValue = seedData.accounts.reduce((sum, acc) => sum + acc.dealValue, 0);
    const averageHealthScore =
      seedData.accounts.reduce((sum, acc) => sum + acc.healthScore, 0) / totalAccounts;

    const currentMonth = new Date().getMonth();
    const dealsClosedThisMonth = seedData.accounts.filter(acc =>
      acc.dealStage === 'closed-won' &&
      new Date(acc.updatedAt).getMonth() === currentMonth
    );
    const dealsClosedValue = dealsClosedThisMonth.reduce((sum, acc) => sum + acc.dealValue, 0);

    return {
      totalAccounts,
      totalDealValue,
      averageHealthScore,
      dealsClosedThisMonth: dealsClosedThisMonth.length,
      dealsClosedValue,
    };
  }, []);

  // Memoize at-risk accounts
  const atRiskAccounts = React.useMemo(() => {
    return seedData.accounts
      .filter((acc) => acc.riskLevel === 'high' || acc.riskLevel === 'critical')
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 5);
  }, []);

  // Revenue metrics (simulated data based on screenshot)
  const newAcqCrossSellARR = 5640000000; // 56.4 Cr
  const renewalARR = 9020000000; // 90.2 Cr
  const otpValue = 1060000000; // 10.6 Cr
  const totalRevenue = 15720000000; // 157.2 Cr

  // Memoize chart data
  const chartData = React.useMemo(() => {
    const wowTrendData = [
      { quarter: 'Q1-23', value: 100000000, fy: 'FY-22-23' },
      { quarter: 'Q2-23', value: 260000000, fy: 'FY-22-23' },
      { quarter: 'Q3-23', value: 280000000, fy: 'FY-22-23' },
      { quarter: 'Q4-23', value: 160000000, fy: 'FY-22-23' },
      { quarter: 'Q1-23', value: 370000000, fy: 'FY-23-24' },
      { quarter: 'Q2-23', value: 350000000, fy: 'FY-23-24' },
      { quarter: 'Q3-23', value: 520000000, fy: 'FY-23-24' },
      { quarter: 'Q4-23', value: 620000000, fy: 'FY-23-24' },
      { quarter: 'Q1-24', value: 870000000, fy: 'FY-24-25' },
      { quarter: 'Q2-24', value: 630000000, fy: 'FY-24-25' },
      { quarter: 'Q3-24', value: 710000000, fy: 'FY-24-25' },
      { quarter: 'Q4-24', value: 1390000000, fy: 'FY-24-25' },
    ];

    const productWiseData = [
      { name: 'GST', value: 8780000000, percentage: 37, color: '#0ea5e9' },
      { name: 'E-Invoicing & E-Way Bill', value: 4880000000, percentage: 19, color: '#f97316' },
      { name: 'KYC APIs', value: 2200000000, percentage: 9, color: '#8b5cf6' },
      { name: 'Max', value: 1790000000, percentage: 8, color: '#ec4899' },
      { name: 'Clear Compliance', value: 1310000000, percentage: 7, color: '#06b6d4' },
      { name: 'Combo', value: 1110000000, percentage: 5, color: '#10b981' },
      { name: 'Invoice Discounting', value: 870000000, percentage: 4, color: '#a855f7' },
      { name: 'TDS', value: 780000000, percentage: 3, color: '#f43f5e' },
      { name: 'Secretarial Automation', value: 430000000, percentage: 2, color: '#14b8a6' },
      { name: 'Services', value: 480000000, percentage: 2, color: '#6366f1' },
      { name: 'Others', value: 871000000, percentage: 4, color: '#84cc16' },
    ];

    const maxTrendValue = Math.max(...wowTrendData.map(d => d.value));

    return { wowTrendData, productWiseData, maxTrendValue };
  }, []);

  // Memoize donut chart SVG paths
  const donutChartPaths = React.useMemo(() => {
    let currentAngle = 0;
    return chartData.productWiseData.map((product, idx) => {
      const angle = (product.percentage / 100) * 360;
      const startAngle = currentAngle;
      currentAngle += angle;

      const startRad = (startAngle * Math.PI) / 180;
      const endRad = (currentAngle * Math.PI) / 180;

      const x1 = 100 + 80 * Math.cos(startRad);
      const y1 = 100 + 80 * Math.sin(startRad);
      const x2 = 100 + 80 * Math.cos(endRad);
      const y2 = 100 + 80 * Math.sin(endRad);

      const largeArc = angle > 180 ? 1 : 0;

      const innerX1 = 100 + 50 * Math.cos(startRad);
      const innerY1 = 100 + 50 * Math.sin(startRad);
      const innerX2 = 100 + 50 * Math.cos(endRad);
      const innerY2 = 100 + 50 * Math.sin(endRad);

      return {
        d: `M ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} L ${innerX2} ${innerY2} A 50 50 0 ${largeArc} 0 ${innerX1} ${innerY1} Z`,
        color: product.color,
      };
    });
  }, [chartData.productWiseData]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">
            Welcome back, Rahul! Here's what's happening with your pipeline.
          </p>
        </div>

        {/* Secondary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Accounts"
            value={metrics.totalAccounts}
            icon={<Users className="h-6 w-6" />}
            trend={{
              direction: 'up',
              value: '+2 this month',
              isPositive: true,
            }}
          />
          <StatCard
            label="Pipeline Value"
            value={formatCurrency(metrics.totalDealValue, true)}
            icon={<DollarSign className="h-6 w-6" />}
            trend={{
              direction: 'up',
              value: '+12% from last month',
              isPositive: true,
            }}
          />
          <StatCard
            label="Avg Health Score"
            value={Math.round(metrics.averageHealthScore)}
            icon={<TrendingUp className="h-6 w-6" />}
            trend={{
              direction: 'up',
              value: '+5 points',
              isPositive: true,
            }}
          />
          <StatCard
            label="Deals Closed This Month"
            value={metrics.dealsClosedThisMonth}
            icon={<CheckCircle2 className="h-6 w-6" />}
            trend={{
              direction: 'up',
              value: formatCurrency(metrics.dealsClosedValue, true),
              isPositive: true,
            }}
          />
        </div>

        {/* Revenue Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-green-500 to-green-600 border-0 text-white">
            <CardContent className="!p-5">
              <div className="text-sm font-medium opacity-90">New Acq + Cross Sell ARR</div>
              <div className="text-3xl font-bold mt-2">{formatCurrency(newAcqCrossSellARR, true)}</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-400 to-yellow-500 border-0 text-white">
            <CardContent className="!p-5">
              <div className="text-sm font-medium opacity-90">Renewal ARR</div>
              <div className="text-3xl font-bold mt-2">{formatCurrency(renewalARR, true)}</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-cyan-500 to-cyan-600 border-0 text-white">
            <CardContent className="!p-5">
              <div className="text-sm font-medium opacity-90">OTP Value</div>
              <div className="text-3xl font-bold mt-2">{formatCurrency(otpValue, true)}</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-700 to-green-800 border-0 text-white">
            <CardContent className="!p-5">
              <div className="text-sm font-medium opacity-90">Total Revenue</div>
              <div className="text-3xl font-bold mt-2">{formatCurrency(totalRevenue, true)}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* At-Risk Accounts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-danger-600" />
                  At-Risk Accounts
                </CardTitle>
                <p className="text-sm text-slate-600 mt-1">
                  Accounts requiring immediate attention
                </p>
              </div>
              <Link href="/accounts">
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Account</TableHead>
                    <TableHead>Health</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead className="text-right">Deal Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {atRiskAccounts.map((account) => (
                    <TableRow key={account.id}>
                      <TableCell>
                        <Link
                          href={`/accounts/${account.id}`}
                          className="font-medium text-brand-600 hover:text-brand-700"
                        >
                          {account.companyName}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <HealthIndicator score={account.healthScore} showLabel={false} />
                      </TableCell>
                      <TableCell>
                        <RiskBadge level={account.riskLevel} showIcon={false} />
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(account.dealValue, true)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* WoW Trend Chart */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-brand-600" />
                  WoW Trend YTD (New + Cross Sell)
                </CardTitle>
                <p className="text-sm text-slate-600 mt-1">Quarter over quarter growth analysis</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-80">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 bottom-8 w-16 flex flex-col justify-between text-xs text-slate-600">
                  <span>{formatCurrency(chartData.maxTrendValue, true)}</span>
                  <span>{formatCurrency(chartData.maxTrendValue * 0.75, true)}</span>
                  <span>{formatCurrency(chartData.maxTrendValue * 0.5, true)}</span>
                  <span>{formatCurrency(chartData.maxTrendValue * 0.25, true)}</span>
                  <span>0</span>
                </div>

                {/* Chart bars */}
                <div className="absolute left-16 right-0 top-0 bottom-8 flex items-end justify-between gap-1">
                  {chartData.wowTrendData.map((data, idx) => {
                    const heightPercentage = (data.value / chartData.maxTrendValue) * 100;
                    const colorMap: Record<string, string> = {
                      'FY-22-23': 'bg-blue-400',
                      'FY-23-24': 'bg-purple-500',
                      'FY-24-25': 'bg-orange-500',
                    };
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center justify-end group relative">
                        <div className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {formatCurrency(data.value, true)}
                        </div>
                        <div
                          className={`w-full ${colorMap[data.fy]} rounded-t transition-all group-hover:opacity-80`}
                          style={{ height: `${heightPercentage}%` }}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* X-axis labels */}
                <div className="absolute left-16 right-0 bottom-0 flex justify-between text-xs text-slate-600">
                  {chartData.wowTrendData.map((data, idx) => (
                    <div key={idx} className="flex-1 text-center">
                      {idx % 2 === 0 && data.quarter}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-blue-400 rounded" />
                  <span>FY-22-23</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-purple-500 rounded" />
                  <span>FY-23-24</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-orange-500 rounded" />
                  <span>FY-24-25</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product-wise ARR Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-brand-600" />
              Product Wise ARR YTD (New + Cross Sell)
            </CardTitle>
            <p className="text-sm text-slate-600 mt-1">
              Revenue breakdown across product lines
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-8">
              {/* Donut Chart */}
              <div className="relative" style={{ width: 280, height: 280 }}>
                <svg viewBox="0 0 200 200" className="transform -rotate-90">
                  {donutChartPaths.map((path, idx) => (
                    <path
                      key={idx}
                      d={path.d}
                      fill={path.color}
                      className="hover:opacity-80 transition-opacity cursor-pointer"
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-slate-900">235.0 Cr</div>
                    <div className="text-xs text-slate-600">Total ARR</div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex-1 space-y-2">
                {chartData.productWiseData.map((product, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-sm flex-shrink-0"
                        style={{ backgroundColor: product.color }}
                      />
                      <span className="text-slate-700">{product.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-600 font-medium">
                        {formatCurrency(product.value, true)}
                      </span>
                      <span className="text-slate-500 w-12 text-right">
                        ({product.percentage}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
