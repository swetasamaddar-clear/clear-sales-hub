# Sales Hub - AI-Powered Revenue Intelligence Platform

## Overview

Sales Hub is a comprehensive revenue intelligence platform that combines best-in-class meeting intelligence with multi-contact relationship tracking and conversational AI. Unlike competitors like Gong (meetings only) or Clari (pipeline only), Sales Hub provides the complete account lifecycle in one unified platform.

### Key Differentiators

- **Complete Meeting Cycle**: Pitch preparation → Call execution → Post-call coaching
- **Multi-Contact Trend Analysis**: Track engagement changes per person over time
- **AI Copilot Chat Interface**: Natural language access to all platform features
- **Pricing Intelligence**: Real-time CCC pricing calculator integrated into sales workflow
- **60% Cost Savings**: Compared to Gong + Clari combined

## Features (v1.0 MVP)

###  Core Features

1. **Client 360 Dashboard** - Unified account health view
2. **Account Health Scoring** - AI-powered 5-component scoring (0-100)
3. **Deal Risk Assessment** - Predictive risk detection with alerts
4. **Meeting Intelligence** - Pitch Bot + Evaluation + Coaching
5. **Multi-Contact Tracking** - Per-contact engagement trends
6. **Champion Identification** - Auto-detect champions and decision makers
7. **Buying Committee View** - Map complete buying committee
8. **Contact Churn Alerts** - Early warning for relationship degradation
9. **Conversion Probability** - ML-based deal close prediction
10. **Agent Insights** - Team health & compliance dashboard (Manager-only)
11. **AI Copilot Chat** - Conversational platform access
12. **Pricing Intelligence** - Real-time CCC pricing calculator

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Backend (Mock API for Prototype)
- **Runtime**: Node.js
- **API**: REST endpoints (Next.js API routes)
- **Data**: In-memory store with seed data

