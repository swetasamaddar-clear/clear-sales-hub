// Core Type Definitions for Sales Hub

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type Sentiment = 'positive' | 'neutral' | 'negative' | 'very-positive';
export type HealthStatus = 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
export type ContactRole = 'champion' | 'decision-maker' | 'influencer' | 'user' | 'blocker' | 'organizer';
export type MeetingType = 'discovery' | 'demo' | 'negotiation' | 'follow-up' | 'closing';
export type DealStage = 'prospecting' | 'qualification' | 'discovery' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
export type PitchStatus = 'draft' | 'ready' | 'presented' | 'accepted' | 'rejected';
export type EvaluationStatus = 'pending' | 'in-progress' | 'completed';

// Account Types
export interface Account {
  id: string;
  companyName: string;
  domain: string;
  industry: string;
  size?: string;
  annualRevenue: string;
  employeeCount?: string;
  employees?: number;
  location?: string;
  country?: string;
  headquarters?: {
    city: string;
    state?: string;
    country: string;
  };
  description?: string;
  website?: string;
  linkedinUrl?: string;
  healthScore: number;
  healthStatus: HealthStatus;
  riskLevel: RiskLevel;
  riskScore: number;
  conversionProbability: number;
  dealValue: number;
  dealStage: DealStage;
  owner: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
  lastContactDate?: string;
  nextMeetingDate?: string;
  tags: string[];
  customFields?: Record<string, any>;
}

export interface AccountHealthBreakdown {
  accountId: string;
  overall: number;
  components: {
    engagement: { score: number; weight: number; trend: 'up' | 'down' | 'stable' };
    sentiment: { score: number; weight: number; trend: 'up' | 'down' | 'stable' };
    meetingCadence: { score: number; weight: number; trend: 'up' | 'down' | 'stable' };
    multiThreading: { score: number; weight: number; trend: 'up' | 'down' | 'stable' };
    actionItems: { score: number; weight: number; trend: 'up' | 'down' | 'stable' };
  };
  trend: {
    direction: 'up' | 'down' | 'stable';
    change: number;
    period: string;
  };
  calculatedAt: string;
}

export interface RiskAssessment {
  accountId: string;
  riskScore: number;
  riskLevel: RiskLevel;
  daysAtRisk: number;
  factors: Array<{
    factor: string;
    impact: number;
    description: string;
    severity: RiskLevel;
  }>;
  recommendations: Array<{
    priority: 'high' | 'medium' | 'low';
    action: string;
    reasoning: string;
  }>;
  timeline: Array<{
    date: string;
    event: string;
    impact: 'positive' | 'negative' | 'neutral';
  }>;
}

