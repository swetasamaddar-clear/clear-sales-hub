'use client';

import React from 'react';
import Link from 'next/link';
import { Video, ChevronDown, ChevronUp, Users, Calendar } from 'lucide-react';
import { Timeline, TimelineDot, TimelineItem, TimelineContent, Badge, Avatar, AvatarGroup } from '@/components/ui';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import type { Meeting, MeetingEvaluation, Account } from '@/types';

interface CaseHistoryTimelineProps {
  meetings: Meeting[];
  evaluations: MeetingEvaluation[];
  account: Account;
}

export function CaseHistoryTimeline({ meetings, evaluations, account }: CaseHistoryTimelineProps) {
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(new Set());
  const [filterOutcome, setFilterOutcome] = React.useState<'all' | 'positive' | 'neutral' | 'negative'>('all');
  const [sortOrder, setSortOrder] = React.useState<'newest' | 'oldest'>('newest');

  // Sort meetings
  const sortedMeetings = React.useMemo(() => {
    const sorted = [...meetings].sort((a, b) => {
      const dateA = new Date(a.scheduledAt).getTime();
      const dateB = new Date(b.scheduledAt).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
    return sorted;
  }, [meetings, sortOrder]);

  // Filter by outcome
  const filteredMeetings = React.useMemo(() => {
    if (filterOutcome === 'all') return sortedMeetings;

    return sortedMeetings.filter((meeting) => {
      const evaluation = evaluations.find(e => e.meetingId === meeting.id);
      if (!evaluation) return false;

      const score = evaluation.overallScore;
      if (filterOutcome === 'positive') return score >= 7;
      if (filterOutcome === 'neutral') return score >= 5 && score < 7;
      if (filterOutcome === 'negative') return score < 5;
      return false;
    });
  }, [sortedMeetings, evaluations, filterOutcome]);

  // Calculate quick stats
  const stats = React.useMemo(() => {
    const completedMeetings = meetings.filter(m => m.status === 'completed');
    const evaluatedMeetings = completedMeetings.filter(m =>
      evaluations.some(e => e.meetingId === m.id)
    );

    const avgScore = evaluatedMeetings.length > 0
      ? evaluations
          .filter(e => completedMeetings.some(m => m.id === e.meetingId))
          .reduce((sum, e) => sum + e.overallScore, 0) / evaluatedMeetings.length
      : 0;

    const positiveOutcomes = evaluatedMeetings.filter(m => {
      const evaluation = evaluations.find(e => e.meetingId === m.id);
      return evaluation && evaluation.overallScore >= 7;
    }).length;

    const positivePercentage = evaluatedMeetings.length > 0
      ? (positiveOutcomes / evaluatedMeetings.length) * 100
      : 0;

    // Calculate avg days between meetings
    const sortedDates = completedMeetings
      .map(m => new Date(m.scheduledAt).getTime())
      .sort((a, b) => a - b);

    let avgDaysBetween = 0;
    if (sortedDates.length > 1) {
      const gaps = [];
      for (let i = 1; i < sortedDates.length; i++) {
        const daysBetween = (sortedDates[i] - sortedDates[i - 1]) / (1000 * 60 * 60 * 24);
        gaps.push(daysBetween);
      }
      avgDaysBetween = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
    }

    return {
      total: meetings.length,
      completed: completedMeetings.length,
      avgScore: avgScore.toFixed(1),
      positivePercentage: positivePercentage.toFixed(0),
      avgDaysBetween: Math.round(avgDaysBetween),
    };
  }, [meetings, evaluations]);

  const toggleExpanded = (id: string) => {
    setExpandedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const getOutcomeDotVariant = (meetingId: string): 'success' | 'warning' | 'danger' | 'default' => {
    const evaluation = evaluations.find(e => e.meetingId === meetingId);
    if (!evaluation) return 'default';

    const score = evaluation.overallScore;
    if (score >= 7) return 'success';
    if (score >= 5) return 'warning';
    return 'danger';
  };

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="card p-5">
          <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
          <p className="text-sm font-medium text-slate-600 mt-1">Total Meetings</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-brand-600">{stats.avgScore}</p>
          <p className="text-sm font-medium text-slate-600 mt-1">Avg Meeting Score</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-green-600">{stats.positivePercentage}%</p>
          <p className="text-sm font-medium text-slate-600 mt-1">Positive Outcomes</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-slate-900">{stats.avgDaysBetween} days</p>
          <p className="text-sm font-medium text-slate-600 mt-1">Avg Engagement Gap</p>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">Filter by outcome:</span>
          <button
            onClick={() => setFilterOutcome('all')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterOutcome === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterOutcome('positive')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterOutcome === 'positive'
                ? 'bg-green-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Positive
          </button>
          <button
            onClick={() => setFilterOutcome('neutral')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterOutcome === 'neutral'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Neutral
          </button>
          <button
            onClick={() => setFilterOutcome('negative')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterOutcome === 'negative'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Negative
          </button>
        </div>

        <button
          onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          {sortOrder === 'newest' ? '↓ Newest First' : '↑ Oldest First'}
        </button>
      </div>

      {/* Timeline */}
      {filteredMeetings.length === 0 ? (
        <div className="text-center py-12">
          <Video className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No meetings found</h3>
          <p className="text-slate-600">
            {filterOutcome !== 'all'
              ? 'Try adjusting your filters'
              : 'Schedule your first meeting with this account'}
          </p>
        </div>
      ) : (
        <Timeline>
          {filteredMeetings.map((meeting) => {
            const evaluation = evaluations.find(e => e.meetingId === meeting.id);
            const isExpanded = expandedIds.has(meeting.id);
            const dotVariant = getOutcomeDotVariant(meeting.id);

            return (
              <TimelineItem key={meeting.id} dot={<TimelineDot variant={dotVariant} size="md" />}>
                <TimelineContent>
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <Link
                          href={`/meetings/${meeting.id}`}
                          className="text-lg font-semibold text-slate-900 hover:text-brand-600 transition-colors"
                        >
                          {meeting.title}
                        </Link>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm text-slate-600">
                            {formatRelativeTime(meeting.scheduledAt)}
                          </span>
                          <span className="text-sm text-slate-400">•</span>
                          <Badge
                            variant={meeting.status === 'completed' ? 'success' : 'brand'}
                            size="sm"
                          >
                            {meeting.status}
                          </Badge>
                          <Badge variant="default" size="sm">
                            {meeting.type}
                          </Badge>
                        </div>
                      </div>
                      {evaluation && (
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${
                            evaluation.overallScore >= 7 ? 'text-green-600' :
                            evaluation.overallScore >= 5 ? 'text-amber-600' :
                            'text-red-600'
                          }`}>
                            {evaluation.overallScore.toFixed(1)}
                          </div>
                          <div className="text-xs text-slate-500">Score</div>
                        </div>
                      )}
                    </div>

                    {/* Attendees */}
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-600">Attendees:</span>
                      <AvatarGroup max={4} size="xs">
                        {meeting.attendees.map((attendee) => (
                          <Avatar
                            key={attendee.id}
                            src={attendee.avatar}
                            alt={attendee.name}
                            size="xs"
                            className="border-2 border-white"
                          />
                        ))}
                      </AvatarGroup>
                    </div>

                    {/* Expandable Details */}
                    {evaluation && (
                      <button
                        onClick={() => toggleExpanded(meeting.id)}
                        className="flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-4 w-4" />
                            Hide Details
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-4 w-4" />
                            Show Details
                          </>
                        )}
                      </button>
                    )}

                    {/* Expanded Content */}
                    {isExpanded && evaluation && (
                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                        {/* Evaluation Breakdown */}
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 mb-3">Performance Breakdown</h4>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-slate-600">Discovery</span>
                                <span className="text-xs font-medium text-slate-900">{evaluation.scores.discovery.score}/{evaluation.scores.discovery.maxScore}</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-brand-600 rounded-full"
                                  style={{ width: `${(evaluation.scores.discovery.score / evaluation.scores.discovery.maxScore) * 100}%` }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-slate-600">Engagement</span>
                                <span className="text-xs font-medium text-slate-900">{evaluation.scores.engagement.score}/{evaluation.scores.engagement.maxScore}</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-brand-600 rounded-full"
                                  style={{ width: `${(evaluation.scores.engagement.score / evaluation.scores.engagement.maxScore) * 100}%` }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-slate-600">Presentation</span>
                                <span className="text-xs font-medium text-slate-900">{evaluation.scores.presentation.score}/{evaluation.scores.presentation.maxScore}</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-brand-600 rounded-full"
                                  style={{ width: `${(evaluation.scores.presentation.score / evaluation.scores.presentation.maxScore) * 100}%` }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-slate-600">Next Steps</span>
                                <span className="text-xs font-medium text-slate-900">{evaluation.scores.nextSteps.score}/{evaluation.scores.nextSteps.maxScore}</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-brand-600 rounded-full"
                                  style={{ width: `${(evaluation.scores.nextSteps.score / evaluation.scores.nextSteps.maxScore) * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>


                        {/* View Full Details Link */}
                        <Link
                          href={`/meetings/${meeting.id}`}
                          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
                        >
                          View Full Meeting Details →
                        </Link>
                      </div>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>
            );
          })}
        </Timeline>
      )}
    </div>
  );
}