### Production Stack (Future)
- **Backend**: FastAPI (Python) or NestJS (Node.js)
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **AI/ML**: OpenAI GPT-4, Custom ML models
- **Search**: Elasticsearch
- **Queue**: BullMQ / RabbitMQ
- **Auth**: NextAuth.js
- **Deployment**: Vercel (Frontend) + AWS/GCP (Backend)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Git

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/swetasamaddar-clear/clear-sales-hub.git
    ```

2.  Navigate to the project directory:
    ```bash
    cd clear-sales-hub/Sales/prototype/sales-hub-app
    ```

3.  Install dependencies:
    ```bash
    npm install
    ```

4.  Set up environment variables:
    ```bash
    cp .env.local.example .env.local
    ```

### Running the App

1.  Start the development server:
    ```bash
    npm run dev
    ```

2.  Open the application:
    -   **Local:** [http://localhost:3001](http://localhost:3001)
    -   **Public Access (ngrok):** [https://sanda-formulaic-rhonda.ngrok-free.dev](https://sanda-formulaic-rhonda.ngrok-free.dev) (if the tunnel is running)

### Seed Data

The prototype includes pre-seeded data based on real sample reports:

- **Federal-Mogul Goetze India** - Sample pitch and account data
- **Tenneco India** - Sample evaluation report
- **88 NAL-enriched companies** - From CSV data
- **Multiple contacts per account** - With engagement scores and trends

## Project Structure

```
sales-hub-app/
├── app/                      # Next.js app directory
│   ├── (dashboard)/         # Dashboard layout group
│   │   ├── accounts/        # Accounts list & Client 360
│   │   ├── meetings/        # Meeting Intelligence
│   │   ├── pricing/         # Pricing Calculator
│   │   ├── insights/        # Agent Insights (Managers)
│   │   └── chat/            # AI Copilot Chat
│   ├── api/                 # API routes (mock backend)
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Landing page
├── components/              # Reusable React components
│   ├── ui/                  # Base UI components
│   ├── dashboard/           # Dashboard-specific components
│   ├── chat/                # AI Copilot components
│   └── pricing/             # Pricing calculator components
├── lib/                     # Utility functions
│   ├── api.ts               # API client
│   ├── utils.ts             # Helper functions
│   └── seed-data.ts         # Mock data generation
├── types/                   # TypeScript type definitions
│   ├── account.ts
│   ├── meeting.ts
│   ├── contact.ts
│   └── pricing.ts
├── public/                  # Static assets
└── styles/                  # Global styles
```

## Key UI/UX Principles

### 1. **Information Density** (Gong-inspired)
- Rich data visualizations
- Compact but readable layouts
- Progressive disclosure for details

### 2. **Actionability** (Clari-inspired)
- Clear CTAs on every screen
- Contextual actions based on data
- Quick actions for common tasks

### 3. **Real-time Updates** (Modern SaaS)
- Live data refresh
- Toast notifications for events
- Optimistic UI updates

### 4. **Accessibility**
- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader support

### 5. **Performance**
- Code splitting
- Lazy loading
- Optimized images
- <100ms UI response time

## Sample User Flows

### Flow 1: Pre-Call Preparation (Sales Rep)
1. View upcoming meetings on dashboard
2. Click on "Federal-Mogul Goetze" meeting
3. Review auto-generated pitch deck
4. Check account health (78/100 - Good)
5. Review contact engagement scores
6. Ask AI Copilot: "What should I focus on in this call?"
7. Download pitch PDF

### Flow 2: Deal Risk Management (Sales Manager)
1. Dashboard shows 3 high-risk accounts
2. Click on "TechCo Inc" (35/100 risk score)
3. View risk breakdown: Engagement Drop -30pts
4. See recommended actions
5. Create task to schedule follow-up
6. Notify rep via Slack integration
7. Add to daily watch list

### Flow 3: Pricing Intelligence (Sales Rep)
1. In Client 360, click "Calculate Pricing"
2. Enter CCC product requirements:
   - B2B invoices: 800,000/year
   - GSTINs: 12
   - PANs: 5
3. System calculates: ₹26.4L ARR
4. View detailed breakdown by component
5. Save quote to account
6. Export PDF quote
7. Ask AI Copilot to explain pricing to customer

## API Endpoints (Mock)

### Accounts
- `GET /api/accounts` - List all accounts
- `GET /api/accounts/:id` - Get account details
- `GET /api/accounts/:id/health` - Get health score
- `GET /api/accounts/:id/contacts` - Get account contacts
- `GET /api/accounts/:id/meetings` - Get account meetings

### Meetings
- `GET /api/meetings` - List all meetings
- `GET /api/meetings/:id` - Get meeting details
- `GET /api/meetings/:id/evaluation` - Get evaluation report
- `GET /api/meetings/:id/pitch` - Get pitch deck

### Pricing
- `POST /api/pricing/calculate` - Calculate CCC pricing
- `GET /api/pricing/history/:accountId` - Get pricing history
- `POST /api/pricing/export` - Export quote PDF

### Chat (AI Copilot)
- `POST /api/chat/message` - Send chat message
- `GET /api/chat/suggestions` - Get query suggestions

### Insights (Managers)
- `GET /api/insights/team-health` - Team performance metrics
- `GET /api/insights/compliance` - Compliance tracking

## Database Schema (Production)

### Core Tables

```sql
-- Accounts
CREATE TABLE accounts (
  account_id UUID PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  domain VARCHAR(255),
  industry VARCHAR(100),
  annual_revenue_range VARCHAR(50),
  employee_count_range VARCHAR(50),
  headquarters_city VARCHAR(100),
  headquarters_country VARCHAR(100),
  health_score DECIMAL(5,2),
  risk_level VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Contacts
CREATE TABLE contacts (
  contact_id UUID PRIMARY KEY,
  account_id UUID REFERENCES accounts(account_id),
  full_name VARCHAR(255) NOT NULL,
  title VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  linkedin_url VARCHAR(500),
  role_type VARCHAR(50), -- Champion, Decision Maker, Influencer
  engagement_score DECIMAL(5,2),
  sentiment VARCHAR(20),
  last_interaction_date DATE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Meetings
CREATE TABLE sales_meetings (
  meeting_id UUID PRIMARY KEY,
  account_id UUID REFERENCES accounts(account_id),
  meeting_type VARCHAR(50), -- Discovery, Demo, Negotiation
  scheduled_date TIMESTAMP,
  duration_minutes INTEGER,
  attendees JSONB,
  recording_url VARCHAR(500),
  transcript TEXT,
  evaluation_score DECIMAL(5,2),
  pitch_coverage_percent DECIMAL(5,2),
  sentiment VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Pricing Calculations (See Feature 12 in PRD)
CREATE TABLE pricing_calculations (
  calculation_id UUID PRIMARY KEY,
  account_id UUID REFERENCES accounts(account_id),
  product_type VARCHAR(50), -- IDT, DT_Standard, DT_Prime, Bundle
  input_params JSONB,
  calculated_arr DECIMAL(12,2),
  pricing_breakdown JSONB,
  calculated_at TIMESTAMP DEFAULT NOW()
);
```

## Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run start
```

### Docker (Future)
```bash
docker-compose up -d
```

## Testing

### Unit Tests (Future)
```bash
npm test
```

### E2E Tests (Future)
```bash
npm run test:e2e
```

## Contributing

This is a prototype for demonstration purposes. For production development:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

Proprietary - All Rights Reserved

## Support

For questions or support, contact: sales-hub-support@company.com

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**