// Contact Types
export interface Contact {
  id: string;
  accountId: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  title: string;
  email: string;
  phone?: string;
  linkedinUrl?: string;
  avatar?: string;
  department?: string;
  role: ContactRole;
  isPrimaryContact?: boolean;
  engagementScore: number;
  engagementTrend?: 'increasing' | 'decreasing' | 'stable';
  sentiment: Sentiment;
  lastContactDate?: string;
  lastContactType?: string;
  lastInteractionDate?: string;
  lastInteractionType?: string;
  meetingCount: number;
  emailCount?: number;
  callCount?: number;
  emailResponseRate?: number;
  avgResponseTime?: number; // in hours
  isChampion?: boolean;
  isDecisionMaker?: boolean;
  isPowerContact?: boolean;
  buyingSignals?: string[];
  concerns?: string[];
  tags?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactEngagementHistory {
  contactId: string;
  timeline: Array<{
    date: string;
    engagementScore: number;
    sentiment: Sentiment;
    activity: string;
    activityType: 'meeting' | 'email' | 'call' | 'linkedin';
  }>;
}

export interface BuyingCommittee {
  accountId: string;
  members: Array<Contact & {
    influence: number;
    decisionPower: number;
    supportLevel: 'strong_supporter' | 'supporter' | 'neutral' | 'skeptic' | 'blocker';
  }>;
  mappingCompleteness: number;
  lastUpdated: string;
}

// Meeting Types
export interface Meeting {
  id: string;
  accountId: string;
  title: string;
  type: MeetingType;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  scheduledAt: string;
  actualStartTime?: string;
  actualEndTime?: string;
  duration: number; // minutes
  meetingUrl?: string;
  location?: string;
  organizer: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  attendees: Array<{
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role?: string;
    responseStatus?: string;
    isExternal?: boolean;
  }>;
  agenda?: string;
  notes?: string;
  hasPitch?: boolean;
  pitchId?: string | null;
  hasEvaluation?: boolean;
  evaluationId?: string | null;
  recordingUrl?: string | null;
  transcriptUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PitchDeck {
  id: string;
  meetingId: string;
  accountId: string;
  title: string;
  status: PitchStatus;
  generatedAt: string;
  generatedBy: string;
  sections: {
    companyOverview: string;
    icpAnalysis: {
      matchScore: number;
      reasoning: string;
    };
    powerContacts: Array<{
      contactId: string;
      name: string;
      title: string;
      role: ContactRole;
      engagementScore: number;
    }>;
    painPoints: Array<{
      painPoint: string;
      severity: 'high' | 'medium' | 'low';
      evidence: string;
    }>;
    talkTrack: string;
    anticipatedObjections: Array<{
      objection: string;
      response: string;
    }>;
    productRecommendations: string[];
  };
  pdfUrl?: string;
  slackThreadUrl?: string;
}

export interface MeetingEvaluation {
  id: string;
  meetingId: string;
  accountId: string;
  title: string;
  status: EvaluationStatus;
  overallScore: number;
  evaluatedAt: string;
  evaluatedBy: string;
  scores: {
    discovery: {
      score: number;
      maxScore: number;
      comments: string;
      strengths: string[];
      improvements: string[];
    };
    presentation: {
      score: number;
      maxScore: number;
      comments: string;
      strengths: string[];
      improvements: string[];
    };
    objectionHandling: {
      score: number;
      maxScore: number;
      comments: string;
      strengths: string[];
      improvements: string[];
    };
    engagement: {
      score: number;
      maxScore: number;
      comments: string;
      strengths: string[];
      improvements: string[];
    };
    nextSteps: {
      score: number;
      maxScore: number;
      comments: string;
      strengths: string[];
      improvements: string[];
    };
  };
  transcript?: {
    summary: string;
    keyMoments: Array<{
      timestamp: string;
      speaker: string;
      quote: string;
      significance: string;
      sentiment: Sentiment;
    }>;
    talkRatio: {
      sales: number;
      customer: number;
    };
    sentiment: {
      overall: Sentiment;
      trend: string;
      distribution: {
        positive: number;
        neutral: number;
        negative: number;
      };
    };
    questionsAsked: {
      bySales: number;
      byCustomer: number;
    };
  };
  coachingInsights: {
    strengths: string[];
    areasForImprovement: string[];
    recommendations: string[];
    skillsToCoach: Array<{
      skill: string;
      priority: 'high' | 'medium' | 'low';
      resources: string[];
    }>;
  };
  dealInsights: {
    healthImpact: string;
    riskAssessment: string;
    nextStepsConfidence: string;
    forecastCategory: string;
    estimatedCloseDate?: string;
    keyRisks: string[];
    keyOpportunities: string[];
  };
  actionItems: Array<{
    action: string;
    owner: string;
    deadline: string;
    status: 'pending' | 'in-progress' | 'completed';
  }>;
  createdAt: string;
  updatedAt: string;
}

// Pricing Types
export interface PricingInput {
  productType: 'IDT' | 'DT_Standard' | 'DT_Prime' | 'Bundle';
  // IDT inputs
  b2bSalesInvoices?: number;
  b2cSalesInvoices?: number;
  b2bPurchaseInvoices?: number;
  gstinCount?: number;
  panCount?: number;
  // DT inputs
  tdsForm24qDeductions?: number;
  tdsNonForm24qDeductions?: number;
  tdsReceivableItems?: number;
  tanCount?: number;
  deductorCount?: number;
  deducteeCount?: number;
}

export interface PricingCalculation {
  id: string;
  accountId: string;
  calculationName: string;
  meetingId?: string;
  productType: string;
  dealSize?: string;
  contractTerm?: number;
  basePrice: number;
  discounts?: Array<{
    reason: string;
    percentage?: number;
    amount: number;
  }>;
  finalPrice: number;
  pricePerUser?: number;
  users?: number;
  modules?: Array<{
    name: string;
    price: number;
  }>;
  addOns?: Array<{
    name: string;
    price: number;
  }>;
  tiers?: Array<{
    name: string;
    userRange: string;
    pricePerUser: number;
    included: string[];
  }>;
  inputParams?: PricingInput;
  calculatedARR?: number;
  pricingBreakdown?: {
    components: Array<{
      name: string;
      volume: number;
      tiersApplied: Array<{
        tierRange: string;
        volume: number;
        rate: number;
        cost: number;
      }>;
      subtotal: number;
    }>;
    subtotal: number;
    mcvApplied: boolean;
    mcvValue?: number;
    bundleDiscountPercent?: number;
    bundleDiscountAmount?: number;
    finalARR: number;
  };
  pricingVersion?: string;
  calculatedBy?: string;
  calculatedAt: string;
  validUntil?: string;
  quotedToCustomer?: boolean;
  quotedAt?: string;
  convertedToDeal?: boolean;
  dealCloseDate?: string;
  notes?: string;
  pdfUrl?: string;
}

// Agent Insights Types (Manager-only)
export interface TeamHealthMetrics {
  teamId: string;
  teamName: string;
  period: {
    start: string;
    end: string;
  };
  overallHealth: number;
  metrics: {
    platformAdoption: {
      score: number;
      activeUsers: number;
      totalUsers: number;
      wau: number; // weekly active users %
    };
    pitchBotUsage: {
      score: number;
      pitchesGenerated: number;
      approvalRate: number;
      avgApprovalScore: number;
    };
    evaluationCompliance: {
      score: number;
      evaluationsCompleted: number;
      totalMeetings: number;
      complianceRate: number;
    };
    avgMeetingScore: number;
    conversionRate: number;
    atRiskDeals: number;
  };
  agentPerformance: Array<{
    agentId: string;
    agentName: string;
    meetingsCompleted: number;
    avgEvaluationScore: number;
    conversionRate: number;
    atRiskDeals: number;
    coachingRecommendations: string[];
  }>;
}

// AI Copilot Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  functionCalls?: Array<{
    name: string;
    arguments: Record<string, any>;
    result?: any;
  }>;
  suggestions?: string[];
}

