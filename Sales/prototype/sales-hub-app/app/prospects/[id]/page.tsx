'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button, Badge, Tabs, Avatar } from '@/components/ui';
import { useProspectsStore } from '@/store';
import { seedData } from '@/lib/seed-data';
import {
  ArrowLeft,
  Star,
  Building2,
  MapPin,
  Globe,
  Phone,
  Linkedin,
  Mail,
  TrendingUp,
  Users,
  Sparkles,
  ChevronRight,
  UserPlus,
  Send,
  CheckCircle2,
  AlertCircle,
  Target,
  Lightbulb,
  Zap,
  Calendar,
} from 'lucide-react';
import toast from 'react-hot-toast';
import type { TabItem } from '@/components/ui/Tabs';
import type { Prospect, ProspectContact, ProspectAIRecommendation, ProspectStatus } from '@/types';

export default function ProspectDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { prospects, toggleHotProspect, assignOwner, updateProspectStatus } = useProspectsStore();
  const [showAssignModal, setShowAssignModal] = React.useState(false);
  const [assignRole, setAssignRole] = React.useState<'account_owner' | 'sdr'>('account_owner');
  const [selectedOwner, setSelectedOwner] = React.useState('');
  const [showScheduleCallModal, setShowScheduleCallModal] = React.useState(false);
  const [callDate, setCallDate] = React.useState('');
  const [callTime, setCallTime] = React.useState('');
  const [callNotes, setCallNotes] = React.useState('');

  // Mock team members list
  const teamMembers = [
    { id: 'user-001', name: 'Rahul Sharma', email: 'rahul.sharma@saleshub.com', role: 'Account Owner' },
    { id: 'user-002', name: 'Priya Menon', email: 'priya.menon@saleshub.com', role: 'Account Owner' },
    { id: 'user-003', name: 'Amit Kumar', email: 'amit.kumar@saleshub.com', role: 'SDR' },
    { id: 'user-004', name: 'Sneha Patel', email: 'sneha.patel@saleshub.com', role: 'SDR' },
    { id: 'user-005', name: 'Vikram Singh', email: 'vikram.singh@saleshub.com', role: 'Account Owner' },
  ];

  const prospect = prospects.find((p) => p.id === params.id);
  const prospectContacts = seedData.prospectContacts.filter((c) => c.prospectId === params.id);
  const aiRecommendation = seedData.prospectAIRecommendations.find((r) => r.prospectId === params.id);

  if (!prospect) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Prospect not found</h2>
          <p className="text-slate-600 mb-4">The prospect you're looking for doesn't exist.</p>
          <Link href="/prospects">
            <Button variant="primary">Back to Prospects</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const handleToggleHot = () => {
    toggleHotProspect(prospect.id);
    toast.success(
      prospect.isHotProspect
        ? `${prospect.companyName} unmarked as Hot Prospect`
        : `${prospect.companyName} marked as Hot Prospect`,
      { icon: prospect.isHotProspect ? '⭐' : '🔥' }
    );
  };

  const handleSendEmail = () => {
    // In real implementation, this would open email compose modal
    toast('Email compose feature coming soon');
  };

  const handleAssignOwner = () => {
    const owner = teamMembers.find(m => m.id === selectedOwner);
    if (!owner) {
      toast.error('Please select a team member');
      return;
    }

    assignOwner(prospect.id, owner.id, owner.name, owner.email, assignRole);
    setShowAssignModal(false);
    setSelectedOwner('');

    // Simulate sending email notification
    const roleLabel = assignRole === 'account_owner' ? 'Account Owner' : 'SDR';
    const emailSubject = `You've been assigned as ${roleLabel} for ${prospect.companyName}`;
    const emailBody = `Hi ${owner.name},\n\nYou have been assigned as the ${roleLabel} for ${prospect.companyName}.\n\nProspect Details:\n- Company: ${prospect.companyName}\n- Industry: ${prospect.industry || 'N/A'}\n- Location: ${prospect.location || 'N/A'}\n- ICP Fit Score: ${prospect.fitScore || 'N/A'}/100\n- Lead Score: ${prospect.leadScore || 'N/A'}/100\n\nPlease review the prospect details in the Sales Hub and take appropriate action.\n\nView Prospect: ${window.location.href}\n\nBest regards,\nSales Hub Team`;

    // Log email to console (in production, this would call an API)
    console.log('📧 Email Notification Sent:', {
      to: owner.email,
      subject: emailSubject,
      body: emailBody,
      timestamp: new Date().toISOString()
    });

    toast.success(
      `Assigned ${owner.name} as ${roleLabel}. Email notification sent to ${owner.email}`,
      { duration: 4000 }
    );
  };

  const handleScheduleCall = () => {
    if (!callDate || !callTime) {
      toast.error('Please select date and time for the call');
      return;
    }

    const scheduledDateTime = `${callDate} ${callTime}`;

    // In production, this would create a calendar event and send notifications
    console.log('📅 Call Scheduled:', {
      prospect: prospect.companyName,
      dateTime: scheduledDateTime,
      notes: callNotes,
      timestamp: new Date().toISOString()
    });

    // Simulate sending calendar invite to assigned owner if exists
    if (prospect.assignedTo) {
      const emailSubject = `Call Scheduled: ${prospect.companyName}`;
      const emailBody = `A call has been scheduled with ${prospect.companyName}.\n\nDate & Time: ${scheduledDateTime}\nNotes: ${callNotes || 'None'}\n\nView Prospect: ${window.location.href}`;

      console.log('📧 Calendar Invite Sent:', {
        to: prospect.assignedTo.email,
        subject: emailSubject,
        body: emailBody
      });
    }

    setShowScheduleCallModal(false);
    setCallDate('');
    setCallTime('');
    setCallNotes('');

    toast.success(
      `Call scheduled for ${scheduledDateTime}${prospect.assignedTo ? `. Notification sent to ${prospect.assignedTo.name}` : ''}`,
      { duration: 4000 }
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

  const getPriorityColor = (priority: 'high' | 'medium' | 'low'): string => {
    if (priority === 'high') return 'text-red-700 bg-red-50 border-red-200';
    if (priority === 'medium') return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-blue-700 bg-blue-50 border-blue-200';
  };

  const tabs: TabItem[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <Building2 className="h-4 w-4" />,
      content: (
        <div className="space-y-6">
          {/* Company Info Card */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Company Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-slate-600">Industry</p>
                <p className="text-sm text-slate-900 mt-1">{prospect.industry || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Company Size</p>
                <p className="text-sm text-slate-900 mt-1">{prospect.employeeCount?.toLocaleString() || prospect.size || 'N/A'} employees</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Annual Revenue</p>
                <p className="text-sm text-slate-900 mt-1">{prospect.annualRevenue || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Location</p>
                <p className="text-sm text-slate-900 mt-1">{prospect.location || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Source</p>
                <p className="text-sm text-slate-900 mt-1">
                  <Badge variant="default" size="sm">{prospect.source || 'NAL'}</Badge>
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Status</p>
                <p className="text-sm text-slate-900 mt-1">
                  <Badge variant={getStatusBadgeVariant(prospect.status)} size="sm" className="capitalize">
                    {prospect.status}
                  </Badge>
                </p>
              </div>
            </div>
            {prospect.description && (
              <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-sm font-medium text-slate-600 mb-2">Description</p>
                <p className="text-sm text-slate-700 leading-relaxed">{prospect.description}</p>
              </div>
            )}
            {prospect.address && (
              <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-sm font-medium text-slate-600 mb-2">Address</p>
                <p className="text-sm text-slate-700">{prospect.address}</p>
              </div>
            )}
          </div>

          {/* Scores Card */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Scoring Metrics</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-slate-600">ICP Fit Score</p>
                  <div className={`px-2 py-1 rounded-md border text-xs font-semibold ${getFitScoreColor(prospect.fitScore || 0)}`}>
                    {prospect.fitScore || 0}/100
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-full"
                    style={{ width: `${prospect.fitScore || 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-slate-600">Lead Score</p>
                  <span className="text-xs font-semibold text-slate-900">{prospect.leadScore || 0}/100</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
                    style={{ width: `${prospect.leadScore || 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-slate-600">Engagement Score</p>
                  <span className="text-xs font-semibold text-slate-900">{prospect.engagementScore || 0}/100</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                    style={{ width: `${prospect.engagementScore || 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Notes Card */}
          {prospect.notes && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Notes</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{prospect.notes}</p>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'people',
      label: 'People',
      icon: <Users className="h-4 w-4" />,
      content: (
        <div className="space-y-4">
          {prospectContacts.length === 0 ? (
            <div className="card p-12 text-center">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No contacts yet</h3>
              <p className="text-slate-600 mb-4">Add contacts from NAL or LinkedIn to start building relationships.</p>
              <Button variant="primary" leftIcon={<UserPlus className="h-4 w-4" />}>
                Add Contact
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {prospectContacts.map((contact) => (
                <div key={contact.id} className="card p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar
                        src={contact.linkedinUrl ? `https://ui-avatars.com/api/?name=${contact.fullName}&background=0369a1&color=fff` : undefined}
                        alt={contact.fullName}
                        size="md"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-base font-semibold text-slate-900">{contact.fullName}</h4>
                          {contact.isDecisionMaker && (
                            <Badge variant="success" size="sm">
                              <Target className="h-3 w-3 mr-1" />
                              Decision Maker
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{contact.title || 'No title'}</p>
                        {contact.department && (
                          <p className="text-xs text-slate-500 mb-3">{contact.department}</p>
                        )}
                        <div className="flex items-center gap-4">
                          {contact.email && (
                            <a
                              href={`mailto:${contact.email}`}
                              className="flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700"
                            >
                              <Mail className="h-4 w-4" />
                              Email
                            </a>
                          )}
                          {contact.phone && (
                            <a
                              href={`tel:${contact.phone}`}
                              className="flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700"
                            >
                              <Phone className="h-4 w-4" />
                              Call
                            </a>
                          )}
                          {contact.linkedinUrl && (
                            <a
                              href={contact.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700"
                            >
                              <Linkedin className="h-4 w-4" />
                              LinkedIn
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    {contact.seniority && (
                      <Badge variant="default" size="sm" className="capitalize">
                        {contact.seniority.replace('_', ' ')}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'ai-recommendations',
      label: 'AI Recommendations',
      icon: <Sparkles className="h-4 w-4" />,
      content: aiRecommendation ? (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="card p-6 bg-gradient-to-br from-brand-50 to-purple-50 border-brand-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">AI Opportunity Score</h3>
              <div className="text-4xl font-bold text-brand-600">{aiRecommendation.overallScore}/100</div>
            </div>
            <div className="h-3 bg-white/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-purple-600 rounded-full"
                style={{ width: `${aiRecommendation.overallScore}%` }}
              />
            </div>
          </div>

          {/* ICP Match */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="h-5 w-5 text-brand-600" />
              <h3 className="text-lg font-semibold text-slate-900">ICP Match Analysis</h3>
              <Badge variant="success" size="sm">
                {aiRecommendation.icpMatch.score}% Match
              </Badge>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">{aiRecommendation.icpMatch.reasoning}</p>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="text-sm font-semibold text-green-700 mb-2 flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  Strengths
                </h4>
                <ul className="space-y-1">
                  {aiRecommendation.icpMatch.strengths.map((strength, idx) => (
                    <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-amber-700 mb-2 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  Concerns
                </h4>
                <ul className="space-y-1">
                  {aiRecommendation.icpMatch.concerns.map((concern, idx) => (
                    <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>{concern}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Buying Signals */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-amber-600" />
              <h3 className="text-lg font-semibold text-slate-900">Buying Signals</h3>
            </div>
            <div className="space-y-3">
              {aiRecommendation.buyingSignals.map((signal, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className={`px-2 py-1 rounded text-xs font-semibold capitalize ${
                    signal.strength === 'strong' ? 'bg-green-100 text-green-700' :
                    signal.strength === 'moderate' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {signal.strength}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-900">{signal.signal}</p>
                    <p className="text-xs text-slate-500 mt-1">Source: {signal.source}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Actions */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-slate-900">Recommended Actions</h3>
            </div>
            <div className="space-y-4">
              {aiRecommendation.recommendedActions.map((action, idx) => (
                <div key={idx} className="border-l-4 border-brand-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-semibold text-slate-900">{action.action}</h4>
                    <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${getPriorityColor(action.priority)}`}>
                      {action.priority}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{action.reasoning}</p>
                  <p className="text-xs text-slate-500 italic">Expected: {action.expectedOutcome}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement Strategy */}
          <div className="card p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-5 w-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-slate-900">Engagement Strategy</h3>
            </div>

            {aiRecommendation.engagementStrategy.primaryContact && (
              <div className="mb-4">
                <p className="text-sm font-medium text-slate-700 mb-1">Primary Contact</p>
                <p className="text-sm text-slate-900">{aiRecommendation.engagementStrategy.primaryContact}</p>
              </div>
            )}

            <div className="mb-4">
              <p className="text-sm font-medium text-slate-700 mb-2">Recommended Channels</p>
              <div className="flex flex-wrap gap-2">
                {aiRecommendation.engagementStrategy.bestChannels.map((channel) => (
                  <Badge key={channel} variant="brand" size="sm" className="capitalize">
                    {channel}
                  </Badge>
                ))}
              </div>
            </div>

            {aiRecommendation.engagementStrategy.suggestedMessage && (
              <div className="p-4 bg-white rounded-lg border border-purple-200">
                <p className="text-sm font-medium text-slate-700 mb-2">Suggested Message</p>
                <p className="text-sm text-slate-600 italic leading-relaxed">
                  "{aiRecommendation.engagementStrategy.suggestedMessage}"
                </p>
              </div>
            )}

            {aiRecommendation.engagementStrategy.timingRecommendation && (
              <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-xs font-semibold text-amber-900 mb-1">Timing Recommendation</p>
                <p className="text-sm text-amber-800">{aiRecommendation.engagementStrategy.timingRecommendation}</p>
              </div>
            )}
          </div>

          {/* Similar Customers */}
          {aiRecommendation.similarCustomers && aiRecommendation.similarCustomers.length > 0 && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Similar Customers</h3>
              <div className="space-y-3">
                {aiRecommendation.similarCustomers.map((customer, idx) => (
                  <div key={idx} className="flex items-start justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Link href={`/accounts/${customer.accountId}`} className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                          {customer.companyName}
                        </Link>
                        <span className="text-xs text-slate-500">{customer.similarity}% similar</span>
                      </div>
                      <p className="text-xs text-slate-600">{customer.keyLessons}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <Sparkles className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No AI recommendations yet</h3>
          <p className="text-slate-600 mb-4">AI recommendations will be generated once more data is available.</p>
          <Button variant="primary" leftIcon={<Sparkles className="h-4 w-4" />}>
            Generate Recommendations
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <Link href="/prospects" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-600 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Prospects
          </Link>

          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                {prospect.companyName.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-slate-900 font-serif">{prospect.companyName}</h1>
                  {prospect.isHotProspect && (
                    <Badge variant="danger" size="sm">
                      <Star className="h-3 w-3 mr-1" fill="currentColor" />
                      Hot Prospect
                    </Badge>
                  )}
                  <Badge variant={getStatusBadgeVariant(prospect.status)} size="sm" className="capitalize">
                    {prospect.status}
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                  {prospect.industry && (
                    <div className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      <span>{prospect.industry}</span>
                    </div>
                  )}
                  {prospect.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{prospect.location}</span>
                    </div>
                  )}
                  {prospect.website && (
                    <a
                      href={prospect.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-brand-600 hover:text-brand-700"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Website</span>
                    </a>
                  )}
                  {prospect.linkedinUrl && (
                    <a
                      href={prospect.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-brand-600 hover:text-brand-700"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant={prospect.isHotProspect ? 'danger' : 'outline'}
                leftIcon={<Star className="h-4 w-4" fill={prospect.isHotProspect ? 'currentColor' : 'none'} />}
                onClick={handleToggleHot}
              >
                {prospect.isHotProspect ? 'Unmark Hot' : 'Mark as Hot'}
              </Button>
              <Button variant="outline" leftIcon={<Calendar className="h-4 w-4" />} onClick={() => setShowScheduleCallModal(true)}>
                Schedule Call
              </Button>
              <Button variant="outline" leftIcon={<Send className="h-4 w-4" />} onClick={handleSendEmail}>
                Send Email
              </Button>
              <Button variant="primary" leftIcon={<UserPlus className="h-4 w-4" />} onClick={() => setShowAssignModal(true)}>
                Assign
              </Button>
            </div>
          </div>
        </div>

        {/* Assign Owner/SDR Card */}
        {prospect.assignedTo && (
          <div className="card p-4 bg-green-50 border-green-200">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-900">
                  Assigned to {prospect.assignedTo.name} ({prospect.assignedTo.role === 'account_owner' ? 'Account Owner' : 'SDR'})
                </p>
                <p className="text-xs text-green-700 mt-0.5">{prospect.assignedTo.email}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setShowAssignModal(true)}>
                Reassign
              </Button>
            </div>
          </div>
        )}

        {/* Assign Owner/SDR Modal */}
        {showAssignModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAssignModal(false)}>
            <div className="card p-6 max-w-md w-full m-4" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Assign {prospect.companyName}</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Role</label>
                  <select
                    value={assignRole}
                    onChange={(e) => setAssignRole(e.target.value as 'account_owner' | 'sdr')}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  >
                    <option value="account_owner">Account Owner</option>
                    <option value="sdr">SDR</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Assign To</label>
                  <select
                    value={selectedOwner}
                    onChange={(e) => setSelectedOwner(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  >
                    <option value="">Select a team member</option>
                    {teamMembers
                      .filter(member =>
                        (assignRole === 'account_owner' && member.role === 'Account Owner') ||
                        (assignRole === 'sdr' && member.role === 'SDR')
                      )
                      .map(member => (
                        <option key={member.id} value={member.id}>
                          {member.name} ({member.email})
                        </option>
                      ))
                    }
                  </select>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-800">
                    📧 An email notification will be sent to the assigned team member with prospect details and a link to this page.
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => { setShowAssignModal(false); setSelectedOwner(''); }} className="flex-1">
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleAssignOwner}
                    className="flex-1"
                    disabled={!selectedOwner}
                  >
                    Assign
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Call Modal */}
        {showScheduleCallModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowScheduleCallModal(false)}>
            <div className="card p-6 max-w-md w-full m-4" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Schedule Call with {prospect.companyName}</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={callDate}
                    onChange={(e) => setCallDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Time</label>
                  <input
                    type="time"
                    value={callTime}
                    onChange={(e) => setCallTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Notes (Optional)</label>
                  <textarea
                    value={callNotes}
                    onChange={(e) => setCallNotes(e.target.value)}
                    placeholder="Add any notes about the call..."
                    rows={3}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                  />
                </div>

                {prospect.assignedTo && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-xs text-green-800">
                      📅 Calendar invite will be sent to {prospect.assignedTo.name} ({prospect.assignedTo.email})
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowScheduleCallModal(false);
                      setCallDate('');
                      setCallTime('');
                      setCallNotes('');
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleScheduleCall}
                    className="flex-1"
                    disabled={!callDate || !callTime}
                  >
                    Schedule Call
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <Tabs items={tabs} defaultTab="overview" />
      </div>
    </DashboardLayout>
  );
}
