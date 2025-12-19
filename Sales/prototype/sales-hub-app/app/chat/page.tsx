'use client';

import React from 'react';
import { MessageSquare, Send, Bot, User, Sparkles, FileText, TrendingUp, Calculator, Users, Zap, ChevronDown, ChevronUp, Building2, Activity, RotateCcw } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardContent, Button, Badge } from '@/components/ui';
import { seedData } from '@/lib/seed-data';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

type SuggestedQuery = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  query: string;
  category: string;
};

const suggestedQueries: SuggestedQuery[] = [
  {
    icon: Users,
    label: 'Account Health Summary',
    query: 'Show me the health status of all my accounts',
    category: 'Accounts',
  },
  {
    icon: TrendingUp,
    label: 'Pipeline Analysis',
    query: 'What deals are at risk this quarter?',
    category: 'Pipeline',
  },
  {
    icon: FileText,
    label: 'Meeting Insights',
    query: 'Summarize key insights from my recent meetings',
    category: 'Meetings',
  },
  {
    icon: Calculator,
    label: 'Pricing Calculation',
    query: 'Calculate pricing for Federal-Mogul deal',
    category: 'Pricing',
  },
  {
    icon: Sparkles,
    label: 'Action Items',
    query: 'What are my pending action items?',
    category: 'Tasks',
  },
  {
    icon: Bot,
    label: 'Coaching Tips',
    query: 'Give me coaching tips based on my recent evaluations',
    category: 'Coaching',
  },
];

