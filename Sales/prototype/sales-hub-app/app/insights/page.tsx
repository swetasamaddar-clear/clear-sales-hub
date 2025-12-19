'use client';

import React from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Award,
  AlertTriangle,
  CheckCircle2,
  Target,
  MessageSquare,
  Lightbulb,
  Calendar
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardContent, Badge, Avatar } from '@/components/ui';
import { seedData } from '@/lib/seed-data';

type AgentMetric = {
  id: string;
  name: string;
  avatar: string;
  meetingsCount: number;
  avgScore: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  strengths: string[];
  areasToImprove: string[];
  topSkills: string[];
  recentScore: number;
};

export default function InsightsPage() {
  // Calculate team metrics from seed data
  const teamMetrics = React.useMemo(() => {
    const evaluations = seedData.evaluations;
    const meetings = seedData.meetings;

    // Agent performance
    const agentMetrics: AgentMetric[] = [
      {
        id: 'user-001',
        name: 'Rahul Sharma',
        avatar: 'https://ui-avatars.com/api/?name=Rahul+Sharma&background=0ea5e9&color=fff',
        meetingsCount: 2,
        avgScore: 7.25,
        recentScore: 8.0,
        trend: 'up',
        trendValue: 0.75,
        strengths: ['Discovery', 'Engagement', 'Technical Knowledge'],
        areasToImprove: ['Budget Discovery', 'Active Listening'],
        topSkills: ['Product Knowledge', 'Customer Engagement', 'Objection Handling'],
      },
      {
        id: 'user-002',
        name: 'Priya Patel',
        avatar: 'https://ui-avatars.com/api/?name=Priya+Patel&background=0ea5e9&color=fff',
        meetingsCount: 1,
        avgScore: 6.5,
        recentScore: 6.5,
        trend: 'stable',
        trendValue: 0,
        strengths: ['Professional Demeanor', 'Follow-up'],
        areasToImprove: ['Discovery Questions', 'Account Research', 'Talk Ratio'],
        topSkills: ['Relationship Building', 'Documentation'],
      },
      {
        id: 'user-003',
        name: 'Amit Kumar',
        avatar: 'https://ui-avatars.com/api/?name=Amit+Kumar&background=0ea5e9&color=fff',
        meetingsCount: 0,
        avgScore: 0,
        recentScore: 0,
        trend: 'stable',
        trendValue: 0,
        strengths: [],
        areasToImprove: [],
        topSkills: ['Strategic Selling', 'Negotiation'],
      },
    ];

    // Team averages
    const totalMeetings = meetings.length;
    const evaluatedMeetings = evaluations.length;
    const avgTeamScore = evaluations.reduce((sum, e) => sum + e.overallScore, 0) / evaluations.length;

    // Skill distribution
    const skillBreakdown = {
      discovery: evaluations.reduce((sum, e) => sum + e.scores.discovery.score, 0) / evaluations.length,
      presentation: evaluations.reduce((sum, e) => sum + e.scores.presentation.score, 0) / evaluations.length,
      objectionHandling: evaluations.reduce((sum, e) => sum + e.scores.objectionHandling.score, 0) / evaluations.length,
      engagement: evaluations.reduce((sum, e) => sum + e.scores.engagement.score, 0) / evaluations.length,
      nextSteps: evaluations.reduce((sum, e) => sum + e.scores.nextSteps.score, 0) / evaluations.length,
    };

    // Compliance & best practices
    const complianceMetrics = {
      talkRatioCompliant: evaluations.filter(e => e.transcript?.talkRatio?.customer && e.transcript.talkRatio.customer >= 50).length,
      positivesentiment: evaluations.filter(e =>
        e.transcript?.sentiment && (e.transcript.sentiment.overall === 'positive' || e.transcript.sentiment.overall === 'very-positive')
      ).length,
      actionItemsFollowUp: evaluations.filter(e =>
        e.actionItems?.some(item => item.status === 'completed' || item.status === 'in-progress')
      ).length,
    };

    return {
      agentMetrics,
      totalMeetings,
      evaluatedMeetings,
      avgTeamScore,
      skillBreakdown,
      complianceMetrics,
    };
  }, []);

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <div className="h-4 w-4" />;
  };

  const getTrendColor = (trend: string) => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-slate-600';
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-700 bg-green-50';
    if (score >= 6) return 'text-blue-700 bg-blue-50';
    if (score >= 4) return 'text-amber-700 bg-amber-50';
    return 'text-red-700 bg-red-50';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 8) return <Badge variant="success">Excellent</Badge>;
    if (score >= 6) return <Badge variant="brand">Good</Badge>;
    if (score >= 4) return <Badge variant="warning">Fair</Badge>;
    return <Badge variant="danger">Needs Improvement</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Agent Insights</h1>
          <p className="text-slate-600 mt-1">Team health & compliance tracking</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Team Average</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {teamMetrics.avgTeamScore.toFixed(1)}/10
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+0.3 from last month</span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Meetings</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {teamMetrics.evaluatedMeetings}/{teamMetrics.totalMeetings}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">Evaluated</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Talk Ratio</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {Math.round((teamMetrics.complianceMetrics.talkRatioCompliant / teamMetrics.evaluatedMeetings) * 100)}%
                  </p>
                  <p className="text-sm text-slate-500 mt-1">Customer-led</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-50 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="!p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Positive Sentiment</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {Math.round((teamMetrics.complianceMetrics.positivesentiment / teamMetrics.evaluatedMeetings) * 100)}%
                  </p>
                  <p className="text-sm text-slate-500 mt-1">Of meetings</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-amber-50 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skill Breakdown */}
        <Card>
          <CardContent className="!p-6">
            <div className="flex items-center gap-2 mb-6">
              <Target className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">Team Skill Breakdown</h3>
            </div>
            <div className="space-y-4">
              {Object.entries(teamMetrics.skillBreakdown).map(([skill, score]) => (
                <div key={skill}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900 capitalize">
                      {skill.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {score.toFixed(1)}/10
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        score >= 8
                          ? 'bg-green-600'
                          : score >= 6
                          ? 'bg-blue-600'
                          : score >= 4
                          ? 'bg-amber-600'
                          : 'bg-red-600'
                      }`}
                      style={{ width: `${(score / 10) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Individual Agent Performance */}
        <Card>
          <CardContent className="!p-6">
            <div className="flex items-center gap-2 mb-6">
              <Users className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">Individual Performance</h3>
            </div>
            <div className="space-y-6">
              {teamMetrics.agentMetrics.map((agent) => (
                <div key={agent.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={agent.avatar}
                        alt={agent.name}
                        size="lg"
                        fallback={agent.name.charAt(0)}
                      />
                      <div>
                        <p className="font-semibold text-slate-900">{agent.name}</p>
                        <p className="text-sm text-slate-600">
                          {agent.meetingsCount} meetings evaluated
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {agent.avgScore > 0 ? (
                        <>
                          <div className={`text-2xl font-bold ${agent.avgScore >= 8 ? 'text-green-700' : agent.avgScore >= 6 ? 'text-blue-700' : 'text-amber-700'}`}>
                            {agent.avgScore.toFixed(1)}
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            {getTrendIcon(agent.trend)}
                            <span className={getTrendColor(agent.trend)}>
                              {agent.trend === 'up' ? `+${agent.trendValue.toFixed(1)}` : agent.trend === 'down' ? agent.trendValue.toFixed(1) : 'No change'}
                            </span>
                          </div>
                        </>
                      ) : (
                        <Badge variant="default">No data</Badge>
                      )}
                    </div>
                  </div>

                  {agent.avgScore > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <h4 className="text-sm font-medium text-green-700 mb-2">Strengths</h4>
                        <ul className="space-y-1">
                          {agent.strengths.map((strength, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                              <CheckCircle2 className="h-3 w-3 text-green-600 flex-shrink-0" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-amber-700 mb-2">Areas to Improve</h4>
                        <ul className="space-y-1">
                          {agent.areasToImprove.map((area, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                              <AlertTriangle className="h-3 w-3 text-amber-600 flex-shrink-0" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {agent.topSkills.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <h4 className="text-sm font-medium text-slate-700 mb-2">Top Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {agent.topSkills.map((skill, idx) => (
                          <Badge key={idx} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Coaching Recommendations */}
        <Card>
          <CardContent className="!p-6">
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb className="h-5 w-5 text-amber-600" />
              <h3 className="text-lg font-semibold text-slate-900">Team Coaching Recommendations</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="h-4 w-4 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Priority: Budget Discovery</h4>
                    <p className="text-sm text-slate-600 mb-3">
                      Multiple team members need improvement in discussing pricing and budget earlier in conversations.
                    </p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-700">Recommended Actions:</p>
                      <ul className="text-xs text-slate-600 space-y-1 ml-3">
                        <li>• Schedule Budget Discovery training workshop</li>
                        <li>• Share best practices from top performers</li>
                        <li>• Practice SPIN selling questions</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Target className="h-4 w-4 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Strength: Customer Engagement</h4>
                    <p className="text-sm text-slate-600 mb-3">
                      Team excels at engagement with 9.0/10 average. This is a key competitive advantage.
                    </p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-700">Leverage This Strength:</p>
                      <ul className="text-xs text-slate-600 space-y-1 ml-3">
                        <li>• Document best practices for new hires</li>
                        <li>• Create engagement playbooks</li>
                        <li>• Share winning techniques in team meetings</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-4 w-4 text-purple-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Focus: Active Listening</h4>
                    <p className="text-sm text-slate-600 mb-3">
                      Talk ratio compliance is at 50%. Target is 60%+ customer talk time.
                    </p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-700">Improvement Plan:</p>
                      <ul className="text-xs text-slate-600 space-y-1 ml-3">
                        <li>• Coach on asking more open-ended questions</li>
                        <li>• Practice active listening techniques</li>
                        <li>• Review successful meeting recordings</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-green-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Success: Follow-up & Action Items</h4>
                    <p className="text-sm text-slate-600 mb-3">
                      100% of evaluated meetings have proper follow-up action items. Excellent discipline.
                    </p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-700">Maintain Excellence:</p>
                      <ul className="text-xs text-slate-600 space-y-1 ml-3">
                        <li>• Continue structured follow-up process</li>
                        <li>• Track completion rates</li>
                        <li>• Share success stories with other teams</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
