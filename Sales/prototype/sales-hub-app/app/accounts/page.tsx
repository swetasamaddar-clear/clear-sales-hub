'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight, X, TrendingUp, Sparkles, Target, ChevronDown, ChevronUp } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import {
  Card,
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
  Input,
  Button,
} from '@/components/ui';
import { useAccountsStore } from '@/store';
import { formatCurrency, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

const ITEMS_PER_PAGE = 20;

export default function AccountsPage() {
  const {
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    sortBy,
    sortOrder,
    setSorting,
    getFilteredAccounts,
  } = useAccountsStore();

  const [currentPage, setCurrentPage] = React.useState(1);
  const [showFilters, setShowFilters] = React.useState(false);
  const [localSearchQuery, setLocalSearchQuery] = React.useState(searchQuery);
  const [isCrossSellExpanded, setIsCrossSellExpanded] = React.useState(true);

  // Debounced search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearchQuery);
      setCurrentPage(1); // Reset to first page on search
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearchQuery, setSearchQuery]);

  const filteredAccounts = getFilteredAccounts();

  // Pagination
  const totalPages = Math.ceil(filteredAccounts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedAccounts = filteredAccounts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      // Toggle order
      setSorting(column, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // New column, default to descending
      setSorting(column, 'desc');
    }
  };

  const handleClearFilters = () => {
    setFilters({});
    setLocalSearchQuery('');
    setSearchQuery('');
    setCurrentPage(1);
    toast.success('Filters cleared');
  };

  const hasActiveFilters = searchQuery || Object.keys(filters).length > 0;

  // Filter options
  const industries = Array.from(new Set(useAccountsStore.getState().accounts.map(a => a.industry).filter(Boolean)));
  const riskLevels = ['low', 'medium', 'high', 'critical'];

  // Cross-sell opportunities
  const crossSellOpportunities = React.useMemo(() => {
    const allAccounts = useAccountsStore.getState().accounts;
    return allAccounts
      .filter(account => account.dealStage !== 'closed-lost')
      .map(account => {
        const opportunities = [];

        // High health score accounts are good for upsell
        if (account.healthScore >= 70) {
          // Auto component companies could benefit from Quality Management
          if (account.industry === 'Auto Components' && account.dealStage === 'closed-won') {
            opportunities.push({
              module: 'Supplier Quality Management',
              reason: 'Strong relationship, good fit for quality expansion',
              potentialValue: '₹20L',
              priority: 'high' as const,
            });
          }

          // OEMs could benefit from Inventory Optimization
          if (account.industry === 'Automotive OEM' && account.healthScore >= 80) {
            opportunities.push({
              module: 'Inventory Optimization',
              reason: 'Large-scale operations benefit from AI-driven inventory',
              potentialValue: '₹45L',
              priority: 'high' as const,
            });
          }
        }

        // Accounts with environmental focus
        if (account.companyName.toLowerCase().includes('tenneco') || account.tags?.includes('TDS Compliance')) {
          opportunities.push({
            module: 'Regulatory Intelligence',
            reason: 'Compliance-focused account, good fit for regulatory updates',
            potentialValue: '₹9L',
            priority: 'medium' as const,
          });
        }

        // Mid-deal stage accounts could use premium support
        if (['negotiation', 'proposal'].includes(account.dealStage) && account.dealValue > 50000000) {
          opportunities.push({
            module: 'Dedicated Success Manager',
            reason: 'High-value deal in progress, premium support adds value',
            potentialValue: '₹8L',
            priority: 'medium' as const,
          });
        }

        return opportunities.length > 0 ? { account, opportunities } : null;
      })
      .filter(Boolean)
      .slice(0, 5); // Top 5 opportunities
  }, []);

  const totalCrossSellValue = crossSellOpportunities.reduce((sum, item) => {
    return sum + (item?.opportunities.reduce((s, opp) => {
      const value = parseFloat(opp.potentialValue.replace(/[₹L]/g, ''));
      return s + value * 100000;
    }, 0) || 0);
  }, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Accounts</h1>
            <p className="text-slate-600 mt-1">
              Manage and monitor your client relationships • {filteredAccounts.length} {filteredAccounts.length === 1 ? 'account' : 'accounts'}
            </p>
          </div>
          <Button
            variant="primary"
            leftIcon={<Building2 className="h-4 w-4" />}
            onClick={() => toast('Add Account modal coming in Phase 5')}
          >
            Add Account
          </Button>
        </div>

        {/* Cross-Sell Opportunities */}
        {crossSellOpportunities.length > 0 && (
          <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
            <CardContent className="!p-6">
              <div
                className="flex items-start justify-between mb-4 cursor-pointer"
                onClick={() => setIsCrossSellExpanded(!isCrossSellExpanded)}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      Cross-Sell Opportunities
                      {isCrossSellExpanded ? (
                        <ChevronUp className="h-5 w-5 text-slate-600" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-600" />
                      )}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {crossSellOpportunities.length} accounts with upsell potential • {formatCurrency(totalCrossSellValue, true)} total value
                    </p>
                  </div>
                </div>
                <Badge variant="brand" className="bg-purple-600 text-white">
                  {crossSellOpportunities.length} opportunities
                </Badge>
              </div>

              {isCrossSellExpanded && (
                <div className="grid grid-cols-1 gap-3">
                {crossSellOpportunities.map((item, idx) => (
                  <div
                    key={item!.account.id}
                    className="bg-white rounded-lg p-4 border border-purple-200 hover:border-purple-300 transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Link href={`/accounts/${item!.account.id}`}>
                          <Avatar
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                              item!.account.companyName
                            )}&background=9333ea&color=fff`}
                            alt={item!.account.companyName}
                            size="sm"
                          />
                        </Link>
                        <div>
                          <Link
                            href={`/accounts/${item!.account.id}`}
                            className="font-semibold text-slate-900 hover:text-purple-600 transition-colors"
                          >
                            {item!.account.companyName}
                          </Link>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="default" size="sm">
                              {item!.account.industry}
                            </Badge>
                            <span className="text-xs text-slate-500">
                              HS: {item!.account.healthScore}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {item!.opportunities.map((opp, oppIdx) => (
                        <div
                          key={oppIdx}
                          className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border border-purple-100"
                        >
                          <Target className={`h-4 w-4 mt-0.5 ${
                            opp.priority === 'high' ? 'text-red-600' : 'text-amber-600'
                          }`} />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-sm text-slate-900">{opp.module}</span>
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant={opp.priority === 'high' ? 'danger' : 'warning'}
                                  size="sm"
                                >
                                  {opp.priority}
                                </Badge>
                                <span className="text-sm font-bold text-purple-700">{opp.potentialValue}</span>
                              </div>
                            </div>
                            <p className="text-xs text-slate-600">{opp.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Search and Filters */}
        <Card>
          <CardContent className="!p-4">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search accounts by name, domain, or industry..."
                    leftIcon={<Search className="h-4 w-4" />}
                    value={localSearchQuery}
                    onChange={(e) => setLocalSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  variant={showFilters ? 'primary' : 'secondary'}
                  leftIcon={<Filter className="h-4 w-4" />}
                  onClick={() => setShowFilters(!showFilters)}
                >
                  Filters {Object.keys(filters).length > 0 && `(${Object.keys(filters).length})`}
                </Button>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    leftIcon={<X className="h-4 w-4" />}
                    onClick={handleClearFilters}
                  >
                    Clear
                  </Button>
                )}
              </div>

              {/* Advanced Filters */}
              {showFilters && (
                <div className="pt-4 border-t border-slate-200">
                  <div className="grid grid-cols-3 gap-4">
                    {/* Health Score Filter */}
                    <div>
                      <label className="text-sm font-medium text-slate-700 block mb-2">
                        Health Score Range
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          placeholder="Min"
                          className="input w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                          value={filters.healthScore?.min || ''}
                          onChange={(e) => setFilters({
                            healthScore: {
                              min: e.target.value ? parseInt(e.target.value) : 0,
                              max: filters.healthScore?.max || 100
                            }
                          })}
                        />
                        <span className="text-slate-500">to</span>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          placeholder="Max"
                          className="input w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                          value={filters.healthScore?.max || ''}
                          onChange={(e) => setFilters({
                            healthScore: {
                              min: filters.healthScore?.min || 0,
                              max: e.target.value ? parseInt(e.target.value) : 100
                            }
                          })}
                        />
                      </div>
                    </div>

                    {/* Risk Level Filter */}
                    <div>
                      <label className="text-sm font-medium text-slate-700 block mb-2">
                        Risk Level
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {riskLevels.map((level) => (
                          <label key={level} className="inline-flex items-center">
                            <input
                              type="checkbox"
                              className="mr-2"
                              checked={filters.risk?.includes(level) || false}
                              onChange={(e) => {
                                const currentRisks = filters.risk || [];
                                setFilters({
                                  risk: e.target.checked
                                    ? [...currentRisks, level]
                                    : currentRisks.filter(r => r !== level)
                                });
                              }}
                            />
                            <span className="text-sm capitalize">{level}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Industry Filter */}
                    <div>
                      <label className="text-sm font-medium text-slate-700 block mb-2">
                        Industry
                      </label>
                      <select
                        multiple
                        className="input w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                        size={4}
                        value={filters.industry || []}
                        onChange={(e) => {
                          const selected = Array.from(e.target.selectedOptions, option => option.value);
                          setFilters({ industry: selected });
                        }}
                      >
                        {industries.map((industry) => (
                          <option key={industry} value={industry}>
                            {industry}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Accounts Table */}
        <Card>
          <CardContent className="!p-0">
            {paginatedAccounts.length === 0 ? (
              <div className="text-center py-12 px-4">
                <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No accounts found</h3>
                <p className="text-slate-600 mb-4">
                  {hasActiveFilters
                    ? 'Try adjusting your filters or search query'
                    : 'Get started by adding your first account'}
                </p>
                {hasActiveFilters && (
                  <Button variant="secondary" onClick={handleClearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead
                        className="cursor-pointer hover:bg-slate-50"
                        onClick={() => handleSort('name')}
                      >
                        <div className="flex items-center gap-2">
                          Account
                          <ArrowUpDown className="h-3 w-3" />
                          {sortBy === 'name' && (
                            <span className="text-brand-600">
                              {sortOrder === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </TableHead>
                      <TableHead>Industry</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead
                        className="cursor-pointer hover:bg-slate-50"
                        onClick={() => handleSort('health')}
                      >
                        <div className="flex items-center gap-2">
                          Health
                          <ArrowUpDown className="h-3 w-3" />
                          {sortBy === 'health' && (
                            <span className="text-brand-600">
                              {sortOrder === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </TableHead>
                      <TableHead>Risk</TableHead>
                      <TableHead>Stage</TableHead>
                      <TableHead className="text-right">Deal Value</TableHead>
                      <TableHead
                        className="cursor-pointer hover:bg-slate-50"
                        onClick={() => handleSort('updatedAt')}
                      >
                        <div className="flex items-center gap-2">
                          Last Contact
                          <ArrowUpDown className="h-3 w-3" />
                          {sortBy === 'updatedAt' && (
                            <span className="text-brand-600">
                              {sortOrder === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedAccounts.map((account) => (
                      <TableRow key={account.id}>
                        <TableCell>
                          <Link href={`/accounts/${account.id}`}>
                            <div className="flex items-center gap-3">
                              <Avatar
                                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                                  account.companyName
                                )}&background=0369a1&color=fff`}
                                alt={account.companyName}
                                size="sm"
                              />
                              <div>
                                <p className="font-medium text-brand-600 hover:text-brand-700">
                                  {account.companyName}
                                </p>
                                <p className="text-xs text-slate-500">{account.location}</p>
                              </div>
                            </div>
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Badge variant="default" size="sm">
                            {account.industry}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar src={account.owner.avatar} alt={account.owner.name} size="xs" />
                            <span className="text-sm">{account.owner.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <HealthIndicator score={account.healthScore} showLabel={false} size="sm" />
                        </TableCell>
                        <TableCell>
                          <RiskBadge level={account.riskLevel} showIcon={false} size="sm" />
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              account.dealStage === 'closed-won'
                                ? 'success'
                                : account.dealStage === 'closed-lost'
                                ? 'danger'
                                : 'brand'
                            }
                            size="sm"
                          >
                            {account.dealStage.replace('-', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(account.dealValue, true)}
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">
                          {account.lastContactDate ? formatDate(account.lastContactDate) : 'Never'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200">
                    <div className="text-sm text-slate-600">
                      Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredAccounts.length)} of {filteredAccounts.length}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                        leftIcon={<ChevronLeft className="h-4 w-4" />}
                      >
                        Previous
                      </Button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                          let pageNumber;
                          if (totalPages <= 5) {
                            pageNumber = i + 1;
                          } else if (currentPage <= 3) {
                            pageNumber = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNumber = totalPages - 4 + i;
                          } else {
                            pageNumber = currentPage - 2 + i;
                          }
                          return (
                            <button
                              key={i}
                              onClick={() => setCurrentPage(pageNumber)}
                              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                                currentPage === pageNumber
                                  ? 'bg-brand-600 text-white'
                                  : 'text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {pageNumber}
                            </button>
                          );
                        })}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                        rightIcon={<ChevronRight className="h-4 w-4" />}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