export default function ChatPage() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI Sales Copilot. I can help you with account insights, meeting analysis, pricing calculations, and more. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const [showSuggestions, setShowSuggestions] = React.useState(true);
  const [showAccountSelector, setShowAccountSelector] = React.useState(true);
  const [selectedAccount, setSelectedAccount] = React.useState<string>('');
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(content.trim()),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('account') || lowerQuery.includes('health')) {
      return `Based on your current accounts:

• **Federal-Mogul**: Health Score 78 (Good) - Deal value ₹78.67L in Proposal stage. Meeting scheduled for Dec 20.
• **Tenneco**: Health Score 82 (Excellent) - Deal value ₹6.27Cr in Negotiation. Strong engagement with recent 8.0/10 meeting evaluation.
• **Mahindra**: Health Score 65 (Good) - Deal value ₹12.5Cr in Discovery. Needs stronger business case.
• **Tata Motors**: Health Score 45 (Fair) - Deal value ₹8.5Cr in Qualification. **At Risk** - no recent engagement.
• **Bosch**: Health Score 88 (Excellent) - Deal value ₹9.5Cr, Closed Won. Model partnership.

**Recommendation**: Focus on Tata Motors to prevent churn, and push Tenneco to close this quarter.`;
    }

    if (lowerQuery.includes('risk') || lowerQuery.includes('pipeline')) {
      return `Here are the deals at risk this quarter:

**High Risk:**
• **Tata Motors** (₹8.5Cr) - Health Score: 45, Last contact: Dec 12
  - Risk: No engagement for 3+ weeks
  - Action: Schedule discovery call with broader team

**Medium Risk:**
• **Mahindra** (₹12.5Cr) - Health Score: 65, Last contact: Nov 28
  - Risk: Lukewarm engagement, needs stronger ROI proof
  - Action: Prepare OEM-specific business case

**Pipeline Health:** 2 of 5 active deals need immediate attention. Recommend weekly check-ins for at-risk accounts.`;
    }

    if (lowerQuery.includes('meeting') || lowerQuery.includes('insight')) {
      return `Key insights from your recent meetings:

**Tenneco TDS Compliance Call** (Dec 10) - Score: 8.0/10
✅ Excellent discovery and engagement (58% customer talk time)
✅ Strong value recognition from Suresh Iyer
⚠️ Should have discussed budget earlier
📌 Follow-up: Dec 22 with CFO

**Mahindra Discovery Call** (Nov 28) - Score: 6.5/10
⚠️ Talked too much (62% rep talk time)
⚠️ Didn't uncover enough pain points
📌 Action: Prepare Mahindra-specific ROI model

**Coaching Focus**: Work on active listening and budget discovery skills.`;
    }

    if (lowerQuery.includes('pricing') || lowerQuery.includes('federal-mogul')) {
      return `**Federal-Mogul Pricing Summary:**

**Base Price:** ₹65L
**Discounts:**
• 10% annual commitment discount: ₹6.5L
• 5% multi-module bundle: ₹2.93L

**Final Price:** ₹55.57L (₹45K per user, 125 users)

**Modules:**
• Procurement Automation: ₹35L
• Supplier Quality Management: ₹20L
• Inventory Optimization: ₹10L

**ROI Metrics:**
• Payback Period: 5 months
• 3-Year ROI: 342%
• Est. Annual Savings: ₹1.8Cr

Would you like me to generate a detailed proposal?`;
    }

    if (lowerQuery.includes('action') || lowerQuery.includes('todo') || lowerQuery.includes('pending')) {
      return `Your pending action items:

**High Priority:**
1. ⏰ Prepare pricing proposal for Tenneco - Due: Dec 18
2. ⏰ Share case study with Tenneco - Due: Dec 18
3. ⏰ Schedule Federal-Mogul demo - Due: Dec 20
4. ⏰ Prepare Mahindra OEM ROI model - Due: Dec 15 (Overdue!)

**Medium Priority:**
5. Find automotive OEM case study for Mahindra - Due: Dec 15
6. Connect Federal-Mogul with IT team - Due: Dec 27

**Completed:**
✅ Send Tenneco meeting summary (Dec 11)
✅ Research Mahindra procurement challenges (Dec 2)

Focus on the Mahindra ROI model first - it's overdue and critical for progressing that deal.`;
    }

    if (lowerQuery.includes('coach') || lowerQuery.includes('tip') || lowerQuery.includes('improve')) {
      return `Based on your recent evaluations, here are personalized coaching tips:

**Strengths to Leverage:**
✅ Strong engagement skills - keep customers talking (Tenneco: 58% customer talk time)
✅ Good technical knowledge - confidently answer questions
✅ Effective discovery when focused (Tenneco scored 8.5/10 on discovery)

**Areas to Improve:**
1. **Budget Discovery** (High Priority)
   - Bring up pricing earlier in conversations
   - Ask qualifying questions about budget authority
   - Practice: "What budget range have you allocated for this initiative?"

2. **Active Listening** (Medium Priority)
   - Reduce talk time when it exceeds 50%
   - Ask more open-ended questions
   - Practice SPIN selling framework

3. **Account Research** (Medium Priority)
   - Prepare company-specific business cases before calls
   - Research pain points in industry publications
   - Review similar customer success stories

**Resource:** Review the Budget Discovery Playbook and SPIN Selling Framework in your coaching library.`;
    }

    // Default response
    return `I can help you with:

• **Account Management**: View health scores, deal status, and risk assessments
• **Meeting Intelligence**: Get summaries, evaluations, and coaching insights
• **Pricing**: Calculate quotes and ROI for prospects
• **Pipeline Analysis**: Identify at-risk deals and next best actions
• **Action Items**: Track and prioritize your tasks

Try asking me something like:
- "Show me accounts that need attention"
- "What should I focus on this week?"
- "Analyze my last meeting with Tenneco"
- "Calculate pricing for a new deal"

How can I help you specifically?`;
  };

  const handleSuggestedQuery = (query: string) => {
    handleSendMessage(query);
  };

  const handleAccountQuery = (accountName: string, queryType: 'health' | 'analyze' | 'risk' | 'next-steps') => {
    const queries = {
      health: `What is the health status of ${accountName}?`,
      analyze: `Analyze the ${accountName} account and give me insights`,
      risk: `What are the risks for ${accountName}?`,
      'next-steps': `What are the recommended next steps for ${accountName}?`,
    };
    handleSendMessage(queries[queryType]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: 'Hello! I\'m your AI Sales Copilot. I can help you with account insights, meeting analysis, pricing calculations, and more. How can I assist you today?',
        timestamp: new Date(),
      },
    ]);
    setInputValue('');
    setSelectedAccount('');
    setShowSuggestions(true);
    setShowAccountSelector(true);
  };

  // Format message content with better typography
  const formatMessage = (content: string) => {
    // Split by lines and format
    const lines = content.split('\n');
    return lines.map((line, index) => {
      // Bold text with **text**
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={index} className="mb-2">
            {parts.map((part, i) =>
              i % 2 === 1 ? <strong key={i} className="font-bold text-slate-900">{part}</strong> : part
            )}
          </p>
        );
      }

      // Bullet points
      if (line.trim().startsWith('•')) {
        return (
          <li key={index} className="ml-4 mb-1.5 text-slate-800 leading-relaxed">
            {line.trim().substring(1).trim()}
          </li>
        );
      }

      // Numbered items or headings
      if (line.trim().match(/^\d+\./)) {
        return (
          <li key={index} className="ml-4 mb-1.5 text-slate-800 leading-relaxed">
            {line.trim()}
          </li>
        );
      }

      // Section headers (lines ending with :)
      if (line.trim().endsWith(':') && line.trim().length < 50) {
        return (
          <h4 key={index} className="font-semibold text-slate-900 mt-3 mb-1.5 text-sm">
            {line.trim()}
          </h4>
        );
      }

      // Empty lines
      if (line.trim() === '') {
        return <div key={index} className="h-2" />;
      }

      // Regular text
      return (
        <p key={index} className="mb-1.5 text-slate-800 leading-relaxed">
          {line}
        </p>
      );
    });
  };

  // Get accounts from seed data
  const accounts = seedData.accounts;

  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-6rem)] max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 flex items-center justify-center shadow-md shadow-emerald-900/20">
                <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 font-serif leading-none">AI Copilot</h1>
                <p className="text-slate-600 text-sm">Conversational intelligence</p>
              </div>
            </div>
            {messages.length > 1 && (
              <Button
                variant="outline"
                onClick={handleNewChat}
                className="flex items-center gap-2 border-2 border-slate-300 hover:border-emerald-500 hover:bg-emerald-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">New Chat</span>
              </Button>
            )}
          </div>
        </div>

        {/* Chat Container */}
        <Card className="flex-1 flex flex-col overflow-hidden shadow-xl">
          <CardContent className="!p-0 flex-1 flex flex-col min-h-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 animate-in fade-in-50 slide-in-from-bottom-4 duration-500 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center flex-shrink-0 shadow-md">
                      <Bot className="h-5 w-5 text-white" strokeWidth={2.5} />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-5 py-4 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-lg'
                        : 'bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 border border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="text-sm leading-relaxed font-sans">
                      {message.role === 'user' ? (
                        <p className="text-white">{message.content}</p>
                      ) : (
                        <div className="space-y-1">{formatMessage(message.content)}</div>
                      )}
                    </div>
                    <div
                      className={`text-xs mt-3 pt-2 border-t ${
                        message.role === 'user' ? 'text-slate-400 border-slate-700' : 'text-slate-500 border-slate-200'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                  {message.role === 'user' && (
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center flex-shrink-0 shadow-md">
                      <User className="h-5 w-5 text-white" strokeWidth={2.5} />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-4 animate-in fade-in-50 slide-in-from-bottom-4 duration-300">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center flex-shrink-0 shadow-md">
                    <Bot className="h-5 w-5 text-white" strokeWidth={2.5} />
                  </div>
                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl px-5 py-4 border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Account Selector & Suggested Queries - Compact */}
            <div className="border-t border-slate-200 bg-gradient-to-br from-slate-50 to-white">
                {/* Collapsible Account Selector */}
                <div className="px-3 py-2 border-b border-slate-200">
                  <button
                    onClick={() => setShowAccountSelector(!showAccountSelector)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-emerald-700 transition-colors py-1"
                  >
                    <span className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-emerald-600" />
                      Quick Account Query
                    </span>
                    {showAccountSelector ? (
                      <ChevronUp className="h-3.5 w-3.5 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                    )}
                  </button>

                  {showAccountSelector && (
                    <div className="mt-2 animate-in fade-in-50 slide-in-from-top-2 duration-300">
                      <select
                        value={selectedAccount}
                        onChange={(e) => setSelectedAccount(e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded-md text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent bg-white"
                      >
                        <option value="">Select an account...</option>
                        {accounts.map((account) => (
                          <option key={account.id} value={account.companyName}>
                            {account.companyName} - HS: {account.healthScore}
                          </option>
                        ))}
                      </select>

                      {selectedAccount && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <button
                            onClick={() => handleAccountQuery(selectedAccount, 'health')}
                            className="px-2 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-semibold hover:bg-blue-100 transition-colors"
                          >
                            <Activity className="h-2.5 w-2.5 inline mr-0.5" />
                            Health
                          </button>
                          <button
                            onClick={() => handleAccountQuery(selectedAccount, 'analyze')}
                            className="px-2 py-1 rounded-md bg-purple-50 border border-purple-200 text-purple-700 text-[10px] font-semibold hover:bg-purple-100 transition-colors"
                          >
                            <TrendingUp className="h-2.5 w-2.5 inline mr-0.5" />
                            Analyze
                          </button>
                          <button
                            onClick={() => handleAccountQuery(selectedAccount, 'risk')}
                            className="px-2 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold hover:bg-amber-100 transition-colors"
                          >
                            <FileText className="h-2.5 w-2.5 inline mr-0.5" />
                            Risk
                          </button>
                          <button
                            onClick={() => handleAccountQuery(selectedAccount, 'next-steps')}
                            className="px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold hover:bg-emerald-100 transition-colors"
                          >
                            <Sparkles className="h-2.5 w-2.5 inline mr-0.5" />
                            Next Steps
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Collapsible Suggested Queries */}
                <div className="px-3 py-2">
                  <button
                    onClick={() => setShowSuggestions(!showSuggestions)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-emerald-700 transition-colors py-1"
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                      Try asking:
                    </span>
                    {showSuggestions ? (
                      <ChevronUp className="h-3.5 w-3.5 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                    )}
                  </button>

                  {showSuggestions && (
                    <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-2 animate-in fade-in-50 slide-in-from-top-2 duration-300">
                      {suggestedQueries.map((suggestion, idx) => {
                        const Icon = suggestion.icon;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleSuggestedQuery(suggestion.query)}
                            className="group flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all text-left"
                          >
                            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:from-emerald-100 group-hover:to-emerald-200 transition-colors">
                              <Icon className="h-3.5 w-3.5 text-emerald-700" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[10px] font-semibold text-slate-900 truncate group-hover:text-emerald-900 leading-tight">
                                {suggestion.label}
                              </p>
                              <p className="text-[9px] text-slate-500 group-hover:text-emerald-700 leading-tight">{suggestion.category}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

            {/* Input */}
            <div className="border-t border-slate-200 p-5 bg-white">
              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything about your accounts, meetings, or pipeline..."
                    rows={1}
                    className="w-full px-5 py-4 border-2 border-slate-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm font-sans placeholder:text-slate-400 transition-all shadow-sm"
                    style={{
                      minHeight: '56px',
                      maxHeight: '140px',
                    }}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement;
                      target.style.height = 'auto';
                      target.style.height = `${Math.min(target.scrollHeight, 140)}px`;
                    }}
                  />
                </div>
                <Button
                  variant="primary"
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  className="!h-14 !px-6 bg-gradient-to-br from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-lg shadow-emerald-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-5 w-5" strokeWidth={2.5} />
                </Button>
              </div>
              <p className="text-xs text-slate-500 mt-3 ml-1">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-xs">Enter</kbd> to send, <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-xs">Shift+Enter</kbd> for new line
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
