import React from 'react';
import { Crown, Users, Lightbulb, Shield, CheckCircle2, AlertCircle, User } from 'lucide-react';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

type ContactRole = 'decision-maker' | 'champion' | 'influencer' | 'user' | 'blocker';

type CommitteeMember = {
  id: string;
  name: string;
  title: string;
  role: ContactRole;
  department: string;
  engagementScore: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  lastContact: string;
  avatar?: string;
  isPrimaryContact?: boolean;
};

type BuyingCommitteeProps = {
  members: CommitteeMember[];
  variant?: 'grid' | 'org-chart';
};

export const BuyingCommittee: React.FC<BuyingCommitteeProps> = ({
  members,
  variant = 'grid',
}) => {
  const getRoleIcon = (role: ContactRole) => {
    switch (role) {
      case 'decision-maker':
        return <Crown className="h-4 w-4" />;
      case 'champion':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'influencer':
        return <Lightbulb className="h-4 w-4" />;
      case 'user':
        return <User className="h-4 w-4" />;
      case 'blocker':
        return <Shield className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const getRoleColor = (role: ContactRole) => {
    switch (role) {
      case 'decision-maker':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'champion':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'influencer':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'user':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      case 'blocker':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  const getRoleLabel = (role: ContactRole) => {
    return role.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-500';
      case 'neutral':
        return 'bg-slate-400';
      case 'negative':
        return 'bg-red-500';
      default:
        return 'bg-slate-400';
    }
  };

  const getEngagementColor = (score: number) => {
    if (score >= 75) return 'text-green-700';
    if (score >= 50) return 'text-blue-700';
    if (score >= 25) return 'text-amber-700';
    return 'text-red-700';
  };

  // Sort members by role importance
  const sortedMembers = [...members].sort((a, b) => {
    const roleOrder: Record<ContactRole, number> = {
      'decision-maker': 1,
      'champion': 2,
      'influencer': 3,
      'user': 4,
      'blocker': 5,
    };
    return roleOrder[a.role] - roleOrder[b.role];
  });

  // Calculate coverage stats
  const stats = {
    total: members.length,
    decisionMakers: members.filter(m => m.role === 'decision-maker').length,
    champions: members.filter(m => m.role === 'champion').length,
    avgEngagement: Math.round(members.reduce((sum, m) => sum + m.engagementScore, 0) / members.length),
    positiveSentiment: members.filter(m => m.sentiment === 'positive').length,
  };

  const coverageScore = Math.min(
    100,
    (stats.decisionMakers * 40) + (stats.champions * 30) + (stats.avgEngagement * 0.3)
  );

  if (variant === 'org-chart') {
    const decisionMakers = sortedMembers.filter(m => m.role === 'decision-maker');
    const others = sortedMembers.filter(m => m.role !== 'decision-maker');

    return (
      <div className="space-y-6">
        {/* Stats Header */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
            <p className="text-sm text-purple-700 font-medium">Coverage</p>
            <p className="text-3xl font-bold text-purple-900 font-serif mt-1">{Math.round(coverageScore)}%</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
            <p className="text-sm text-green-700 font-medium">Champions</p>
            <p className="text-3xl font-bold text-green-900 font-serif mt-1">{stats.champions}</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
            <p className="text-sm text-blue-700 font-medium">Engagement</p>
            <p className="text-3xl font-bold text-blue-900 font-serif mt-1">{stats.avgEngagement}</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200">
            <p className="text-sm text-amber-700 font-medium">Positive</p>
            <p className="text-3xl font-bold text-amber-900 font-serif mt-1">{stats.positiveSentiment}/{stats.total}</p>
          </div>
        </div>

        {/* Org Chart View */}
        <div className="space-y-8">
          {/* Decision Makers - Top Level */}
          {decisionMakers.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-purple-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Crown className="h-4 w-4" />
                Decision Makers
              </h4>
              <div className="flex justify-center gap-4 flex-wrap">
                {decisionMakers.map(member => (
                  <MemberCard key={member.id} member={member} size="large" />
                ))}
              </div>
            </div>
          )}

          {/* Supporting Roles - Second Level */}
          {others.length > 0 && (
            <div className="relative">
              {/* Connecting lines */}
              <div className="absolute top-0 left-1/2 w-px h-8 bg-slate-300 -translate-x-1/2" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                {others.map(member => (
                  <MemberCard key={member.id} member={member} size="medium" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Grid View (default)
  return (
    <div className="space-y-6">
      {/* Stats Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200">
        <div>
          <p className="text-xs text-slate-600 uppercase tracking-wider font-semibold">Committee Size</p>
          <p className="text-2xl font-bold text-slate-900 font-serif mt-1">{stats.total}</p>
        </div>
        <div>
          <p className="text-xs text-slate-600 uppercase tracking-wider font-semibold">Decision Makers</p>
          <p className="text-2xl font-bold text-purple-700 font-serif mt-1">{stats.decisionMakers}</p>
        </div>
        <div>
          <p className="text-xs text-slate-600 uppercase tracking-wider font-semibold">Champions</p>
          <p className="text-2xl font-bold text-green-700 font-serif mt-1">{stats.champions}</p>
        </div>
        <div>
          <p className="text-xs text-slate-600 uppercase tracking-wider font-semibold">Coverage</p>
          <p className="text-2xl font-bold text-blue-700 font-serif mt-1">{Math.round(coverageScore)}%</p>
        </div>
      </div>

      {/* Coverage Analysis */}
      {coverageScore < 70 && (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-50 border border-amber-200">
          <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-900">Improve Committee Coverage</p>
            <p className="text-sm text-amber-700 mt-1">
              {stats.decisionMakers === 0 && 'No decision makers identified. '}
              {stats.champions === 0 && 'No champions identified. '}
              {stats.avgEngagement < 50 && 'Low overall engagement. '}
              Consider expanding your network within this account.
            </p>
          </div>
        </div>
      )}

      {/* Member Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedMembers.map(member => (
          <MemberCard key={member.id} member={member} size="medium" />
        ))}
      </div>
    </div>
  );
};

// Member Card Component
const MemberCard: React.FC<{ member: CommitteeMember; size: 'small' | 'medium' | 'large' }> = ({
  member,
  size,
}) => {
  const getRoleIcon = (role: ContactRole) => {
    switch (role) {
      case 'decision-maker':
        return <Crown className={size === 'large' ? 'h-5 w-5' : 'h-4 w-4'} />;
      case 'champion':
        return <CheckCircle2 className={size === 'large' ? 'h-5 w-5' : 'h-4 w-4'} />;
      case 'influencer':
        return <Lightbulb className={size === 'large' ? 'h-5 w-5' : 'h-4 w-4'} />;
      case 'user':
        return <User className={size === 'large' ? 'h-5 w-5' : 'h-4 w-4'} />;
      case 'blocker':
        return <Shield className={size === 'large' ? 'h-5 w-5' : 'h-4 w-4'} />;
      default:
        return <Users className={size === 'large' ? 'h-5 w-5' : 'h-4 w-4'} />;
    }
  };

  const getRoleColor = (role: ContactRole) => {
    switch (role) {
      case 'decision-maker':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'champion':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'influencer':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'user':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      case 'blocker':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-500';
      case 'neutral':
        return 'bg-slate-400';
      case 'negative':
        return 'bg-red-500';
      default:
        return 'bg-slate-400';
    }
  };

  const getEngagementColor = (score: number) => {
    if (score >= 75) return 'text-green-700';
    if (score >= 50) return 'text-blue-700';
    if (score >= 25) return 'text-amber-700';
    return 'text-red-700';
  };

  const avatarSize = size === 'large' ? 'lg' : size === 'medium' ? 'md' : 'sm';

  return (
    <div className="group relative p-4 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all">
      {/* Primary Contact Badge */}
      {member.isPrimaryContact && (
        <div className="absolute top-2 right-2">
          <Badge variant="brand" size="sm">Primary</Badge>
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Avatar with sentiment indicator */}
        <div className="relative">
          <Avatar
            src={member.avatar}
            alt={member.name}
            size={avatarSize}
            fallback={member.name.charAt(0)}
          />
          <div className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white ${getSentimentColor(member.sentiment)}`} />
        </div>

        <div className="flex-1 min-w-0">
          {/* Name & Title */}
          <h4 className={`font-semibold text-slate-900 truncate ${size === 'large' ? 'text-lg' : 'text-base'}`}>
            {member.name}
          </h4>
          <p className="text-sm text-slate-600 truncate">{member.title}</p>
          <p className="text-xs text-slate-500 mt-0.5">{member.department}</p>

          {/* Role Badge */}
          <div className="mt-3">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold ${getRoleColor(member.role)}`}>
              {getRoleIcon(member.role)}
              <span>{member.role.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>
            </div>
          </div>

          {/* Engagement Score */}
          <div className="mt-3 pt-3 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600">Engagement</span>
              <span className={`text-sm font-bold ${getEngagementColor(member.engagementScore)}`}>
                {member.engagementScore}
              </span>
            </div>
            <div className="mt-2 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  member.engagementScore >= 75 ? 'bg-green-600' :
                  member.engagementScore >= 50 ? 'bg-blue-600' :
                  member.engagementScore >= 25 ? 'bg-amber-600' : 'bg-red-600'
                }`}
                style={{ width: `${member.engagementScore}%` }}
              />
            </div>
          </div>

          {/* Last Contact */}
          <p className="text-xs text-slate-500 mt-2">Last contact: {member.lastContact}</p>
        </div>
      </div>
    </div>
  );
};
