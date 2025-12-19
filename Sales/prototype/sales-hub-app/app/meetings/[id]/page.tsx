'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Video,
  Calendar,
  Clock,
  MapPin,
  Users,
  FileText,
  BarChart3,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Target,
  Lightbulb,
  Award
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Button, Card, CardContent, Badge, Avatar } from '@/components/ui';
import { seedData } from '@/lib/seed-data';
import { formatDate, formatTime, formatCurrency } from '@/lib/utils';
import { notFound } from 'next/navigation';

type TabType = 'overview' | 'pitch' | 'evaluation' | 'transcript';

export default function MeetingDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = React.useState<TabType>('overview');

  // Get meeting data
  const meeting = seedData.meetings.find((m) => m.id === params.id);
  const account = meeting ? seedData.accounts.find((a) => a.id === meeting.accountId) : null;
  const pitchDeck = meeting?.hasPitch ? seedData.pitchDecks.find((p) => p.id === meeting.pitchId) : null;
  const evaluation = meeting?.hasEvaluation ? seedData.evaluations.find((e) => e.id === meeting.evaluationId) : null;

  if (!meeting) {
    notFound();
  }

  // Get status badge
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

  // Get type badge
  const getTypeBadge = (type: string) => {
    const labels: Record<string, string> = {
      discovery: 'Discovery',
      demo: 'Demo',
      negotiation: 'Negotiation',
      'follow-up': 'Follow-up',
    };
    return <Badge variant="outline">{labels[type] || type}</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <Link
            href="/meetings"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Meetings
          </Link>

          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-slate-900">{meeting.title}</h1>
                {getStatusBadge(meeting.status)}
                {getTypeBadge(meeting.type)}
              </div>
              {account && (
                <Link href={`/accounts/${account.id}`} className="text-slate-600 hover:text-slate-900">
                  {account.companyName}
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3">
              {meeting.meetingUrl && (
                <Button variant="outline">
                  <a href={meeting.meetingUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Join Meeting
                  </a>
                </Button>
              )}
              <Button variant="primary">
                <Calendar className="h-4 w-4 mr-2" />
                Reschedule
              </Button>
            </div>
          </div>
        </div>

        {/* Meeting Info Card */}
        <Card>
          <CardContent className="!p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Date & Time */}
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Date & Time</p>
                  <p className="font-medium text-slate-900">{formatDate(meeting.scheduledAt)}</p>
                  <p className="text-sm text-slate-600">{formatTime(meeting.scheduledAt)}</p>
                </div>
              </div>

              {/* Duration */}
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Duration</p>
                  <p className="font-medium text-slate-900">{meeting.duration} minutes</p>
                  {meeting.actualStartTime && meeting.actualEndTime && (
                    <p className="text-sm text-slate-600">
                      Actual: {Math.round((new Date(meeting.actualEndTime).getTime() - new Date(meeting.actualStartTime).getTime()) / 60000)} min
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Location</p>
                  <p className="font-medium text-slate-900 text-sm">{meeting.location}</p>
                </div>
              </div>

              {/* Attendees */}
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Attendees</p>
                  <p className="font-medium text-slate-900">{meeting.attendees.length} people</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="border-b border-slate-200">
          <nav className="flex gap-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4" />
                Overview
              </div>
            </button>

            {meeting.hasPitch && pitchDeck && (
              <button
                onClick={() => setActiveTab('pitch')}
                className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'pitch'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Pitch Deck
                </div>
              </button>
            )}

            {meeting.hasEvaluation && evaluation && (
              <button
                onClick={() => setActiveTab('evaluation')}
                className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'evaluation'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Evaluation
                  {evaluation && (
                    <Badge variant="success" className="!text-xs">
                      {evaluation.overallScore.toFixed(1)}/10
                    </Badge>
                  )}
                </div>
              </button>
            )}

            {meeting.transcriptUrl && (
              <button
                onClick={() => setActiveTab('transcript')}
                className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'transcript'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Transcript
                </div>
              </button>
            )}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Attendees */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardContent className="!p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Attendees</h3>
                      <div className="space-y-3">
                        {meeting.attendees.map((attendee) => (
                          <div key={attendee.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                            <div className="flex items-center gap-3">
                              <Avatar
                                src={attendee.avatar}
                                alt={attendee.name}
                                size="md"
                                fallback={attendee.name.charAt(0)}
                              />
                              <div>
                                <p className="font-medium text-slate-900">{attendee.name}</p>
                                <p className="text-sm text-slate-600">{attendee.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {attendee.role && (
                                <Badge variant={attendee.isExternal ? 'outline' : 'brand'}>
                                  {attendee.role}
                                </Badge>
                              )}
                              {attendee.responseStatus === 'accepted' && (
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                              )}
                              {attendee.responseStatus === 'tentative' && (
                                <AlertCircle className="h-5 w-5 text-amber-600" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Organizer */}
                <div>
                  <Card>
                    <CardContent className="!p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Organizer</h3>
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar
                          src={meeting.organizer.avatar}
                          alt={meeting.organizer.name}
                          size="lg"
                          fallback={meeting.organizer.name.charAt(0)}
                        />
                        <div>
                          <p className="font-medium text-slate-900">{meeting.organizer.name}</p>
                          <p className="text-sm text-slate-600">{meeting.organizer.email}</p>
                        </div>
                      </div>
                      {account && (
                        <>
                          <div className="border-t border-slate-200 pt-4 mt-4">
                            <p className="text-sm text-slate-600 mb-2">Account</p>
                            <Link href={`/accounts/${account.id}`} className="font-medium text-blue-600 hover:text-blue-700">
                              {account.companyName}
                            </Link>
                          </div>
                          <div className="border-t border-slate-200 pt-4 mt-4">
                            <p className="text-sm text-slate-600 mb-2">Deal Value</p>
                            <p className="font-semibold text-slate-900">{formatCurrency(account.dealValue)}</p>
                          </div>
                          <div className="border-t border-slate-200 pt-4 mt-4">
                            <p className="text-sm text-slate-600 mb-2">Health Score</p>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${
                                    account.healthScore >= 80
                                      ? 'bg-green-600'
                                      : account.healthScore >= 60
                                      ? 'bg-blue-600'
                                      : account.healthScore >= 40
                                      ? 'bg-amber-600'
                                      : 'bg-red-600'
                                  }`}
                                  style={{ width: `${account.healthScore}%` }}
                                />
                              </div>
                              <span className="font-semibold text-slate-900">{account.healthScore}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Agenda */}
              {meeting.agenda && (
                <Card>
                  <CardContent className="!p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">Agenda</h3>
                    <p className="text-slate-600">{meeting.agenda}</p>
                  </CardContent>
                </Card>
              )}

              {/* Notes */}
              {meeting.notes && (
                <Card>
                  <CardContent className="!p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">Notes</h3>
                    <p className="text-slate-600">{meeting.notes}</p>
                  </CardContent>
                </Card>
              )}

              {/* Recording */}
              {meeting.recordingUrl && (
                <Card>
                  <CardContent className="!p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">Recording</h3>
                    <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Video className="h-16 w-16 text-white mx-auto mb-3" />
                        <p className="text-white mb-4">Meeting Recording Available</p>
                        <Button variant="primary">
                          <a href={meeting.recordingUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Watch Recording
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Pitch Deck Tab */}
          {activeTab === 'pitch' && pitchDeck && (
            <div className="space-y-6">
              {/* Pitch Header */}
              <Card>
                <CardContent className="!p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">{pitchDeck.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Generated {formatDate(pitchDeck.generatedAt)} by {pitchDeck.generatedBy}
                      </p>
                    </div>
                    <Badge variant={pitchDeck.status === 'ready' ? 'success' : 'warning'}>
                      {pitchDeck.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* ICP Analysis */}
              <Card>
                <CardContent className="!p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-slate-900">ICP Analysis</h3>
                    {pitchDeck.sections.icpAnalysis?.matchScore && (
                      <Badge variant="success">Match Score: {pitchDeck.sections.icpAnalysis.matchScore}%</Badge>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">Reasoning</h4>
                      <p className="text-slate-600">{pitchDeck.sections.icpAnalysis?.reasoning}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pain Points */}
              <Card>
                <CardContent className="!p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    <h3 className="text-lg font-semibold text-slate-900">Pain Points</h3>
                  </div>
                  <div className="space-y-4">
                    {pitchDeck.sections.painPoints.map((pain, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-slate-900">{pain.painPoint}</h4>
                          <Badge variant={pain.severity === 'high' ? 'danger' : pain.severity === 'medium' ? 'warning' : 'default'}>
                            {pain.severity}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          <p className="text-slate-500">
                            <span className="font-medium">Evidence:</span> {pain.evidence}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Evaluation Tab */}
          {activeTab === 'evaluation' && evaluation && (
            <div className="space-y-6">
              {/* Overall Score */}
              <Card>
                <CardContent className="!p-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 mb-2">Overall Score</p>
                    <div className="flex items-center justify-center gap-4">
                      <div className="relative">
                        <div className="h-32 w-32 rounded-full border-8 border-green-100 flex items-center justify-center">
                          <div className="text-center">
                            <p className="text-4xl font-bold text-green-700">{evaluation.overallScore.toFixed(1)}</p>
                            <p className="text-sm text-slate-600">out of 10</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 mt-2">
                      Evaluated {formatDate(evaluation.evaluatedAt)} by {evaluation.evaluatedBy}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Score Breakdown */}
              <Card>
                <CardContent className="!p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Score Breakdown</h3>
                  <div className="space-y-6">
                    {Object.entries(evaluation.scores).map(([key, score]) => (
                      <div key={key}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-slate-900 capitalize">{key}</h4>
                          <span className="font-semibold text-slate-900">
                            {score.score.toFixed(1)}/{score.maxScore}
                          </span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
                          <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${(score.score / score.maxScore) * 100}%` }}
                          />
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{score.comments}</p>
                        {score.strengths.length > 0 && (
                          <div className="mt-2">
                            <p className="text-sm font-medium text-green-700 mb-1">Strengths:</p>
                            <ul className="space-y-1">
                              {score.strengths.map((strength, idx) => (
                                <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                  <span>{strength}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {score.improvements.length > 0 && (
                          <div className="mt-2">
                            <p className="text-sm font-medium text-amber-700 mb-1">Areas for Improvement:</p>
                            <ul className="space-y-1">
                              {score.improvements.map((improvement, idx) => (
                                <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                                  <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                                  <span>{improvement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Coaching Insights */}
              <Card>
                <CardContent className="!p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="h-5 w-5 text-amber-600" />
                    <h3 className="text-lg font-semibold text-slate-900">Coaching Insights</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-green-700 mb-2">Strengths</h4>
                      <ul className="space-y-2">
                        {evaluation.coachingInsights.strengths.map((strength, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-700 mb-2">Areas for Improvement</h4>
                      <ul className="space-y-2">
                        {evaluation.coachingInsights.areasForImprovement.map((area, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                            <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <h4 className="font-medium text-slate-900 mb-3">Recommendations</h4>
                    <ul className="space-y-2">
                      {evaluation.coachingInsights.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                          <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Action Items */}
              <Card>
                <CardContent className="!p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Action Items</h3>
                  <div className="space-y-3">
                    {evaluation.actionItems.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                        <div className="flex-1">
                          <p className="font-medium text-slate-900">{item.action}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-slate-600">
                            <span>Owner: {item.owner}</span>
                            <span>•</span>
                            <span>Due: {formatDate(item.deadline)}</span>
                            <Badge variant={item.status === 'completed' ? 'success' : item.status === 'in-progress' ? 'brand' : 'warning'}>
                              {item.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Transcript Tab */}
          {activeTab === 'transcript' && evaluation?.transcript && (
            <div className="space-y-6">
              {/* Summary */}
              <Card>
                <CardContent className="!p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Summary</h3>
                  <p className="text-slate-600">{evaluation.transcript.summary}</p>
                </CardContent>
              </Card>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="!p-4">
                    <p className="text-sm text-slate-600 mb-1">Talk Ratio</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {evaluation.transcript.talkRatio.customer}%
                    </p>
                    <p className="text-xs text-slate-500">Customer</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="!p-4">
                    <p className="text-sm text-slate-600 mb-1">Sentiment</p>
                    <p className="text-2xl font-bold text-green-700 capitalize">
                      {evaluation.transcript.sentiment.overall}
                    </p>
                    <p className="text-xs text-slate-500 capitalize">{evaluation.transcript.sentiment.trend}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="!p-4">
                    <p className="text-sm text-slate-600 mb-1">Questions</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {evaluation.transcript.questionsAsked.byCustomer}
                    </p>
                    <p className="text-xs text-slate-500">By Customer</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="!p-4">
                    <p className="text-sm text-slate-600 mb-1">Questions</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {evaluation.transcript.questionsAsked.bySales}
                    </p>
                    <p className="text-xs text-slate-500">By Sales</p>
                  </CardContent>
                </Card>
              </div>

              {/* Key Moments */}
              <Card>
                <CardContent className="!p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Moments</h3>
                  <div className="space-y-4">
                    {evaluation.transcript.keyMoments.map((moment, idx) => (
                      <div key={idx} className="p-4 rounded-lg border border-slate-200">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-mono text-slate-500">{moment.timestamp}</span>
                            <Badge variant="outline">{moment.speaker}</Badge>
                          </div>
                          <Badge
                            variant={
                              moment.sentiment === 'very-positive' || moment.sentiment === 'positive'
                                ? 'success'
                                : moment.sentiment === 'negative'
                                ? 'danger'
                                : 'default'
                            }
                          >
                            {moment.sentiment}
                          </Badge>
                        </div>
                        <p className="text-slate-900 mb-2 italic">"{moment.quote}"</p>
                        <p className="text-sm text-slate-600">{moment.significance}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