export interface ChatConversation {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  context?: {
    accountId?: string;
    meetingId?: string;
    contactId?: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Dashboard Types
export interface DashboardStats {
  totalAccounts: number;
  activeDeals: number;
  atRiskDeals: number;
  avgHealthScore: number;
  conversionRate: number;
  upcomingMeetings: number;
  recentEvaluations: number;
  teamPerformance: number;
}

export interface DashboardAlert {
  id: string;
  type: 'risk' | 'opportunity' | 'action_required' | 'info';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  accountId?: string;
  accountName?: string;
  actionUrl?: string;
  actionLabel?: string;
  createdAt: string;
  read: boolean;
}

// Filter and Sort Types
export interface AccountFilters {
  healthStatus?: HealthStatus[];
  riskLevel?: RiskLevel[];
  industry?: string[];
  dealStage?: DealStage[];
  owner?: string[];
  tags?: string[];
  searchQuery?: string;
}

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

// Prospect Types (NAL - Name, Address, List)
export type ProspectStatus = 'new' | 'researching' | 'hot' | 'engaging' | 'converted' | 'disqualified';

export interface Prospect {
  id: string;
  companyName: string;
  domain?: string;
  industry?: string;
  size?: string;
  employeeCount?: number;
  annualRevenue?: string;
  location?: string;
  city?: string;
  state?: string;
  country: string;
  description?: string;
  website?: string;
  linkedinUrl?: string;
  phone?: string;
  address?: string;
  status: ProspectStatus;
  isHotProspect: boolean;
  leadScore?: number;
  fitScore?: number; // ICP fit score (0-100)
  engagementScore?: number;
  source?: string; // 'NAL', 'LinkedIn', 'Referral', etc.
  tags: string[];
  people?: ProspectContact[]; // Key contacts at the company
  aiRecommendation?: ProspectAIRecommendation;
  assignedTo?: {
    id: string;
    name: string;
    email: string;
    role: 'account_owner' | 'sdr' | 'unassigned';
  };
  lastResearchedAt?: string;
  markedHotAt?: string;
  convertedToAccountAt?: string;
  convertedAccountId?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface ProspectContact {
  id: string;
  prospectId: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  title?: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  department?: string;
  seniority?: 'executive' | 'director' | 'manager' | 'individual_contributor';
  isDecisionMaker?: boolean;
  source?: string;
  createdAt: string;
}

export interface ProspectAIRecommendation {
  prospectId: string;
  overallScore: number; // 0-100
  icpMatch: {
    score: number;
    reasoning: string;
    strengths: string[];
    concerns: string[];
  };
  buyingSignals: Array<{
    signal: string;
    strength: 'strong' | 'moderate' | 'weak';
    source: string;
  }>;
  competitorIntelligence?: {
    currentVendors: string[];
    knownPainPoints: string[];
  };
  recommendedActions: Array<{
    priority: 'high' | 'medium' | 'low';
    action: string;
    reasoning: string;
    expectedOutcome: string;
  }>;
  engagementStrategy: {
    primaryContact?: string;
    suggestedMessage?: string;
    bestChannels: Array<'email' | 'linkedin' | 'phone' | 'direct_mail'>;
    timingRecommendation?: string;
  };
  similarCustomers: Array<{
    accountId: string;
    companyName: string;
    similarity: number;
    keyLessons: string;
  }>;
  generatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}
