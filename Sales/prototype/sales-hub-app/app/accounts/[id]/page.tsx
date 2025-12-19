'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Globe,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  TrendingUp,
  Mail,
  Phone,
  Video,
  ArrowLeft,
  ExternalLink,
  Target,
  Sparkles,
  CheckCircle,
  XCircle,
  Edit,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  HealthIndicator,
  RiskBadge,
  Avatar,
  AvatarGroup,
  Button,
  Tabs,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui';
import { seedData } from '@/lib/seed-data';
import { formatCurrency, formatDate, formatRelativeTime } from '@/lib/utils';
import type { TabItem } from '@/components/ui';
import { CaseHistoryTimeline } from '@/components/account/CaseHistoryTimeline';

export default function AccountDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [dealStatus, setDealStatus] = React.useState<string | null>(null);
  const [showDealClosureDialog, setShowDealClosureDialog] = React.useState(false);

  const account = seedData.accounts.find((a) => a.id === params.id);

  if (!account) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900">Account not found</h2>
          <p className="text-slate-600 mt-2">The account you're looking for doesn't exist.</p>
          <Link href="/accounts">
            <Button variant="primary" className="mt-4">
              Back to Accounts
            </Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  // Get contacts for this account
  const contacts = seedData.contacts.filter((c) => c.accountId === account.id);
  const primaryContact = contacts.find((c) => c.isPrimaryContact);

  // Get meetings for this account
  const meetings = seedData.meetings.filter((m) => m.accountId === account.id);

  // Get evaluations for this account's meetings
  const evaluations = seedData.evaluations.filter((e) =>
    meetings.some((m) => m.id === e.meetingId)
  );

  // Get pricing calculations for this account
  const pricingCalcs = seedData.pricingCalculations.filter((p) => p.accountId === account.id);
  const latestPricing = pricingCalcs.length > 0 ? pricingCalcs[pricingCalcs.length - 1] : null;

  // Calculate cross-sell opportunities for this account
  const crossSellOpportunities = React.useMemo(() => {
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

    return opportunities;
  }, [account]);

  const handleDealClosure = (status: 'won' | 'lost') => {
    setDealStatus(status);
    alert(`Deal marked as ${status === 'won' ? 'Won' : 'Lost'}. In production, this would update the database.`);
    // In production: update account status, dealValue from pricing, etc.
  };

  const tabs: TabItem[] = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Health */}
            <Card>
              <CardHeader>
                <CardTitle>Account Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Overall Score</span>
                    <HealthIndicator score={account.healthScore} size="lg" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                    <div>
                      <p className="text-sm text-slate-600">Engagement</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">85</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Sentiment</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">78</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Meeting Cadence</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">72</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Multi-Threading</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">68</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Deal Information */}
            <Card>
              <CardHeader>
                <CardTitle>Deal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-slate-600">Deal Value</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {latestPricing ? formatCurrency(latestPricing.finalPrice) : formatCurrency(account.dealValue)}
                    </p>
                    {latestPricing && (
                      <p className="text-xs text-slate-500 mt-1">From latest pricing calculation</p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Stage</p>
                    <div className="mt-1">
                      <Badge
                        variant={
                          account.dealStage === 'closed-won'
                            ? 'success'
                            : account.dealStage === 'closed-lost'
                            ? 'danger'
                            : 'brand'
                        }
                      >
                        {account.dealStage.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Conversion Probability</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {account.conversionProbability}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Risk Level</p>
                    <div className="mt-1">
                      <RiskBadge level={account.riskLevel} score={account.riskScore} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {account.lastContactDate && (
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-brand-100">
                        <Mail className="h-4 w-4 text-brand-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">
                          Email sent to {primaryContact?.fullName || 'team'}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {formatRelativeTime(account.lastContactDate)}
                        </p>
                      </div>
                    </div>
                  )}
                  {account.nextMeetingDate && (
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-success-100">
                        <Calendar className="h-4 w-4 text-success-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">Meeting scheduled</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {formatDate(account.nextMeetingDate, 'long')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Cross-Sell Opportunities */}
            {crossSellOpportunities.length > 0 && (
              <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    Cross-Sell Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {crossSellOpportunities.map((opp, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-lg p-4 border border-purple-200"
                      >
                        <div className="flex items-start gap-3">
                          <Target className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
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
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pricing Summary */}
            {latestPricing && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Latest Pricing</CardTitle>
                    <Link href={`/pricing?account=${account.id}`}>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-slate-600">{latestPricing.calculationName}</p>
                      <p className="text-2xl font-bold text-brand-600 mt-1">
                        {formatCurrency(latestPricing.finalPrice)}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                      <div>
                        <p className="text-xs text-slate-600">Product</p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          {latestPricing.productType.toUpperCase()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Deal Size</p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          {latestPricing.dealSize}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Company Details */}
            <Card>
              <CardHeader>
                <CardTitle>Company Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <Building2 className="h-4 w-4 text-slate-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-slate-600">Industry</p>
                    <p className="text-sm font-medium text-slate-900">{account.industry}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-slate-600">Location</p>
                    <p className="text-sm font-medium text-slate-900">{account.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="h-4 w-4 text-slate-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-slate-600">Company Size</p>
                    <p className="text-sm font-medium text-slate-900">
                      {account.employees?.toLocaleString() || account.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <DollarSign className="h-4 w-4 text-slate-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-slate-600">Annual Revenue</p>
                    <p className="text-sm font-medium text-slate-900">{account.annualRevenue}</p>
                  </div>
                </div>
                {account.website && (
                  <div className="flex items-start gap-2">
                    <Globe className="h-4 w-4 text-slate-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-slate-600">Website</p>
                      <a
                        href={account.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
                      >
                        Visit site
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Account Owner */}
            <Card>
              <CardHeader>
                <CardTitle>Account Owner</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar src={account.owner.avatar} alt={account.owner.name} size="lg" />
                  <div>
                    <p className="font-medium text-slate-900">{account.owner.name}</p>
                    <p className="text-sm text-slate-600">{account.owner.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {account.tags.map((tag, index) => (
                    <Badge key={index} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'contacts',
      label: 'Contacts',
      icon: <Users className="h-4 w-4" />,
      content: (
        <Card>
          <CardContent className="!p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Last Contact</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar src={contact.avatar} alt={contact.fullName} size="sm" />
                        <div>
                          <p className="font-medium text-slate-900">{contact.fullName}</p>
                          <p className="text-xs text-slate-500">{contact.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{contact.title}</p>
                      <p className="text-xs text-slate-500">{contact.department}</p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          contact.role === 'decision-maker'
                            ? 'success'
                            : contact.role === 'champion'
                            ? 'brand'
                            : 'default'
                        }
                        size="sm"
                      >
                        {contact.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-brand-600 h-full"
                            style={{ width: `${contact.engagementScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium">{contact.engagementScore}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {contact.lastContactDate ? formatRelativeTime(contact.lastContactDate) : 'Never'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ),
    },
    {
      id: 'case-history',
      label: 'Case History',
      icon: <Video className="h-4 w-4" />,
      content: <CaseHistoryTimeline meetings={meetings} evaluations={evaluations} account={account} />,
    },
    {
      id: 'pricing',
      label: 'Pricing',
      icon: <DollarSign className="h-4 w-4" />,
      content: (
        <Card>
          <CardContent>
            {pricingCalcs.length > 0 ? (
              <div className="space-y-4">
                {pricingCalcs.map((calc) => (
                  <div
                    key={calc.id}
                    className="p-4 border border-slate-200 rounded-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-slate-900">{calc.calculationName}</h3>
                        <div className="grid grid-cols-3 gap-4 mt-4">
                          <div>
                            <p className="text-xs text-slate-600">Base Price</p>
                            <p className="text-lg font-bold text-slate-900 mt-1">
                              {formatCurrency(calc.basePrice)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600">Final Price</p>
                            <p className="text-lg font-bold text-success-600 mt-1">
                              {formatCurrency(calc.finalPrice)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600">Contract Term</p>
                            <p className="text-lg font-bold text-slate-900 mt-1">
                              {calc.contractTerm} months
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 mt-3">{calc.notes}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <DollarSign className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600">No pricing calculations yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Link
          href="/accounts"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Accounts
        </Link>

        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <Avatar
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                account.companyName
              )}&background=0369a1&color=fff`}
              alt={account.companyName}
              size="xl"
            />
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{account.companyName}</h1>
              <p className="text-slate-600 mt-1">{account.description}</p>
              <div className="flex items-center gap-3 mt-3">
                <HealthIndicator score={account.healthScore} />
                <RiskBadge level={account.riskLevel} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Deal Closure Buttons - only show if deal is not closed */}
            {!['closed-won', 'closed-lost'].includes(account.dealStage) && (
              <>
                <Button
                  variant="outline"
                  className="border-danger-500 text-danger-700 hover:bg-danger-50"
                  onClick={() => handleDealClosure('lost')}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Mark as Lost
                </Button>
                <Button
                  variant="outline"
                  className="border-success-500 text-success-700 hover:bg-success-50"
                  onClick={() => handleDealClosure('won')}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark as Won
                </Button>
              </>
            )}
            <Button variant="secondary">Edit</Button>
            <Button variant="primary">Schedule Meeting</Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs items={tabs} defaultTab="overview" />
      </div>
    </DashboardLayout>
  );
}
