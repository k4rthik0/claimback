import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { PLATFORMS_DATA, OFFICIAL_SOURCES } from './platforms-data';

// DATABASE_PATH lets Render point SQLite at a persistent disk
// (e.g. DATABASE_PATH=/var/data/disputiq.db with a disk mounted at /var/data).
// Without it, data lives in ./data and is lost on redeploy on ephemeral hosts.
const DB_PATH = process.env.DATABASE_PATH
  ? path.resolve(process.env.DATABASE_PATH)
  : path.join(process.cwd(), 'data', 'disputiq.db');
const DATA_DIR = path.dirname(DB_PATH);
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const globalForDb = global as unknown as { dbInstance: Database.Database };

export function getDb(): Database.Database {
  if (!globalForDb.dbInstance) {
    globalForDb.dbInstance = new Database(DB_PATH);
    globalForDb.dbInstance.pragma('journal_mode = WAL');
    globalForDb.dbInstance.pragma('foreign_keys = ON');
    initDatabase(globalForDb.dbInstance);
  }
  return globalForDb.dbInstance;
}

function initDatabase(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT,
      city TEXT,
      state TEXT,
      pincode TEXT,
      notifications_enabled INTEGER NOT NULL DEFAULT 1,
      email_alerts_enabled INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS platforms (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      logo TEXT NOT NULL,
      category TEXT NOT NULL,
      support_url TEXT NOT NULL,
      grievance_information TEXT NOT NULL,
      official_policy_url TEXT NOT NULL,
      official_consumer_information TEXT NOT NULL,
      last_verified_at TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS cases (
      id TEXT PRIMARY KEY,
      case_number TEXT UNIQUE NOT NULL,
      user_id TEXT NOT NULL,
      platform_id TEXT NOT NULL,
      platform_name TEXT NOT NULL,
      issue_type TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      claim_amount REAL NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      purchase_date TEXT NOT NULL,
      order_id TEXT NOT NULL,
      expected_delivery_date TEXT,
      actual_delivery_date TEXT,
      refund_amount REAL,
      status TEXT NOT NULL DEFAULT 'Active',
      evidence_strength INTEGER NOT NULL DEFAULT 0,
      strength_breakdown TEXT,
      next_action TEXT NOT NULL,
      next_action_type TEXT NOT NULL,
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS evidence (
      id TEXT PRIMARY KEY,
      case_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      filename TEXT NOT NULL,
      original_name TEXT NOT NULL,
      file_type TEXT NOT NULL,
      file_size INTEGER NOT NULL,
      mime_type TEXT NOT NULL,
      category TEXT NOT NULL,
      ocr_text TEXT,
      extracted_data TEXT,
      upload_date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'verified',
      file_data_url TEXT,
      FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS timeline_events (
      id TEXT PRIMARY KEY,
      case_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      event_date TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      event_type TEXT NOT NULL,
      amount REAL,
      is_milestone INTEGER NOT NULL DEFAULT 0,
      order_index INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS communications (
      id TEXT PRIMARY KEY,
      case_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      comm_type TEXT NOT NULL,
      counterparty TEXT NOT NULL,
      date TEXT NOT NULL,
      summary TEXT NOT NULL,
      reference_number TEXT,
      notes TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS complaints (
      id TEXT PRIMARY KEY,
      case_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      complaint_type TEXT NOT NULL,
      title TEXT NOT NULL,
      subject TEXT NOT NULL,
      recipient TEXT NOT NULL,
      body TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS reminders (
      id TEXT PRIMARY KEY,
      case_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      due_date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      source_rule TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS official_sources (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      authority TEXT NOT NULL,
      url TEXT NOT NULL,
      citation TEXT NOT NULL,
      description TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      action TEXT NOT NULL,
      resource_type TEXT NOT NULL,
      resource_id TEXT,
      metadata TEXT,
      timestamp TEXT NOT NULL
    );
  `);

  // Self-serve upgrade migrations (idempotent)
  const cols = (db.prepare("PRAGMA table_info(cases)").all() as any[]).map(r=>r.name);
  for (const [name,def] of [['seller_name','TEXT'],['refund_promised_date','TEXT'],['refund_credited_at','TEXT'],['refund_amount_expected','REAL']] as const) {
    if (!cols.includes(name)) db.exec(`ALTER TABLE cases ADD COLUMN ${name} ${def}`);
  }
  db.exec(`
    CREATE TABLE IF NOT EXISTS escalation_steps (
      id TEXT PRIMARY KEY, case_id TEXT NOT NULL, user_id TEXT NOT NULL,
      step_key TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
      started_at TEXT, due_at TEXT, completed_at TEXT, notes TEXT,
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
      UNIQUE(case_id, step_key),
      FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
    );
  `);

  // Seed Platforms
  const insertPlatform = db.prepare(`
    INSERT OR REPLACE INTO platforms (
      id, slug, name, logo, category, support_url, grievance_information,
      official_policy_url, official_consumer_information, last_verified_at, active
    ) VALUES (
      @id, @slug, @name, @logo, @category, @support_url, @grievance_information,
      @official_policy_url, @official_consumer_information, @last_verified_at, @active
    )
  `);

  const txPlatforms = db.transaction(() => {
    for (const p of PLATFORMS_DATA) {
      insertPlatform.run({
        id: p.id,
        slug: p.slug,
        name: p.name,
        logo: p.logo,
        category: p.category,
        support_url: p.support_url,
        grievance_information: JSON.stringify(p.grievance_information),
        official_policy_url: p.official_policy_url,
        official_consumer_information: p.official_consumer_information,
        last_verified_at: p.last_verified_at,
        active: p.active ? 1 : 0
      });
    }
  });
  txPlatforms();

  // Seed Official Sources
  const insertSource = db.prepare(`
    INSERT OR REPLACE INTO official_sources (
      id, title, authority, url, citation, description
    ) VALUES (
      @id, @title, @authority, @url, @citation, @description
    )
  `);

  const txSources = db.transaction(() => {
    for (const s of OFFICIAL_SOURCES) {
      insertSource.run({
        id: s.id,
        title: s.title,
        authority: s.authority,
        url: s.url,
        citation: s.citation,
        description: s.description
      });
    }
  });
  txSources();

  seedDemoData(db);
}

function seedDemoData(db: Database.Database) {
  const demoUserId = 'usr_demo_indian_consumer';
  const existingUser = db.prepare('SELECT id FROM users WHERE id = ?').get(demoUserId);

  if (!existingUser) {
    db.prepare(`
      INSERT INTO users (id, email, password_hash, name, phone, role, is_demo, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      demoUserId,
      'demo@disputiq.in',
      'demo_password_hash_disputiq_2026',
      'Aarav Sharma',
      '+91 98765 43210',
      'user',
      1,
      new Date().toISOString()
    );

    db.prepare(`
      INSERT INTO profiles (user_id, full_name, phone, city, state, pincode, notifications_enabled, email_alerts_enabled)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      demoUserId,
      'Aarav Sharma',
      '+91 98765 43210',
      'Bengaluru',
      'Karnataka',
      '560038',
      1,
      1
    );
  }

  // Seed Admin User
  const adminUserId = 'usr_admin_disputiq';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE id = ?').get(adminUserId);
  if (!existingAdmin) {
    db.prepare(`
      INSERT INTO users (id, email, password_hash, name, phone, role, is_demo, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      adminUserId,
      'admin@disputiq.in',
      'admin_secure_hash_disputiq_2026',
      'Disputiq Admin',
      '+91 80000 00000',
      'admin',
      0,
      new Date().toISOString()
    );
  }

  // Check Demo Case
  const demoCaseId = 'case_demo_amazon_4999';
  const existingCase = db.prepare('SELECT id FROM cases WHERE id = ?').get(demoCaseId);

  if (!existingCase) {
    const strengthBreakdown = {
      score: 91,
      has_invoice: true,
      has_payment_receipt: true,
      has_communication: true,
      has_delivery_or_unboxing_proof: false,
      has_refund_promise: true,
      has_timeline_consistency: true,
      strong_factors: [
        'Payment receipt with Bank UTR verified',
        'Official Tax Invoice attached with Seller GSTIN',
        'Return Pickup confirmation receipt documented',
        'Customer-support chat promise logged'
      ],
      missing_factors: [
        'Unboxing video or doorstep delivery photo missing (optional but helpful)'
      ],
      recommendations: [
        'Submit formal level 2 escalation to Amazon Grievance Officer citing Rule 5(3) of Consumer Protection (E-Commerce) Rules 2020.',
        'Obtain Bank Acquirer Reference Number (ARN) from Amazon payments team.'
      ]
    };

    db.prepare(`
      INSERT INTO cases (
        id, case_number, user_id, platform_id, platform_name, issue_type,
        title, description, claim_amount, currency, purchase_date, order_id,
        expected_delivery_date, actual_delivery_date, refund_amount, status,
        evidence_strength, strength_breakdown, next_action, next_action_type,
        is_demo, created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?
      )
    `).run(
      demoCaseId,
      'DQ-2026-84920',
      demoUserId,
      'plat_amazon_in',
      'Amazon India',
      'refund_pending',
      'Sony Wireless Headphones - Refund Not Credited After Pickup',
      'Purchased Sony WH-CH720N Wireless Headphones for ₹4,999 on Amazon India. The wrong color and an opened box was delivered on 14 Aug. Raised a return request on the same day. Courier pickup completed on 15 Aug. Amazon support promised refund credit by 18 Aug. As of today, the refund has not been credited to bank account or UPI.',
      4999,
      'INR',
      '2026-08-12',
      '403-9182741-2918401',
      '2026-08-14',
      '2026-08-14',
      4999,
      'Waiting for Response',
      91,
      JSON.stringify(strengthBreakdown),
      'Follow up with Amazon Grievance Officer regarding pending refund of ₹4,999',
      'escalate_grievance',
      1,
      '2026-08-19T10:00:00Z',
      new Date().toISOString()
    );

    // Evidence Items
    const evidenceItems = [
      {
        id: 'evi_demo_1',
        case_id: demoCaseId,
        user_id: demoUserId,
        filename: 'Amazon_Tax_Invoice_403-9182741.pdf',
        original_name: 'Amazon_Tax_Invoice_403-9182741.pdf',
        file_type: 'pdf',
        file_size: 148200,
        mime_type: 'application/pdf',
        category: 'invoice',
        ocr_text: `TAX INVOICE / BILL OF SUPPLY
Sold by: Appario Retail Private Limited, Bhiwandi, MH
Order ID: 403-9182741-2918401
Order Date: 12.08.2026
Item: Sony WH-CH720N Noise Canceling Wireless Headphones (Black)
Qty: 1
Gross Amount: INR 4,999.00
IGST (18%): INR 762.56
Total: INR 4,999.00
Payment: Paid via UPI (Axis Bank)`,
        extracted_data: JSON.stringify({
          order_id: '403-9182741-2918401',
          amount: 4999,
          purchase_date: '2026-08-12',
          merchant: 'Appario Retail Private Limited',
          items: ['Sony WH-CH720N Wireless Headphones'],
          status: 'Paid',
          confidence_score: 98
        }),
        upload_date: '2026-08-19T10:05:00Z',
        status: 'verified'
      },
      {
        id: 'evi_demo_2',
        case_id: demoCaseId,
        user_id: demoUserId,
        filename: 'UPI_Payment_Confirmation_GPay.png',
        original_name: 'UPI_Payment_Confirmation_GPay.png',
        file_type: 'png',
        file_size: 294100,
        mime_type: 'image/png',
        category: 'payment_receipt',
        ocr_text: `Google Pay Transaction Receipt
Paid to: Amazon India (amazon@apl)
Amount: ₹4,999.00
Date & Time: 12 Aug 2026, 04:15 PM
UPI Transaction ID: 622419284102
Bank Ref No (UTR): 622419284102
Debited from: Axis Bank A/c **4819
Status: Success`,
        extracted_data: JSON.stringify({
          amount: 4999,
          purchase_date: '2026-08-12',
          platform: 'Google Pay / Amazon India',
          tracking_id: 'UTR: 622419284102',
          status: 'Payment Successful',
          confidence_score: 96
        }),
        upload_date: '2026-08-19T10:06:00Z',
        status: 'verified'
      },
      {
        id: 'evi_demo_3',
        case_id: demoCaseId,
        user_id: demoUserId,
        filename: 'Amazon_Return_Pickup_Receipt.jpg',
        original_name: 'Amazon_Return_Pickup_Receipt.jpg',
        file_type: 'jpg',
        file_size: 381000,
        mime_type: 'image/jpeg',
        category: 'return_slip',
        ocr_text: `Amazon Logistics Doorstep Return Pickup Receipt
Tracking Number: ATSIN8492019284
Order ID: 403-9182741-2918401
Pickup Date & Time: 15 Aug 2026, 11:30 AM
Item: Sony Headphones WH-CH720N
Status: Handed over to Courier Associate
Associate ID: AMZ_DEL_5928`,
        extracted_data: JSON.stringify({
          order_id: '403-9182741-2918401',
          purchase_date: '2026-08-15',
          merchant: 'Amazon Transportation Services (ATS)',
          status: 'Pickup Completed',
          confidence_score: 95
        }),
        upload_date: '2026-08-19T10:07:00Z',
        status: 'verified'
      },
      {
        id: 'evi_demo_4',
        case_id: demoCaseId,
        user_id: demoUserId,
        filename: 'Amazon_Customer_Support_Chat_Transcript.pdf',
        original_name: 'Amazon_Customer_Support_Chat_Transcript.pdf',
        file_type: 'pdf',
        file_size: 210000,
        mime_type: 'application/pdf',
        category: 'chat_transcript',
        ocr_text: `Amazon Support Chat Transcript
Agent (Priya M): "Hello Aarav, I can confirm that the item was picked up by our courier on 15 Aug. Your refund of Rs. 4,999.00 has been initiated to your original payment method (UPI). It will be credited by 18 Aug 2026 8:00 PM."
Customer: "Thank you, please ensure reference number is emailed."
Agent: "Yes, you will receive SMS and email confirmation once settlement is done."`,
        extracted_data: JSON.stringify({
          refund_reference: 'Refund of Rs 4,999 promised by 18 Aug 2026',
          amount: 4999,
          status: 'Support Acknowledged Refund',
          confidence_score: 94
        }),
        upload_date: '2026-08-19T10:08:00Z',
        status: 'verified'
      }
    ];

    for (const e of evidenceItems) {
      db.prepare(`
        INSERT INTO evidence (
          id, case_id, user_id, filename, original_name, file_type,
          file_size, mime_type, category, ocr_text, extracted_data,
          upload_date, status
        ) VALUES (
          @id, @case_id, @user_id, @filename, @original_name, @file_type,
          @file_size, @mime_type, @category, @ocr_text, @extracted_data,
          @upload_date, @status
        )
      `).run(e);
    }

    // Timeline Events
    const timelineItems = [
      {
        id: 'tl_demo_1',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-12T16:15:00Z',
        title: 'Purchase Made & Payment Confirmed',
        description: 'Placed order for Sony WH-CH720N Headphones on Amazon India. Paid ₹4,999 via UPI.',
        event_type: 'purchase',
        amount: 4999,
        is_milestone: 1,
        order_index: 0,
        created_at: '2026-08-19T10:00:00Z'
      },
      {
        id: 'tl_demo_2',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-14T11:20:00Z',
        title: 'Order Delivered by Amazon Logistics',
        description: 'Courier delivered parcel ATSIN8492019284.',
        event_type: 'delivery',
        amount: 0,
        is_milestone: 0,
        order_index: 1,
        created_at: '2026-08-19T10:00:00Z'
      },
      {
        id: 'tl_demo_3',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-14T12:05:00Z',
        title: 'Wrong Product & Opened Seal Identified',
        description: 'Unboxed package to find wrong color and opened security seal on the manufacturer box.',
        event_type: 'issue_detected',
        amount: 0,
        is_milestone: 0,
        order_index: 2,
        created_at: '2026-08-19T10:00:00Z'
      },
      {
        id: 'tl_demo_4',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-14T12:30:00Z',
        title: 'Return Request Created on Amazon App',
        description: 'Raised return under "Wrong Item Delivered". Return approved and pickup scheduled.',
        event_type: 'return_requested',
        amount: 0,
        is_milestone: 0,
        order_index: 3,
        created_at: '2026-08-19T10:00:00Z'
      },
      {
        id: 'tl_demo_5',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-15T11:30:00Z',
        title: 'Return Pickup Completed',
        description: 'Courier executive completed doorstep inspection and picked up the item.',
        event_type: 'pickup',
        amount: 0,
        is_milestone: 1,
        order_index: 4,
        created_at: '2026-08-19T10:00:00Z'
      },
      {
        id: 'tl_demo_6',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-16T15:00:00Z',
        title: 'Refund Promised by Support Agent',
        description: 'Customer care confirmed pickup and promised ₹4,999 refund credit by 18 Aug 2026.',
        event_type: 'refund_promised',
        amount: 4999,
        is_milestone: 1,
        order_index: 5,
        created_at: '2026-08-19T10:00:00Z'
      },
      {
        id: 'tl_demo_7',
        case_id: demoCaseId,
        user_id: demoUserId,
        event_date: '2026-08-19T09:00:00Z',
        title: 'Refund Overdue / Non-Receipt',
        description: 'Refund due date expired. Bank statement confirms no credit entry of ₹4,999.',
        event_type: 'followup',
        amount: 4999,
        is_milestone: 1,
        order_index: 6,
        created_at: '2026-08-19T10:00:00Z'
      }
    ];

    for (const t of timelineItems) {
      db.prepare(`
        INSERT INTO timeline_events (
          id, case_id, user_id, event_date, title, description,
          event_type, amount, is_milestone, order_index, created_at
        ) VALUES (
          @id, @case_id, @user_id, @event_date, @title, @description,
          @event_type, @amount, @is_milestone, @order_index, @created_at
        )
      `).run(t);
    }

    // Bidirectional Communications Seed
    const commsItems = [
      {
        id: 'comm_demo_1',
        case_id: demoCaseId,
        user_id: demoUserId,
        comm_type: 'ticket',
        counterparty: 'Amazon Seller Services',
        date: '2026-08-14 12:35 PM',
        summary: 'Raised return request citing wrong color and opened manufacturer seal. Requested full refund.',
        reference_number: 'RET-4039182',
        notes: 'Doorstep pickup approved for 15 Aug.'
      },
      {
        id: 'comm_demo_2',
        case_id: demoCaseId,
        user_id: demoUserId,
        comm_type: 'chat',
        counterparty: 'Amazon Customer Support (Priya M)',
        date: '2026-08-16 03:00 PM',
        summary: 'Agent verified courier pickup ATSIN8492019284 and confirmed refund of Rs. 4,999 initiated to UPI (Axis Bank). Promised settlement within 3 business days (by 18 Aug).',
        reference_number: 'CHAT-849201',
        notes: 'Agent stated refund was initiated to original payment mode.'
      },
      {
        id: 'comm_demo_3',
        case_id: demoCaseId,
        user_id: demoUserId,
        comm_type: 'email',
        counterparty: 'Amazon Escalations Team',
        date: '2026-08-19 10:00 AM',
        summary: 'Sent follow-up notification stating that refund deadline of 18 Aug elapsed with no bank credit.',
        reference_number: 'CAS-918274',
        notes: 'Automated ticket acknowledged.'
      }
    ];

    for (const c of commsItems) {
      db.prepare(`
        INSERT INTO communications (
          id, case_id, user_id, comm_type, counterparty, date, summary, reference_number, notes, created_at
        ) VALUES (
          @id, @case_id, @user_id, @comm_type, @counterparty, @date, @summary, @reference_number, @notes, '2026-08-19T10:00:00Z'
        )
      `).run(c);
    }

    // Reminder
    db.prepare(`
      INSERT INTO reminders (
        id, case_id, user_id, title, due_date, status, source_rule, created_at
      ) VALUES (
        'rem_demo_1', ?, ?, 'Amazon Grievance Officer 48-hour response window',
        '2026-08-21T18:00:00Z', 'pending',
        'Consumer Protection (E-Commerce) Rules 2020 - Statutory Acknowledgment Window',
        '2026-08-19T10:00:00Z'
      )
    `).run(demoCaseId, demoUserId);
  }
}
