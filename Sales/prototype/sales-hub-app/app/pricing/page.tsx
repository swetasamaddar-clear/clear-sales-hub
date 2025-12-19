'use client';

import React from 'react';
import { Calculator, Plus, Trash2, FileText, Download, TrendingUp } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardContent, Button, Badge } from '@/components/ui';
import { formatCurrency } from '@/lib/utils';
import { seedData } from '@/lib/seed-data';

type ProductType = 'idt' | 'dt';
type DealSize = 'smb' | 'mid-market' | 'enterprise';

type Module = {
  id: string;
  name: string;
  basePrice: number;
  selected: boolean;
};

type Discount = {
  id: string;
  reason: string;
  percentage: number;
  amount: number;
};

export default function PricingPage() {
  // Form state
  const [accountName, setAccountName] = React.useState('');
  const [showAccountDropdown, setShowAccountDropdown] = React.useState(false);
  const [productType, setProductType] = React.useState<ProductType>('idt');
  const [dealSize, setDealSize] = React.useState<DealSize>('mid-market');
  const [contractTerm, setContractTerm] = React.useState(12);
  const [users, setUsers] = React.useState(100);

  // Filter accounts based on input
  const filteredAccounts = React.useMemo(() => {
    if (!accountName) return seedData.accounts;
    const query = accountName.toLowerCase();
    return seedData.accounts.filter(acc =>
      acc.companyName.toLowerCase().includes(query)
    );
  }, [accountName]);

  // Click outside to close dropdown
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowAccountDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Modules
  const [modules, setModules] = React.useState<Module[]>([
    { id: '1', name: 'Procurement Automation', basePrice: 3500000, selected: true },
    { id: '2', name: 'Supplier Quality Management', basePrice: 2000000, selected: true },
    { id: '3', name: 'Inventory Optimization', basePrice: 1000000, selected: false },
    { id: '4', name: 'TDS Monitoring & Compliance', basePrice: 4500000, selected: false },
    { id: '5', name: 'Environmental Reporting', basePrice: 1800000, selected: false },
    { id: '6', name: 'Regulatory Intelligence', basePrice: 900000, selected: false },
  ]);

  // Add-ons
  const [addOns, setAddOns] = React.useState<Module[]>([
    { id: '1', name: 'Premium Support', basePrice: 500000, selected: false },
    { id: '2', name: 'Custom Integrations', basePrice: 350000, selected: false },
    { id: '3', name: 'Dedicated Success Manager', basePrice: 800000, selected: false },
    { id: '4', name: '24/7 Support', basePrice: 600000, selected: false },
  ]);

  // Calculate pricing
  const calculations = React.useMemo(() => {
    const selectedModules = modules.filter(m => m.selected);
    const selectedAddOns = addOns.filter(a => a.selected);

    const modulesTotal = selectedModules.reduce((sum, m) => sum + m.basePrice, 0);
    const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.basePrice, 0);
    const basePrice = modulesTotal + addOnsTotal;

    // Calculate discounts
    const discounts: Discount[] = [];

    // Contract term discount
    if (contractTerm >= 36) {
      const discount = basePrice * 0.15;
      discounts.push({
        id: 'term-36',
        reason: '3-year commitment',
        percentage: 15,
        amount: discount,
      });
    } else if (contractTerm >= 24) {
      const discount = basePrice * 0.12;
      discounts.push({
        id: 'term-24',
        reason: '2-year commitment',
        percentage: 12,
        amount: discount,
      });
    } else if (contractTerm >= 12) {
      const discount = basePrice * 0.10;
      discounts.push({
        id: 'term-12',
        reason: 'Annual commitment',
        percentage: 10,
        amount: discount,
      });
    }

    // Multi-module discount
    if (selectedModules.length >= 3) {
      const discountBase = basePrice - (discounts[0]?.amount || 0);
      const discount = discountBase * 0.08;
      discounts.push({
        id: 'multi-module',
        reason: 'Multi-module bundle',
        percentage: 8,
        amount: discount,
      });
    } else if (selectedModules.length >= 2) {
      const discountBase = basePrice - (discounts[0]?.amount || 0);
      const discount = discountBase * 0.05;
      discounts.push({
        id: 'multi-module',
        reason: 'Multi-module bundle',
        percentage: 5,
        amount: discount,
      });
    }

    // Deal size discount
    if (dealSize === 'enterprise' && users >= 300) {
      const discountBase = basePrice - discounts.reduce((sum, d) => sum + d.amount, 0);
      const discount = discountBase * 0.10;
      discounts.push({
        id: 'enterprise',
        reason: 'Enterprise discount',
        percentage: 10,
        amount: discount,
      });
    }

    const totalDiscount = discounts.reduce((sum, d) => sum + d.amount, 0);
    const finalPrice = basePrice - totalDiscount;
    const pricePerUser = users > 0 ? finalPrice / users : 0;

    // ROI calculations
    const estimatedSavings = finalPrice * 3.2; // Typical 3.2x savings
    const paybackMonths = Math.ceil((finalPrice / estimatedSavings) * 12);
    const threeYearROI = Math.round(((estimatedSavings * 3 - finalPrice) / finalPrice) * 100);

    return {
      basePrice,
      discounts,
      totalDiscount,
      finalPrice,
      pricePerUser,
      selectedModules,
      selectedAddOns,
      modulesTotal,
      addOnsTotal,
      roi: {
        estimatedSavings,
        paybackMonths,
        threeYearROI,
      },
    };
  }, [modules, addOns, contractTerm, dealSize, users]);

  const toggleModule = (id: string) => {
    setModules(prev =>
      prev.map(m => (m.id === id ? { ...m, selected: !m.selected } : m))
    );
  };

  const toggleAddOn = (id: string) => {
    setAddOns(prev =>
      prev.map(a => (a.id === id ? { ...a, selected: !a.selected } : a))
    );
  };

  const handleExport = () => {
    alert('Pricing calculation would be exported as PDF');
  };

  const handleSave = () => {
    alert('Pricing calculation would be saved to account');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Pricing Calculator</h1>
            <p className="text-slate-600 mt-1">CCC Pricing Intelligence</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="primary" onClick={handleSave}>
              <FileText className="h-4 w-4 mr-2" />
              Save Calculation
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Details */}
            <Card>
              <CardContent className="!p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Account Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Account Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={accountName}
                        onChange={(e) => {
                          setAccountName(e.target.value);
                          setShowAccountDropdown(true);
                        }}
                        onFocus={() => setShowAccountDropdown(true)}
                        placeholder="Select or type account name..."
                        className="w-full px-3 py-2 pr-8 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAccountDropdown(!showAccountDropdown)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>

                    {/* Dropdown */}
                    {showAccountDropdown && filteredAccounts.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {filteredAccounts.slice(0, 10).map((account) => (
                          <button
                            key={account.id}
                            type="button"
                            onClick={() => {
                              setAccountName(account.companyName);
                              setShowAccountDropdown(false);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-slate-900">{account.companyName}</p>
                                <p className="text-xs text-slate-500">{account.industry}</p>
                              </div>
                              <Badge variant="default" size="sm">
                                HS: {account.healthScore}
                              </Badge>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Product Type
                    </label>
                    <select
                      value={productType}
                      onChange={(e) => setProductType(e.target.value as ProductType)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="idt">IDT (Industrial Digital Transformation)</option>
                      <option value="dt">DT (Digital Technology)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Deal Size
                    </label>
                    <select
                      value={dealSize}
                      onChange={(e) => setDealSize(e.target.value as DealSize)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="smb">SMB (1-50 users)</option>
                      <option value="mid-market">Mid-Market (51-200 users)</option>
                      <option value="enterprise">Enterprise (201+ users)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Number of Users
                    </label>
                    <input
                      type="number"
                      value={users}
                      onChange={(e) => setUsers(parseInt(e.target.value) || 0)}
                      min="1"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Contract Term (months)
                    </label>
                    <select
                      value={contractTerm}
                      onChange={(e) => setContractTerm(parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="12">12 months (10% discount)</option>
                      <option value="24">24 months (12% discount)</option>
                      <option value="36">36 months (15% discount)</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Modules */}
            <Card>
              <CardContent className="!p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Select Modules
                  {calculations.selectedModules.length > 0 && (
                    <Badge variant="brand" className="ml-2">
                      {calculations.selectedModules.length} selected
                    </Badge>
                  )}
                </h3>
                <div className="space-y-3">
                  {modules.map((module) => (
                    <div
                      key={module.id}
                      onClick={() => toggleModule(module.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        module.selected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-5 w-5 rounded border-2 flex items-center justify-center ${
                              module.selected
                                ? 'bg-blue-600 border-blue-600'
                                : 'border-slate-300'
                            }`}
                          >
                            {module.selected && (
                              <svg className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <span className="font-medium text-slate-900">{module.name}</span>
                        </div>
                        <span className="font-semibold text-slate-900">
                          {formatCurrency(module.basePrice)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Add-ons */}
            <Card>
              <CardContent className="!p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Add-ons (Optional)
                  {calculations.selectedAddOns.length > 0 && (
                    <Badge variant="brand" className="ml-2">
                      {calculations.selectedAddOns.length} selected
                    </Badge>
                  )}
                </h3>
                <div className="space-y-3">
                  {addOns.map((addOn) => (
                    <div
                      key={addOn.id}
                      onClick={() => toggleAddOn(addOn.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        addOn.selected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-5 w-5 rounded border-2 flex items-center justify-center ${
                              addOn.selected
                                ? 'bg-blue-600 border-blue-600'
                                : 'border-slate-300'
                            }`}
                          >
                            {addOn.selected && (
                              <svg className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <span className="font-medium text-slate-900">{addOn.name}</span>
                        </div>
                        <span className="font-semibold text-slate-900">
                          {formatCurrency(addOn.basePrice)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Price Summary */}
            <Card className="sticky top-6">
              <CardContent className="!p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Calculator className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-slate-900">Price Summary</h3>
                </div>

                <div className="space-y-4">
                  {/* Base Price */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">Base Price</span>
                      <span className="font-medium text-slate-900">
                        {formatCurrency(calculations.basePrice)}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 space-y-1">
                      <div className="flex justify-between">
                        <span>Modules ({calculations.selectedModules.length})</span>
                        <span>{formatCurrency(calculations.modulesTotal)}</span>
                      </div>
                      {calculations.addOnsTotal > 0 && (
                        <div className="flex justify-between">
                          <span>Add-ons ({calculations.selectedAddOns.length})</span>
                          <span>{formatCurrency(calculations.addOnsTotal)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Discounts */}
                  {calculations.discounts.length > 0 && (
                    <div className="pt-4 border-t border-slate-200">
                      <p className="text-sm text-slate-600 mb-2">Discounts Applied</p>
                      <div className="space-y-2">
                        {calculations.discounts.map((discount) => (
                          <div key={discount.id} className="flex justify-between text-sm">
                            <span className="text-green-700">
                              {discount.reason} ({discount.percentage}%)
                            </span>
                            <span className="font-medium text-green-700">
                              -{formatCurrency(discount.amount)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between text-sm mt-2 pt-2 border-t border-slate-200">
                        <span className="text-slate-600">Total Savings</span>
                        <span className="font-semibold text-green-700">
                          -{formatCurrency(calculations.totalDiscount)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Final Price */}
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-sm font-medium text-slate-600">Final Price</span>
                      <span className="text-2xl font-bold text-blue-600">
                        {formatCurrency(calculations.finalPrice)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Per user pricing</span>
                      <span>{formatCurrency(calculations.pricePerUser)}/user</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Contract term</span>
                      <span>{contractTerm} months</span>
                    </div>
                  </div>

                  {/* ROI Metrics */}
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="h-4 w-4 text-purple-600" />
                      <p className="text-sm font-medium text-slate-900">ROI Metrics</p>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg bg-purple-50">
                        <p className="text-xs text-slate-600 mb-1">Estimated Savings</p>
                        <p className="text-lg font-bold text-purple-700">
                          {formatCurrency(calculations.roi.estimatedSavings)}
                        </p>
                        <p className="text-xs text-slate-500">Annual</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-green-50">
                          <p className="text-xs text-slate-600 mb-1">Payback</p>
                          <p className="text-lg font-bold text-green-700">
                            {calculations.roi.paybackMonths}mo
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-blue-50">
                          <p className="text-xs text-slate-600 mb-1">3-Year ROI</p>
                          <p className="text-lg font-bold text-blue-700">
                            {calculations.roi.threeYearROI}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Calculations */}
            <Card>
              <CardContent className="!p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Calculations</h3>
                <div className="space-y-3">
                  {seedData.pricingCalculations.slice(0, 2).map((calc) => {
                    const account = seedData.accounts.find(a => a.id === calc.accountId);
                    return (
                      <div key={calc.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium text-slate-900 text-sm">
                              {calc.calculationName}
                            </p>
                            {account && (
                              <p className="text-xs text-slate-600">{account.companyName}</p>
                            )}
                          </div>
                          <Badge variant={calc.productType === 'idt' ? 'brand' : 'success'}>
                            {calc.productType.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold text-blue-600">
                            {formatCurrency(calc.finalPrice)}
                          </span>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
