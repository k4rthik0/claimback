export interface Guide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  platform?: string;
  summary: string;
  problemExplanation: string;
  commonScenarios: string[];
  stepByStepAction: {
    step: number;
    title: string;
    description: string;
    tips: string;
  }[];
  evidenceChecklist: {
    item: string;
    mandatory: boolean;
    reason: string;
  }[];
  officialReferences: {
    title: string;
    authority: string;
    url: string;
    notes: string;
  }[];
  escalationPathways: {
    level: string;
    target: string;
    window: string;
  }[];
}

export const GUIDES_DATA: Guide[] = [
  {
    slug: 'amazon-refund-not-received',
    title: 'Amazon India Refund Not Received: Step-by-Step Resolution Guide',
    category: 'Refunds & Payments',
    readTime: '6 min read',
    platform: 'Amazon India',
    summary: 'What to do when Amazon shows refund processed or promised, but money has not been credited to your bank account, card, or Amazon Pay balance.',
    problemExplanation: 'Refund credit timing depends on the payment method and your bank. Ask the platform for the refund reference (ARN/RRN/UTR) and the date it was initiated, then ask your bank to trace it.',
    commonScenarios: [
      'Return pickup completed over 7 days ago but refund status stuck on "Return in Transit"',
      'Amazon app indicates "Refund Issued" with no RRN / UTR number provided',
      'Bank confirms no incoming credit transaction matching the amount',
      'Pay-on-Delivery (COD) refund link sent via SMS fails or expires'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Obtain the 12-digit RRN / UTR Number',
        description: 'Contact Amazon customer support via chat or call and request the exact Acquirer Reference Number (ARN) or UTR for the refund transaction.',
        tips: 'If the date the platform promised has passed, ask for the ARN/RRN in writing.'
      },
      {
        step: 2,
        title: 'Verify with Issuing Bank',
        description: 'Provide the ARN/RRN to your bank grievance desk or branch to trace whether the funds are parked in an intermediary clearing account.',
        tips: 'Keep a record of your bank statement showing no credit entry from the transaction date onwards.'
      },
      {
        step: 3,
        title: 'Escalate to Amazon Grievance Officer',
        description: 'If support does not resolve it (72 hours is a practical follow-up point, not a platform deadline), write to the Grievance Officer (grievance-officer@amazon.in, checked 30 Dec 2026 on Amazon\'s official privacy notice).',
        tips: 'Under Consumer Protection (E-Commerce) Rules 2020, grievance officers must acknowledge complaints within 48 hours.'
      },
      {
        step: 4,
        title: 'File Pre-Litigation Docket on National Consumer Helpline',
        description: 'If no resolution is provided, register a grievance on consumerhelpline.gov.in (NCH Portal / Call 1915).',
        tips: 'Attach your order invoice, return slip, and bank statement excerpt.'
      }
    ],
    evidenceChecklist: [
      { item: 'Tax Invoice (PDF downloaded from Amazon Orders)', mandatory: true, reason: 'Proves contract of sale and transaction amount' },
      { item: 'Return Pickup Receipt / Tracking Confirmation', mandatory: true, reason: 'Confirms product was surrendered to Amazon courier' },
      { item: 'Customer Support Chat Transcript / Email Confirmation', mandatory: true, reason: 'Documents refund promise and acknowledgment' },
      { item: 'Bank Account Statement (relevant period)', mandatory: true, reason: 'Demonstrates non-receipt of credited funds' }
    ],
    officialReferences: [
      {
        title: 'Consumer Protection (E-Commerce) Rules, 2020',
        authority: 'Department of Consumer Affairs, Govt. of India',
        url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection/consumer-protection-e-commerce-rules-2020',
        notes: 'Rule 4(4)–4(5): grievance officer, acknowledgement within 48 hours, redressal within one month.'
      },
      {
        title: 'National Consumer Helpline (NCH / INGRAM)',
        authority: 'Ministry of Consumer Affairs',
        url: 'https://consumerhelpline.gov.in',
        notes: 'Toll-free 1915 or Web portal grievance registration.'
      }
    ],
    escalationPathways: [
      { level: 'Level 1', target: 'Amazon In-App Customer Support & Chat', window: 'Suggested follow-up: 72 hours' },
      { level: 'Level 2', target: 'Amazon Grievance Officer (grievance-officer@amazon.in)', window: '48 hours ack / one month redressal (Rule 4(5))' },
      { level: 'Level 3', target: 'National Consumer Helpline (NCH 1915)', window: 'No official resolution deadline; follow up on your docket' },
      { level: 'Level 4', target: 'District Consumer Commission via e-Jagriti', window: 'Formal adjudication' }
    ]
  },
  {
    slug: 'flipkart-wrong-product',
    title: 'Received Wrong or Damaged Product on Flipkart: How to Resolve',
    category: 'Wrong / Damaged Items',
    readTime: '5 min read',
    platform: 'Flipkart',
    summary: 'Essential procedures when the item inside your Flipkart parcel differs from what you ordered or arrives broken, counterfeit, or with missing accessories.',
    problemExplanation: 'Wrong product deliveries frequently occur due to warehouse sorting errors or seller substitution. E-commerce sellers in India are legally obligated under the Consumer Protection Act 2019 to deliver goods that conform to the exact merchant listing.',
    commonScenarios: [
      'Ordered smartphone/laptop, parcel contained detergent bars or dummy model',
      'Clothing size/color/brand completely mismatched with order details',
      'Refurbished or opened seal box delivered as brand new',
      'Return request rejected by seller claiming "customer swapped item"'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Photograph All Sides & Keep Original Packaging',
        description: 'Immediately photograph the outer box showing shipping label, barcode, IMEI/Serial number, and inner contents.',
        tips: 'Do not discard outer courier polythene or bubble wrap.'
      },
      {
        step: 2,
        title: 'Raise Return Request within Policy Window',
        description: 'Initiate return under "Wrong Item Delivered" or "Item Defective/Damaged" within the return window shown on your order/product page — it varies by category.',
        tips: 'Upload clear photos directly into the Flipkart app.'
      },
      {
        step: 3,
        title: 'Handle Pickup Rejection or Verification Call',
        description: 'If the delivery executive refuses pickup during doorstep verification, record the dispute in writing on the courier app and email Flipkart support.',
        tips: 'Document the courier executive name and pickup attempt timestamp.'
      },
      {
        step: 4,
        title: 'Escalate to Nodal / Grievance Officer',
        description: 'Send formal complaint to grievance.officer@flipkart.com with full photo dossier.',
        tips: 'Cite Section 2(47) of Consumer Protection Act 2019 regarding unfair trade practices.'
      }
    ],
    evidenceChecklist: [
      { item: 'Unboxing Video / High-Resolution Photos of Item & Packaging', mandatory: true, reason: 'Essential evidence proving what was actually received' },
      { item: 'Outer Box Shipping Label with Barcode & Tracking Number', mandatory: true, reason: 'Links the physical package to the order ID' },
      { item: 'Original Tax Invoice', mandatory: true, reason: 'Confirms item description and price paid' },
      { item: 'Customer Care Ticket Number', mandatory: true, reason: 'Proves prompt reporting within return window' }
    ],
    officialReferences: [
      {
        title: 'Consumer Protection Act, 2019 - Defective Goods & Unfair Trade Practice',
        authority: 'Ministry of Consumer Affairs',
        url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection',
        notes: 'Section 2(10) Defect, Section 2(11) Deficiency, Section 2(47) Unfair Trade Practice.'
      }
    ],
    escalationPathways: [
      { level: 'Level 1', target: 'Flipkart Help Center Request', window: 'Suggested follow-up: 72 hours' },
      { level: 'Level 2', target: 'Flipkart Grievance Redressal (grievance.officer@flipkart.com)', window: '48 hours ack / one month redressal (Rule 4(5))' },
      { level: 'Level 3', target: 'National Consumer Helpline (NCH)', window: 'No official resolution deadline' }
    ]
  },
  {
    slug: 'meesho-return-rejected',
    title: 'Meesho Return Rejected or Pickup Failed: Comprehensive Action Guide',
    category: 'Returns & Pickups',
    readTime: '5 min read',
    platform: 'Meesho',
    summary: 'How to contest rejected returns or false "customer not available" pickup status on Meesho reseller and marketplace orders.',
    problemExplanation: 'Meesho operates an open marketplace with independent third-party suppliers and 3PL courier partners. Disputes often arise when delivery agents falsely mark pickups as failed or suppliers dispute the condition of returned goods.',
    commonScenarios: [
      'Delivery agent marked "Customer unavailable" without calling or visiting',
      'Supplier rejected return claim alleging worn or altered garment',
      'Wrong color/size delivered but app says item is non-returnable'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Preserve Call Logs and CCTV / Doorstep Evidence',
        description: 'If a pickup was falsely marked failed, screenshot your phone call history proving no courier agent attempted contact.',
        tips: 'Take a timestamped photo of the packed product ready for pickup.'
      },
      {
        step: 2,
        title: 'Contact Meesho In-App Support with Barcode Photos',
        description: 'Provide images of the product with Meesho barcode sticker intact.',
        tips: 'Request re-attempt of pickup with priority tag.'
      },
      {
        step: 3,
        title: 'Formal Escalation to Meesho Grievance Officer',
        description: 'Email legalsupport@meesho.com (Meesho\'s official grievance contact, checked 30 Dec 2026) with order details and call log screenshots.',
        tips: 'Provide UPI ID or bank account details registered on the app.'
      }
    ],
    evidenceChecklist: [
      { item: 'Order Summary & Invoice from Meesho App', mandatory: true, reason: 'Proves purchase and seller identity' },
      { item: 'Clear Photos of Product with Meesho Tag / Barcode', mandatory: true, reason: 'Confirms product was not used or altered' },
      { item: 'Call Log Screenshot on Scheduled Pickup Date', mandatory: false, reason: 'Disproves false "Customer Unreachable" claims' }
    ],
    officialReferences: [
      {
        title: 'Consumer Protection (E-Commerce) Rules, 2020 - Marketplace Liability',
        authority: 'Govt. of India',
        url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection/consumer-protection-e-commerce-rules-2020',
        notes: 'Marketplaces must provide clear grievance mechanisms for seller disputes.'
      }
    ],
    escalationPathways: [
      { level: 'Level 1', target: 'Meesho In-App Support', window: 'Suggested follow-up: 72 hours' },
      { level: 'Level 2', target: 'Meesho Grievance Officer (legalsupport@meesho.com)', window: '48 hours ack / one month redressal' },
      { level: 'Level 3', target: 'NCH 1915', window: 'No official resolution deadline; follow up on your docket' }
    ]
  },
  {
    slug: 'myntra-return-rejected',
    title: 'Myntra Return Rejected at Doorstep QC: How to Appeal',
    category: 'Fashion & QC Disputes',
    readTime: '4 min read',
    platform: 'Myntra',
    summary: 'Guidelines for resolving Doorstep Quality Check (QC) failures and tag mismatch issues on Myntra clothing and footwear.',
    problemExplanation: 'Myntra employs rigorous doorstep QC checks where delivery agents inspect brand tags, wash care labels, and signs of use. Rejections occasionally occur on genuine items due to missing brand tags from original dispatch.',
    commonScenarios: [
      'Item delivered without brand tag, now pickup agent refuses return citing missing tag',
      'Size mismatch or shoe box damaged during transit leading to return rejection',
      'Return marked as received at warehouse but refund withheld for QC mismatch'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Highlight Missing Tag at Delivery Time',
        description: 'If an item is delivered with damaged or missing tags, immediately raise a ticket on the date of delivery before attempting a return.',
        tips: 'Photograph the garment immediately with the courier polybag.'
      },
      {
        step: 2,
        title: 'Request Doorstep QC Override',
        description: 'Contact Myntra customer care to request a supervisor override or warehouse return pickup.',
        tips: 'Reference your delivery-date ticket number.'
      },
      {
        step: 3,
        title: 'Escalate to Myntra Grievance Redressal Officer',
        description: 'Send formal complaint to customergrievance@myntra.com (Myntra\'s official grievance page, checked 30 Dec 2026) with all photo records.',
        tips: 'Rule 4(5) of the E-Commerce Rules, 2020: acknowledgement within 48 hours, redressal within one month.'
      }
    ],
    evidenceChecklist: [
      { item: 'Order & Invoice Copy', mandatory: true, reason: 'Validates purchase and return window eligibility' },
      { item: 'Photos of garment condition and labels', mandatory: true, reason: 'Proves garment is unworn and unwashed' },
      { item: 'Customer Care Chat Logs', mandatory: true, reason: 'Shows timely notification of defective packaging' }
    ],
    officialReferences: [
      {
        title: 'Consumer Protection Act, 2019',
        authority: 'Ministry of Consumer Affairs',
        url: 'https://consumeraffairs.nic.in',
        notes: 'Protects consumer right to return non-conforming goods.'
      }
    ],
    escalationPathways: [
      { level: 'Level 1', target: 'Myntra App Support Chat', window: 'Suggested follow-up: 72 hours' },
      { level: 'Level 2', target: 'Myntra Grievance Officer (customergrievance@myntra.com)', window: '48 hours ack / one month redressal' },
      { level: 'Level 3', target: 'NCH 1915', window: 'No official resolution deadline' }
    ]
  },
  {
    slug: 'how-to-file-consumer-complaint-india',
    title: 'How to File a Consumer Dispute in India (Grievance Officer, NCH & e-Jagriti)',
    category: 'Legal & Regulatory Guides',
    readTime: '8 min read',
    summary: 'A structured walkthrough of Indian consumer redressal routes: platform grievance officer, National Consumer Helpline (NCH 1915), and e-Jagriti consumer commission filing.',
    problemExplanation: 'The Consumer Protection Act, 2019 and E-Commerce Rules, 2020 set out escalation routes. Working through them in order, with evidence, keeps your complaint traceable.',
    commonScenarios: [
      'Company stops responding to customer care tickets',
      'High-value electronics or vehicle service failure exceeding ₹10,000+',
      'Unfair cancellation charges or refusal of warranty service'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Tier 1: Internal Platform Grievance Officer',
        description: 'Rule 4(4) of the E-Commerce Rules, 2020 requires e-commerce entities to appoint a grievance officer and display their name, contact details and designation.',
        tips: 'Rule 4(5): acknowledgement within 48 hours, redressal within one month.'
      },
      {
        step: 2,
        title: 'Tier 2: National Consumer Helpline (NCH / INGRAM)',
        description: 'Operated by the Department of Consumer Affairs as a pre-litigation channel. Register at consumerhelpline.gov.in, call 1915 or 1800-11-4000, or use WhatsApp/SMS 8800001915.',
        tips: 'Always save your NCH Docket Number (e.g. DOC-XXXXXX).'
      },
      {
        step: 3,
        title: 'Tier 3: Formal Complaint via e-Jagriti (Consumer Commission)',
        description: 'For contested claims or compensation, file through the official e-Jagriti portal (e-jagriti.gov.in), which integrates the earlier e-Daakhil system. Check jurisdiction, court fee and the two-year limitation under Section 69 before filing.',
        tips: 'Many consumers file themselves; consider legal advice for high-value or contested claims.'
      }
    ],
    evidenceChecklist: [
      { item: 'Tax Invoice / Proof of Transaction', mandatory: true, reason: 'Establishes consumer-seller relationship under Section 2(7)' },
      { item: 'Complete Chronological Communications', mandatory: true, reason: 'Documents grievance history and attempts at amicable resolution' },
      { item: 'Evidence of Defect / Non-Performance', mandatory: true, reason: 'Substantiates claim of deficiency in service' }
    ],
    officialReferences: [
      {
        title: 'National Consumer Helpline Portal',
        authority: 'Department of Consumer Affairs, Govt. of India',
        url: 'https://consumerhelpline.gov.in',
        notes: 'Pre-litigation grievance channel; call 1915 / 1800-11-4000.'
      },
      {
        title: 'e-Jagriti Portal',
        authority: 'Department of Consumer Affairs / NIC',
        url: 'https://e-jagriti.gov.in',
        notes: 'Unified consumer commission filing portal (launched 1 Jan 2025; integrates e-Daakhil).'
      }
    ],
    escalationPathways: [
      { level: 'Tier 1', target: 'Company Grievance Officer', window: '48h ack / one month redressal (Rule 4(5))' },
      { level: 'Tier 2', target: 'National Consumer Helpline (NCH 1915)', window: 'No official resolution deadline' },
      { level: 'Tier 3', target: 'District Consumer Commission (e-Jagriti)', window: 'Commission process; check limitation (Section 69)' }
    ]
  },
  {
    slug: 'swiggy-zomato-order-dispute',
    title: 'Food Delivery Disputes (Swiggy & Zomato): Missing Items & Stale Food',
    category: 'Quick Commerce & Food',
    readTime: '4 min read',
    summary: 'Practical guide for dealing with undelivered food, missing dishes, spilled packages, and chatbot resolution roadblocks on food aggregator apps.',
    problemExplanation: 'Automated AI chatbots on food delivery apps often offer low token refunds or refuse claims if multiple tickets have been raised. Having photo proof and an itemized breakdown of missing components is vital for human agent review.',
    commonScenarios: [
      'Order marked delivered by rider but never reached address',
      'Part of multi-item meal missing (e.g. main course missing in combo)',
      'Food delivered in spilled, unhygienic, or spoiled state',
      'Automated bot closed ticket stating "Order delivered per GPS"'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Report as soon as you notice the problem',
        description: 'Take immediate photos of the delivery bag, restaurant receipt sticker, and delivered items side-by-side.',
        tips: 'Do not discard food packaging until photos are captured.'
      },
      {
        step: 2,
        title: 'Request Human Agent Escalation',
        description: 'In the support chat, type "Connect with agent" or request supervisor review with photos.',
        tips: 'Specify the exact missing item and bill amount.'
      },
      {
        step: 3,
        title: 'Escalate to Platform Grievance Redressal',
        description: 'Email grievance@zomato.com for Zomato (official terms, checked 30 Dec 2026). For Swiggy, grievances@swiggy.in is listed in its privacy policy for policy/grievance queries — use in-app support first for order issues. Include order ID, restaurant name, and photos.',
        tips: 'For food safety hazards, cite FSSAI guidelines.'
      }
    ],
    evidenceChecklist: [
      { item: 'Order Bill / Digital Invoice', mandatory: true, reason: 'Itemizes ordered dishes and taxes' },
      { item: 'Photo of Delivered Container / Tamper Seal', mandatory: true, reason: 'Shows damage or missing items' },
      { item: 'Chat Screenshot with Support Bot', mandatory: true, reason: 'Documents immediate complaint within timeline' }
    ],
    officialReferences: [
      {
        title: 'Food Safety and Standards Authority of India (FSSAI)',
        authority: 'FSSAI, Ministry of Health and Family Welfare',
        url: 'https://www.fssai.gov.in',
        notes: 'FSSAI Consumer Portal / Toll Free: 1800112100 for adulterated or unsafe food.'
      }
    ],
    escalationPathways: [
      { level: 'Level 1', target: 'In-App Support Chat', window: 'Report promptly; no official minute deadline' },
      { level: 'Level 2', target: 'Platform Grievance Desk', window: '48 hours ack / one month redressal' },
      { level: 'Level 3', target: 'NCH 1915 / FSSAI Food Safety Connect (1800112100)', window: 'No official resolution deadline' }
    ]
  },
  {
    slug: 'blinkit-zepto-missing-item',
    title: 'Quick Commerce (Blinkit & Zepto) Refund & Missing Item Guide',
    category: 'Quick Commerce & Food',
    readTime: '4 min read',
    summary: 'How to recover refunds for missing items, damaged produce, or expired groceries delivered in 10-minute quick commerce deliveries.',
    problemExplanation: 'High delivery speed in dark stores can cause picker errors where packets are missed or expired dairy/produce is packed. Automated refund requests may occasionally be flagged by fraud prevention algorithms if not properly documented.',
    commonScenarios: [
      'Ordered 8 grocery items, bag contained only 6 items',
      'Perishable milk / vegetables delivered expired or rotten',
      'App displays delivery completed but delivery partner never arrived'
    ],
    stepByStepAction: [
      {
        step: 1,
        title: 'Check Items Immediately at Doorstep',
        description: 'Open the bag immediately upon receiving and verify items against the digital delivery note.',
        tips: 'Photograph expired date prints and batch numbers.'
      },
      {
        step: 2,
        title: 'Raise Item-Specific Ticket in App',
        description: 'Select the exact missing or spoiled item under "Need help with order".',
        tips: 'Choose refund to original payment source or instant store wallet.'
      },
      {
        step: 3,
        title: 'Escalate if automated resolution fails',
        description: 'For Zepto, email grievances@zeptonow.com (official terms, checked 30 Dec 2026). For Blinkit, no main-platform grievance email could be verified on blinkit.com on 30 Dec 2026 — the unverified address was removed; use in-app help and the official Blinkit privacy page.',
        tips: 'Include order timestamp and bag barcode.'
      }
    ],
    evidenceChecklist: [
      { item: 'In-App Digital Invoice', mandatory: true, reason: 'Confirms item list and delivery batch' },
      { item: 'Photo of item with visible Expiry Date / Batch', mandatory: true, reason: 'Evidence of expired or rotten goods' }
    ],
    officialReferences: [
      {
        title: 'Legal Metrology (Packaged Commodities) Rules',
        authority: 'Department of Consumer Affairs',
        url: 'https://consumeraffairs.nic.in',
        notes: 'Mandatory declaration of MRP, expiry date, and net quantity.'
      }
    ],
    escalationPathways: [
      { level: 'Level 1', target: 'In-App Help Desk', window: 'Report promptly' },
      { level: 'Level 2', target: 'Grievance Officer (Zepto) / official help (Blinkit)', window: '48 hours ack / one month redressal' },
      { level: 'Level 3', target: 'NCH 1915', window: 'No official resolution deadline' }
    ]
  }
];
