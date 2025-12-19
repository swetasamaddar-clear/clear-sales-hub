'use client';

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button, Badge, Input } from '@/components/ui';
import { useProspectsStore } from '@/store';
import { Search, Filter, ArrowUpDown, Star, Building2, MapPin, TrendingUp, Users, Plus, X, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import type { ProspectStatus } from '@/types';

const ITEMS_PER_PAGE = 20;

export default function ProspectsPage() {
  const {
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    clearFilters,
    sortBy,
    sortOrder,
    setSorting,
    getFilteredProspects,
    toggleHotProspect,
  } = useProspectsStore();

  const [currentPage, setCurrentPage] = React.useState(1);
  const [showFilters, setShowFilters] = React.useState(false);
  const [localSearchQuery, setLocalSearchQuery] = React.useState(searchQuery);

  // Debounced search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearchQuery);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearchQuery, setSearchQuery]);

  const filteredProspects = getFilteredProspects();
  const totalPages = Math.ceil(filteredProspects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredProspects.length);
  const paginatedProspects = filteredProspects.slice(startIndex, endIndex);

  const handleSort = (column: typeof sortBy) => {
    setSorting(column);
  };

  const handleClearFilters = () => {
    clearFilters();
    setLocalSearchQuery('');
    toast.success('Filters cleared');
  };

  const handleToggleHot = (prospectId: string, companyName: string, isHot: boolean) => {
    toggleHotProspect(prospectId);
    toast.success(
      isHot ? `${companyName} unmarked as Hot Prospect` : `${companyName} marked as Hot Prospect`,
      { icon: isHot ? '⭐' : '🔥' }
    );
  };

  const getStatusBadgeVariant = (status: ProspectStatus): 'default' | 'success' | 'warning' | 'danger' | 'brand' => {
    switch (status) {
      case 'hot':
        return 'danger';
      case 'engaging':
        return 'brand';
      case 'researching':
        return 'warning';
      case 'converted':
        return 'success';
      case 'disqualified':
        return 'default';
      default:
        return 'default';
    }
  };

  const getFitScoreColor = (score: number): string => {
    if (score >= 85) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 70) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-slate-600 bg-slate-50 border-slate-200';
  };

  const activeFiltersCount =
    (filters.status?.length || 0) +
    (filters.isHotProspect !== undefined ? 1 : 0) +
    (filters.industry?.length || 0) +
    (filters.fitScore ? 1 : 0) +
    (filters.leadScore ? 1 : 0) +
    (filters.location?.length || 0);

  // Get unique industries and locations for filter dropdowns
  const allProspects = useProspectsStore((state) => state.prospects);
  const industries = React.useMemo(() => {
    const unique = new Set(allProspects.map((p) => p.industry).filter(Boolean) as string[]);
    return Array.from(unique).sort();
  }, [allProspects]);

  const locations = React.useMemo(() => {
    const unique = new Set(allProspects.map((p) => p.state || p.city).filter(Boolean) as string[]);
    return Array.from(unique).sort();
  }, [allProspects]);

  // Page numbers for pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-serif">Prospects</h1>
            <p className="mt-1 text-sm text-slate-600">
              NAL database with {filteredProspects.length} prospect{filteredProspects.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => toast('Add Prospect feature coming soon')}
          >
            Add Prospect
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="card p-5 space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search prospects by name, industry, location, or tags..."
                leftIcon={<Search className="h-4 w-4" />}
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
              />
            </div>
            <Button
              variant={showFilters ? 'primary' : 'default'}
              leftIcon={<Filter className="h-4 w-4" />}
              onClick={() => setShowFilters(!showFilters)}
              className="relative"
            >
              Filters
              {activeFiltersCount > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs font-semibold">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
            {activeFiltersCount > 0 && (
              <Button variant="outline" leftIcon={<X className="h-4 w-4" />} onClick={handleClearFilters}>
                Clear
              </Button>
            )}
          </div>

          {/* Advanced Filters Panel */}
          {showFilters && (
            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Hot Prospects Toggle */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      setFilters({
                        isHotProspect: filters.isHotProspect === true ? undefined : true,
                      })
                    }
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filters.isHotProspect === true
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Star className="h-3 w-3 inline mr-1" />
                    Hot Prospects Only
                  </button>
                </div>
              </div>

              {/* Prospect Status Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Prospect Stage</label>
                <div className="flex flex-wrap gap-2">
                  {(['new', 'researching', 'hot', 'engaging'] as ProspectStatus[]).map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        const current = filters.status || [];
                        const updated = current.includes(status)
                          ? current.filter((s) => s !== status)
                          : [...current, status];
                        setFilters({ status: updated.length > 0 ? updated : undefined });
                      }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                        filters.status?.includes(status)
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Industry Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Industry</label>
                <div className="relative">
                  <select
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        const current = filters.industry || [];
                        if (!current.includes(e.target.value)) {
                          setFilters({ industry: [...current, e.target.value] });
                        }
                      }
                    }}
                  >
                    <option value="">Select industry...</option>
                    {industries.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                </div>
                {filters.industry && filters.industry.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {filters.industry.map((industry) => (
                      <span
                        key={industry}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-brand-100 text-brand-700 text-xs rounded-md"
                      >
                        {industry}
                        <button
                          onClick={() => {
                            const updated = filters.industry!.filter((i) => i !== industry);
                            setFilters({ industry: updated.length > 0 ? updated : undefined });
                          }}
                          className="hover:text-brand-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Fit Score Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  ICP Fit Score Range
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    min="0"
                    max="100"
                    value={filters.fitScore?.min || ''}
                    onChange={(e) =>
                      setFilters({
                        fitScore: {
                          min: e.target.value ? parseInt(e.target.value) : 0,
                          max: filters.fitScore?.max || 100,
                        },
                      })
                    }
                    className="w-20 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500"
                  />
                  <span className="text-slate-500">to</span>
                  <input
                    type="number"
                    placeholder="Max"
                    min="0"
                    max="100"
                    value={filters.fitScore?.max || ''}
                    onChange={(e) =>
                      setFilters({
                        fitScore: {
                          min: filters.fitScore?.min || 0,
                          max: e.target.value ? parseInt(e.target.value) : 100,
                        },
                      })
                    }
                    className="w-20 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                <div className="relative">
                  <select
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        const current = filters.location || [];
                        if (!current.includes(e.target.value)) {
                          setFilters({ location: [...current, e.target.value] });
                        }
                      }
                    }}
                  >
                    <option value="">Select location...</option>
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>
                {filters.location && filters.location.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {filters.location.map((location) => (
                      <span
                        key={location}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-brand-100 text-brand-700 text-xs rounded-md"
                      >
                        {location}
                        <button
                          onClick={() => {
                            const updated = filters.location!.filter((l) => l !== location);
                            setFilters({ location: updated.length > 0 ? updated : undefined });
                          }}
                          className="hover:text-brand-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Prospects Table */}
        {paginatedProspects.length === 0 ? (
          <div className="card p-12 text-center">
            <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No prospects found</h3>
            <p className="text-slate-600 mb-4">
              {activeFiltersCount > 0 || searchQuery
                ? 'Try adjusting your filters or search query'
                : 'Start by adding prospects from your NAL database'}
            </p>
            {activeFiltersCount > 0 && (
              <Button variant="outline" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left">
                        <button
                          onClick={() => handleSort('companyName')}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider hover:text-brand-600 transition-colors cursor-pointer"
                        >
                          Company
                          <ArrowUpDown className="h-3 w-3" />
                          {sortBy === 'companyName' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                        </button>
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Industry & Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left">
                        <button
                          onClick={() => handleSort('fitScore')}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider hover:text-brand-600 transition-colors cursor-pointer"
                        >
                          ICP Fit
                          <ArrowUpDown className="h-3 w-3" />
                          {sortBy === 'fitScore' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                        </button>
                      </th>
                      <th className="px-6 py-3 text-left">
                        <button
                          onClick={() => handleSort('leadScore')}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider hover:text-brand-600 transition-colors cursor-pointer"
                        >
                          Lead Score
                          <ArrowUpDown className="h-3 w-3" />
                          {sortBy === 'leadScore' && <span>{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                        </button>
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Hot Prospect
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {paginatedProspects.map((prospect) => (
                      <tr key={prospect.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <Link
                            href={`/prospects/${prospect.id}`}
                            className="block group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex-shrink-0">
                                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white font-semibold text-sm">
                                  {prospect.companyName.substring(0, 2).toUpperCase()}
                                </div>
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-slate-900 group-hover:text-brand-600 transition-colors truncate">
                                  {prospect.companyName}
                                </p>
                                <p className="text-xs text-slate-500 truncate">{prospect.domain || 'No domain'}</p>
                              </div>
                            </div>
                          </Link>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm text-slate-700">
                              <Building2 className="h-3 w-3 text-slate-400" />
                              <span>{prospect.industry || 'N/A'}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-slate-500">
                              <MapPin className="h-3 w-3 text-slate-400" />
                              <span>{prospect.location || 'N/A'}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={getStatusBadgeVariant(prospect.status)} size="sm" className="capitalize">
                            {prospect.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs font-semibold ${getFitScoreColor(prospect.fitScore || 0)}`}
                          >
                            <TrendingUp className="h-3 w-3" />
                            {prospect.fitScore || 0}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-slate-900">
                            {prospect.leadScore || 0}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            <button
                              onClick={() => handleToggleHot(prospect.id, prospect.companyName, prospect.isHotProspect)}
                              className={`p-2 rounded-lg transition-all ${
                                prospect.isHotProspect
                                  ? 'text-red-600 bg-red-50 hover:bg-red-100'
                                  : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'
                              }`}
                              title={prospect.isHotProspect ? 'Unmark as Hot Prospect' : 'Mark as Hot Prospect'}
                            >
                              <Star
                                className="h-5 w-5"
                                fill={prospect.isHotProspect ? 'currentColor' : 'none'}
                              />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/prospects/${prospect.id}`}>
                              <Button variant="outline" size="sm">
                                View Details
                              </Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">
                  Showing {startIndex + 1}-{endIndex} of {filteredProspects.length} prospects
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  {getPageNumbers().map((page, idx) =>
                    typeof page === 'number' ? (
                      <Button
                        key={idx}
                        variant={currentPage === page ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className="min-w-[40px]"
                      >
                        {page}
                      </Button>
                    ) : (
                      <span key={idx} className="px-2 text-slate-400">
                        {page}
                      </span>
                    )
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
