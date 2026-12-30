# Disputiq (dis-PYOO-tik)

> **They have your money. Let's figure out what happened.**  
> *Organize your evidence. Understand your options. Know what to do next.*

Disputiq is an AI-assisted consumer dispute management platform and operating system initially tailored for Indian digital commerce and services. It helps consumers transform scattered receipts, order invoices, delivery photos, and expired support chat transcripts into an audit-ready, structured case dossier with actionable statutory follow-ups.

---

## 📌 The Problem Disputiq Solves

When an online purchase or service goes wrong in India (e.g., refund overdue, wrong item delivered, fake delivery OTP, rejected return), evidence is fragmented across multiple platforms:
- **Payment apps**: UPI transaction receipts and bank UTR numbers (GPay, PhonePe, Paytm, net banking)
- **Email inboxes**: Buried Tax Invoices and seller GSTINs
- **Support chats**: Ephemeral transcripts with refund commitments that disappear when tickets close
- **Photo galleries**: Unboxing footage and packaging defect snapshots
- **Doorstep receipts**: Thermal courier return pickup slips (AWB)

Without a unified, structured case file, consumers are caught in circular chatbot loops and finger-pointing between platforms, sellers, and courier services. Disputiq organizes this data into a chronological, evidence-backed case file.

---

## 🔄 The Core Disputiq Product Loop

```
  PROBLEM
     ↓
  EVIDENCE INBOX (Drop everything here)
     ↓
  STRUCTURED CASE
     ↓
  WHAT HAPPENED? (Plain-language narrative with source citations)
     ↓
  EVIDENCE INTEGRITY (Verified from Source vs User Provided vs AI Inferred)
     ↓
  CASE READINESS (4-pillar completeness score: 0–100%)
     ↓
  WHAT IS MISSING? (Targeted documentation checklist)
     ↓
  NEXT BEST ACTION (Rule 5(3) statutory escalation recommendation)
     ↓
  USER REVIEW & EDITING
     ↓
  COMPLAINT / GRIEVANCE NOTICE GENERATOR
     ↓
  TRACKING & 48-HOUR STATUTORY TAT REMINDERS
     ↓
  RESOLUTION VERIFICATION (Verified by bank UTR vs User reported)
```

---

## ✨ Key Features

### 1. Central Evidence Inbox
- **"Drop Everything Here"**: Upload tax invoices, UPI payment receipts, chat transcripts, courier slips, and unboxing photos (PDF, PNG, JPG, WEBP up to 15MB).
- **Automated Entity & Metadata Extraction**: Identifies order IDs, transaction amounts in INR, timestamps, GSTINs, and UTR numbers.
- **File Status Reporting**: Categorizes incoming documents into relevant, duplicates, needs review, or unsupported files.

### 2. Evidence Integrity & Provenance Tracking
Every extracted fact is tagged with its origin to ensure transparency:
- `VERIFIED FROM SOURCE`: Backed by attached invoice, bank UTR, or courier slip.
- `USER PROVIDED`: Stated by consumer during intake.
- `AI INFERRED`: Derived from context, clearly marked.
- `UNKNOWN`: Fact currently awaiting proof.

### 3. Case Brief & "What Happened?" Narrative
- **Case Brief**: Executive summary at the top of the case dossier with a one-sentence summary, current status, strongest evidence, missing information, and recommended next step.
- **What Happened**: Chronological, plain-language narrative with inline `[View Source]` links tracing back to original documents.

### 4. Evidence Relationship Graph
- Interactive visual flow: `Payment → Order → Delivery → Problem → Return → Refund Promise → Settlement Status`.
- Clicking each node reveals *What We Know*, *Source Document*, *Confidence/State*, and *Related Timestamps*.

### 5. Case Readiness Metric (4 Pillars)
Replaces generic win-probability scores with an objective documentation completeness index:
- **Documentation**: Tax invoice, payment debit, return handover slip
- **Timeline**: Chronological consistency across milestones
- **Communication**: Documented customer care tickets and promises
- **Resolution Information**: Pre-litigation readiness and statutory compliance

### 6. Bidirectional Communication Timeline
- Logs dialogues (`YOU → SELLER` / `SELLER → YOU`) with timestamps and links to source chat logs or emails.
- Flags unverified promises or missing agent responses.

