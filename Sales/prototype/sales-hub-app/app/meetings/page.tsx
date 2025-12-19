'use client';

import React from 'react';
import Link from 'next/link';
import { Video, Calendar, Clock, Users, Search, Filter, Plus, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardContent, Button, Badge, Avatar } from '@/components/ui';
import { seedData } from '@/lib/seed-data';
import { formatRelativeTime, formatDate, formatTime } from '@/lib/utils';
import type { Meeting, MeetingType } from '@/types';

type StatusFilter = 'all' | 'scheduled' | 'completed' | 'cancelled';
type TypeFilter = 'all' | MeetingType;

export default function MeetingsPage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = React.useState<TypeFilter>('all');

  // Get meetings and related data
  const meetings = seedData.meetings;
  const accounts = seedData.accounts;
  const evaluations = seedData.evaluations;

  // Filter meetings
  const filteredMeetings = React.useMemo(() => {
    return meetings.filter((meeting) => {
      // Status filter
      if (statusFilter !== 'all' && meeting.status !== statusFilter) {
        return false;
      }

      // Type filter
      if (typeFilter !== 'all' && meeting.type !== typeFilter) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const account = accounts.find((a) => a.id === meeting.accountId);
        const matchesTitle = meeting.title.toLowerCase().includes(query);
        const matchesAccount = account?.companyName.toLowerCase().includes(query);
        return matchesTitle || matchesAccount;
      }

      return true;
    });
  }, [meetings, accounts, statusFilter, typeFilter, searchQuery]);

  // Calculate stats
  const stats = React.useMemo(() => {
    const total = meetings.length;
    const scheduled = meetings.filter((m) => m.status === 'scheduled').length;
    const completed = meetings.filter((m) => m.status === 'completed').length;

    // Average evaluation score
    const evaluatedMeetings = meetings.filter((m) => m.hasEvaluation);
    const avgScore = evaluatedMeetings.length > 0
      ? evaluations.reduce((sum, e) => sum + e.overallScore, 0) / evaluations.length
      : 0;

    // Meetings requiring follow-up
    const needsFollowUp = evaluations.filter((e) =>
      e.actionItems.some((item) => item.status === 'pending' || item.status === 'in-progress')
    ).length;

    return { total, scheduled, completed, avgScore, needsFollowUp };
  }, [meetings, evaluations]);

  // Get account for a meeting
  const getAccount = (accountId: string) => {
    return accounts.find((a) => a.id === accountId);
  };

  // Get evaluation for a meeting
  const getEvaluation = (meetingId: string) => {
    return evaluations.find((e) => e.meetingId === meetingId);
  };

  // Status badge styling
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge variant="brand">Scheduled</Badge>;
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'cancelled':
        return <Badge variant="danger">Cancelled</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  // Type badge styling
  const getTypeBadge = (type: MeetingType) => {
    const labels: Record<MeetingType, string> = {
      discovery: 'Discovery',
      demo: 'Demo',
      negotiation: 'Negotiation',
      'follow-up': 'Follow-up',
      closing: 'Closing',
    };
    return <Badge variant="outline">{labels[type]}</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Meetings</h1>
            <p className="text-slate-600 mt-1">Meeting Intelligence & Evaluations</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              View Calendar
            </Button>
            <Button variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Meeting
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Meetings</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Video className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Upcoming</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.scheduled}</p>
                  <p className="text-xs text-slate-500 mt-1">This week</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-50 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Avg Score</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {stats.avgScore > 0 ? stats.avgScore.toFixed(1) : 'N/A'}
                  </p>
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +0.5 from last week
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-purple-50 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Need Follow-up</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.needsFollowUp}</p>
                  <p className="text-xs text-slate-500 mt-1">Action items pending</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-amber-50 flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="!p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by meeting title or account..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-slate-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                  className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
                  className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Types</option>
                  <option value="discovery">Discovery</option>
                  <option value="demo">Demo</option>
                  <option value="negotiation">Negotiation</option>
                  <option value="follow-up">Follow-up</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meetings List */}
        <div className="space-y-4">
          {filteredMeetings.length === 0 ? (
            <Card>
              <CardContent className="!p-12 text-center">
                <Video className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-slate-900 mb-2">No meetings found</h2>
                <p className="text-slate-600 mb-4">
                  {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Schedule your first meeting to get started'}
                </p>
                {(searchQuery || statusFilter !== 'all' || typeFilter !== 'all') && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('all');
                      setTypeFilter('all');
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            filteredMeetings.map((meeting) => {
              const account = getAccount(meeting.accountId);
              const evaluation = getEvaluation(meeting.id);

              return (
                <Link key={meeting.id} href={`/meetings/${meeting.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="!p-6">
                      <div className="flex items-start justify-between gap-4">
                        {/* Left side - Meeting info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 truncate">
                              {meeting.title}
                            </h3>
                            {getStatusBadge(meeting.status)}
                            {getTypeBadge(meeting.type)}
                          </div>

                          {account && (
                            <p className="text-sm text-slate-600 mb-3">
                              {account.companyName}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                            {/* Date/Time */}
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{formatDate(meeting.scheduledAt)}</span>
                              <span className="text-slate-400 mx-1">•</span>
                              <span>{formatTime(meeting.scheduledAt)}</span>
                            </div>

                            {/* Duration */}
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{meeting.duration} min</span>
                            </div>

                            {/* Attendees count */}
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{meeting.attendees.length} attendees</span>
                            </div>

                            {/* Evaluation score */}
                            {evaluation && (
                              <div className="flex items-center gap-1">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <span className="text-green-600 font-medium">
                                  Score: {evaluation.overallScore.toFixed(1)}/10
                                </span>
                              </div>
                            )}

                            {/* Has pitch */}
                            {meeting.hasPitch && (
                              <Badge variant="brand" className="!text-xs">
                                Has Pitch Deck
                              </Badge>
                            )}
                          </div>

                          {/* Attendees avatars */}
                          <div className="flex items-center gap-2 mt-3">
                            <span className="text-xs text-slate-500">Attendees:</span>
                            <div className="flex -space-x-2">
                              {meeting.attendees.slice(0, 5).map((attendee, idx) => (
                                <Avatar
                                  key={attendee.id}
                                  src={attendee.avatar}
                                  alt={attendee.name}
                                  size="sm"
                                  fallback={attendee.name.charAt(0)}
                                  className="ring-2 ring-white"
                                />
                              ))}
                              {meeting.attendees.length > 5 && (
                                <div className="h-8 w-8 rounded-full bg-slate-100 ring-2 ring-white flex items-center justify-center">
                                  <span className="text-xs font-medium text-slate-600">
                                    +{meeting.attendees.length - 5}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Notes/Agenda preview */}
                          {meeting.notes && (
                            <p className="text-sm text-slate-500 mt-2 line-clamp-1">
                              {meeting.notes}
                            </p>
                          )}
                        </div>

                        {/* Right side - Organizer */}
                        <div className="flex flex-col items-end gap-2 text-right">
                          <div className="flex items-center gap-2">
                            <div className="text-sm">
                              <p className="text-slate-600 text-xs">Organizer</p>
                              <p className="font-medium text-slate-900">{meeting.organizer.name}</p>
                            </div>
                            <Avatar
                              src={meeting.organizer.avatar}
                              alt={meeting.organizer.name}
                              size="md"
                              fallback={meeting.organizer.name.charAt(0)}
                            />
                          </div>
                          <p className="text-xs text-slate-500">
                            {meeting.status === 'scheduled'
                              ? formatRelativeTime(meeting.scheduledAt)
                              : meeting.actualEndTime
                              ? formatRelativeTime(meeting.actualEndTime)
                              : formatRelativeTime(meeting.scheduledAt)
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })
          )}
        </div>

        {/* Results count */}
        {filteredMeetings.length > 0 && (
          <p className="text-sm text-slate-600 text-center">
            Showing {filteredMeetings.length} of {meetings.length} meetings
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