### 7. Statutory Escalation & Complaint Generator
Generates customized, evidence-backed communications without inventing missing facts:
1. **Merchant / Seller Complaint**: Direct notice for marketplace sellers.
2. **Customer Support Escalation**: Tier 1 supervisor review request.
3. **Grievance Redressal Officer Notice**: Formal notice under **Rule 5(3) of the Consumer Protection (E-Commerce) Rules, 2020** (mandatory 48-hour acknowledgment window).
4. **National Consumer Helpline (NCH 1915)**: Pre-formatted form for [consumerhelpline.gov.in](https://consumerhelpline.gov.in).
5. **District Consumer Commission Dossier**: Summary for [e-Daakhil](https://edaakhil.nic.in) filing.

### 8. Resolution Verification Workflow
- Distinguishes between `RESOLUTION VERIFIED` (supported by refund UTR or bank statement) and `RESOLUTION REPORTED BY USER` (verbal confirmation).

### 9. Exportable PDF Case Dossier
- Generates a structured **DISPUTIQ CASE FILE** (PDF) with case metadata, statement of claim, chronological timeline, and evidence registry for personal records or legal counsel.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router, Server & Client Components)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with an editorial design system (Obsidian Black `#090A0F`, Clean White `#FFFFFF`, Electric Violet `#6366F1`, Acid Lime `#84CC16`, and slate neutrals)
- **Database**: [SQLite](https://sqlite.org/) via `better-sqlite3` with WAL mode and automated schema migrations
- **Authentication**: Zero-dependency session management using Node.js built-in `crypto` (HMAC-SHA256)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) for client-side and server-side PDF compilation
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Project Structure

```
claimback/
├── data/                       # SQLite database file (disputiq.db)
├── src/
│   ├── app/
│   │   ├── api/                # API routes
│   │   │   ├── auth/           # Login, Register, Logout, Demo, Me
│   │   │   ├── cases/          # Case CRUD, Timeline, Evidence, Complaints, Dispatch
│   │   │   ├── admin/          # Platform registry and system metrics
│   │   │   └── webhooks/       # Inbound email parsing & multi-channel alerts
│   │   ├── cases/[id]/         # Comprehensive Case Dossier & Intelligence View
│   │   ├── dashboard/          # Next Actions Queue & Case Management Dashboard
│   │   ├── start-claim/        # 5-Step Conversational Case Intake Wizard
│   │   ├── how-it-works/       # 5-Stage Methodology & Workflow
│   │   ├── platforms/          # Directory of verified Indian E-Commerce Grievance Officers
│   │   ├── guides/             # Consumer dispute playbooks ([slug] detail view)
│   │   ├── pricing/            # Upfront pricing tier options
│   │   ├── about/              # Mission and consumer rights philosophy
│   │   ├── contact/            # Support desk and inquiry form
│   │   ├── privacy/            # DPDP Act 2023 compliant privacy policy
│   │   ├── terms/              # Terms of service
│   │   ├── disclaimer/         # Statutory non-legal advisory notice
│   │   ├── layout.tsx          # Root layout with Toast and Auth providers
│   │   ├── page.tsx            # 17-Section Editorial Landing Page
│   │   └── globals.css         # Custom editorial tokens and shadow utilities
│   ├── components/
│   │   ├── CaseBrief.tsx              # Top Case Brief with one-sentence summary
│   │   ├── WhatHappenedView.tsx       # Chronological narrative with source tags
│   │   ├── EvidenceGraph.tsx          # Interactive node relationship graph
│   │   ├── CaseReadinessCard.tsx      # 4-pillar readiness breakdown
│   │   ├── CommunicationTimeline.tsx  # Bidirectional dialogue tracker
│   │   ├── ResolutionModal.tsx        # Settlement verification modal
│   │   ├── UploadDropzone.tsx         # Central Evidence Inbox dropzone
│   │   ├── EvidenceCard.tsx           # Evidence exhibit with provenance badges
│   │   ├── ComplaintPreview.tsx       # 5-type grievance notice preview & editor
│   │   ├── Timeline.tsx               # Milestone timeline editor
│   │   ├── DisputiqLogo.tsx           # Scalable Disputiq geometric brand logo
│   │   ├── DisputiqObjects.tsx        # Floating editorial visual components
│   │   ├── CaseCard.tsx               # Dashboard case card
│   │   ├── StatusBadge.tsx            # High-contrast status badges
│   │   ├── Navbar.tsx                 # Minimal editorial navigation
│   │   └── Footer.tsx                 # Clean 4-column footer with regulatory links
│   ├── context/
│   │   ├── AuthContext.tsx     # Client session context & demo account toggle
│   │   └── ToastContext.tsx    # Toast notifications for state actions
│   └── lib/
│       ├── types.ts            # Core TypeScript interfaces & enums
│       ├── db.ts               # SQLite database client & initial seed data
│       ├── auth.ts             # Node crypto HMAC-SHA256 JWT auth utilities
│       ├── case-intelligence.ts# Case Brief, Narrative, Graph & Readiness engine
│       ├── scoring.ts          # Evidence strength & completeness calculations
│       ├── ai-analyzer.ts      # Factual summary & escalation advisor
│       ├── complaint-generator.ts # Statutory grievance & NCH draft generator
│       ├── pdf-generator.ts    # Official PDF dossier compiler
│       ├── platforms-data.ts   # Verified data for Amazon, Flipkart, Meesho, etc.
│       ├── guides-data.ts      # Resolution playbooks & reference articles
│       └── services/
│           ├── email-service.ts# Grievance dispatch & status notification engine
│           └── sms-service.ts  # SMS notification gateway (Fast2SMS / MSG91)
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm 9.0 or higher

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd claimback
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (optional for local development):
   Create a `.env.local` file in the root directory:
   ```env
   # Authentication Secret
   DISPUTIQ_AUTH_SECRET=your-random-secure-secret-key-32-chars-min

   # Email Dispatch Service (Optional - falls back to local simulation)
   RESEND_API_KEY=re_your_resend_api_key
   DISPUTE_FROM_EMAIL=disputes@disputiq.in

   # SMS Gateway (Optional - falls back to local simulation)
   FAST2SMS_API_KEY=your_fast2sms_key
   MSG91_AUTH_KEY=your_msg91_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 🧪 Testing the Core Product Flow

To test the end-to-end consumer workflow:

1. **Explore with Demo Case**:
   - Click **"Demo Case"** in the top navigation bar or on the landing page.
   - Disputiq loads a pre-populated dispute for a **Sony WH-CH720N Headphones** order on Amazon India (`DQ-2026-84920`).
   - View the synthesized **Case Brief**, click through the **"What Happened?"** narrative, inspect the **Evidence Graph**, and review the pre-filled **Rule 5(3) Grievance Notice**.

2. **Start a Real Case**:
   - Click **"Start a Case"**.
   - Select what went wrong (e.g., *Refund not received*, *Wrong product*).
   - Enter your order reference ID, purchase date, and claim amount in INR.
   - Drop your invoices, UPI payment screenshots, and return slips into the **Evidence Inbox**.
   - Disputiq analyzes the documents, extracts metadata, scores documentation readiness, and outputs your Case Dossier and formal notices.

3. **Exporting & Verification**:
   - Click **"Export Case Dossier (PDF)"** to download the printable case file.
   - Click **"Status → Resolved"** to test the Resolution Verification wizard and record your bank refund UTR.

---

## ⚖️ Statutory & Compliance Notice

- **Non-Law Firm Disclaimer**: Disputiq is an informational, evidence-organization, and decision-support software platform. It is **NOT** a law firm and does **NOT** provide legal advice, formal representation, or court advocacy.
- **No Outcome Guarantees**: Disputiq does not guarantee refunds, financial compensation, or dispute success. Resolution depends on platform policies, factual evidence merits, and decisions by statutory authorities.
- **DPDP Act 2023 Compliance**: Users maintain full ownership of their data. Case records and uploaded evidence can be purged by the user at any time.

---

## 📄 License

© 2026 Disputiq Technologies India. All rights reserved.

## Deployment (Render)

- Build: `npm install && npm run build` · Start: `npm start`
- Attach a Render persistent disk (e.g. mount path `/var/data`) and set
  `DATABASE_PATH=/var/data/disputiq.db`. Without a disk, SQLite data is
  lost on every redeploy/restart on Render's ephemeral filesystem.
- Custom domain: point GoDaddy DNS A `@` to Render's IP and CNAME `www`
  to the apex, then add both domains in the Render service settings.

## Self-serve tools
- Escalation ladder per case (support → grievance officer 48h → NCH 1915 → e-Jagriti) with ready drafts, deadlines and reminders: case page, "Get It Back" tab.
- Refund tracker (promised date, overdue state, mark credited), missing-proof checklist, bank/UPI chargeback draft, anonymised group counts, deadline reminders.
- Platform playbooks at `/playbooks`; seller scam checker at `/tools/scam-checker`.
- Disputiq is a documentation/self-help tool, not a law firm; no legal advice or guaranteed outcomes.
