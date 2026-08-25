import { Platform, OfficialSource } from './types';

export const PLATFORMS_DATA: Platform[] = [
  {
    id: 'plat_amazon_in',
    slug: 'amazon-india',
    name: 'Amazon India',
    logo: '🛍️',
    category: 'ecommerce',
    support_url: 'https://www.amazon.in/gp/help/customer/display.html',
    grievance_information: {
      officer_name: 'Grievance Officer, Amazon Seller Services Pvt Ltd',
      email: 'grievance-officer@amazon.in',
      address: 'Brigade Gateway, 8th Floor, 26/1, Dr. Rajkumar Road, Malleshwaram (W), Bangalore 560055, Karnataka, India',
      tat_hours: 48,
      notes: 'Under Consumer Protection (E-Commerce) Rules, 2020, acknowledgment must be sent within 48 hours and redressed within 1 month.'
    },
    official_policy_url: 'https://www.amazon.in/gp/help/customer/display.html?nodeId=GKM69DUUYKQWKWX7',
    official_consumer_information: 'Amazon A-to-z Guarantee covers items sold and fulfilled by third-party sellers when items are not delivered, materially different, or damaged.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_flipkart',
    slug: 'flipkart',
    name: 'Flipkart',
    logo: '🛒',
    category: 'ecommerce',
    support_url: 'https://www.flipkart.com/helpcentre',
    grievance_information: {
      officer_name: 'Grievance Officer, Flipkart Internet Private Limited',
      email: 'grievance.officer@flipkart.com',
      address: 'Buildings Alyssa, Begonia & Clove Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Bengaluru 560103, Karnataka, India',
      tat_hours: 48,
      notes: 'Level 2 escalation after customer support ticket remains unresolved for over 72 hours.'
    },
    official_policy_url: 'https://www.flipkart.com/pages/returnpolicy',
    official_consumer_information: 'Flipkart 7-day to 10-day return policy applies depending on category (electronics, fashion, grocery). Requires unboxing proof for high-value items.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_meesho',
    slug: 'meesho',
    name: 'Meesho',
    logo: '📦',
    category: 'ecommerce',
    support_url: 'https://www.meesho.com/contact-us',
    grievance_information: {
      officer_name: 'Grievance Officer, Fashnear Technologies Pvt Ltd',
      email: 'grievance-officer@meesho.com',
      address: '06-105-B, 06-102, (138 Move In) Ground Floor, Vaishnavi Signature, No. 78/9, Outer Ring Road, Bellandur, Bengaluru 560103, Karnataka, India',
      tat_hours: 48,
      notes: 'For return disputes where delivery partner marked pickup failed or seller rejected return.'
    },
    official_policy_url: 'https://www.meesho.com/legal/returns',
    official_consumer_information: 'Meesho 7-day return policy. In case of wrong or damaged product, photos of product along with shipping label/barcode are required.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_myntra',
    slug: 'myntra',
    name: 'Myntra',
    logo: '👗',
    category: 'ecommerce',
    support_url: 'https://www.myntra.com/contactus',
    grievance_information: {
      officer_name: 'Grievance Redressal Officer, Myntra Designs Private Limited',
      email: 'grievanceofficer@myntra.com',
      address: 'Buildings Alyssa, Begonia & Clover, Embassy Tech Village, Outer Ring Road, Bengaluru 560103, Karnataka, India',
      tat_hours: 48,
      notes: 'Escalation channel for return quality check rejections, missing tags disputes, and refund delays.'
    },
    official_policy_url: 'https://www.myntra.com/returnpolicy',
    official_consumer_information: '14-day to 30-day return window on eligible items. Products must be unused with original tags intact.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_swiggy',
    slug: 'swiggy',
    name: 'Swiggy',
    logo: '🍲',
    category: 'food_delivery',
    support_url: 'https://www.swiggy.com/support',
    grievance_information: {
      officer_name: 'Grievance Redressal Officer, Bundl Technologies Private Limited',
      email: 'grievances@swiggy.in',
      address: 'Tower D, 9th Floor, IBC Knowledge Park, Bannerghatta Main Road, Bengaluru 560029, Karnataka, India',
      tat_hours: 48,
      notes: 'For missing items, stale food, non-delivery or Instamart item condition disputes.'
    },
    official_policy_url: 'https://www.swiggy.com/terms-and-conditions',
    official_consumer_information: 'Immediate dispute logging within 2 hours of delivery recommended with photo proof of packaging and items received.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_zomato',
    slug: 'zomato',
    name: 'Zomato',
    logo: '🍕',
    category: 'food_delivery',
    support_url: 'https://www.zomato.com/contact',
    grievance_information: {
      officer_name: 'Grievance Officer, Zomato Limited',
      email: 'grievanceofficer@zomato.com',
      address: 'Ground Floor, 12A, 94 Meghdoot, Nehru Place, New Delhi 110019, India',
      tat_hours: 48,
      notes: 'For food quality complaints, spurious deliveries, incorrect billing, and restaurant cancellation penalties.'
    },
    official_policy_url: 'https://www.zomato.com/policies/terms-of-service',
    official_consumer_information: 'Food safety and hygiene concerns can also be reported directly to FSSAI via 1800112100.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_blinkit',
    slug: 'blinkit',
    name: 'Blinkit',
    logo: '⚡',
    category: 'quick_commerce',
    support_url: 'https://blinkit.com/contact-us',
    grievance_information: {
      officer_name: 'Grievance Redressal Officer, Blink Commerce Private Limited',
      email: 'nodal@blinkit.com',
      address: 'Building 10C, DLF Cyber City, Phase 2, Gurugram 122002, Haryana, India',
      tat_hours: 48,
      notes: 'Quick commerce delivery disputes (missing packet, damaged perishables, expired goods).'
    },
    official_policy_url: 'https://blinkit.com/terms',
    official_consumer_information: 'Perishable goods disputes require prompt reporting upon delivery with item batch number & photo evidence.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  },
  {
    id: 'plat_zepto',
    slug: 'zepto',
    name: 'Zepto',
    logo: '🥕',
    category: 'quick_commerce',
    support_url: 'https://www.zeptonow.com/support',
    grievance_information: {
      officer_name: 'Grievance Officer, KiranaKart Technologies Pvt Ltd',
      email: 'grievance.officer@zeptonow.com',
      address: 'WeWork, Vi-John Tower, Phase 3, Udyog Vihar, Gurugram 122016, Haryana, India',
      tat_hours: 48,
      notes: 'For missing grocery items, underweight produce, or non-delivery of 10-minute orders.'
    },
    official_policy_url: 'https://www.zeptonow.com/policies/terms',
    official_consumer_information: 'Immediate in-app chat escalation with item photo and digital bill receipt is required for speedy wallet refund.',
    last_verified_at: '2026-08-01T00:00:00Z',
    active: true,
  }
];

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    id: 'src_cpa_2019',
    title: 'Consumer Protection Act, 2019',
    authority: 'Ministry of Consumer Affairs, Food and Public Distribution, Government of India',
    url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection',
    citation: 'Act No. 35 of 2019',
    description: 'Statutory framework establishing rights of consumers against unfair trade practices, defective goods, and deficiency in services.'
  },
  {
    id: 'src_ecommerce_rules_2020',
    title: 'Consumer Protection (E-Commerce) Rules, 2020',
    authority: 'Department of Consumer Affairs, Government of India',
    url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection/consumer-protection-e-commerce-rules-2020',
    citation: 'G.S.R. 462(E)',
    description: 'Mandates appointment of nodal grievance officers, 48-hour response acknowledgement, and 30-day dispute resolution timeline for e-commerce entities.'
  },
  {
    id: 'src_nch',
    title: 'National Consumer Helpline (NCH / INGRAM)',
    authority: 'Department of Consumer Affairs, Government of India',
    url: 'https://consumerhelpline.gov.in',
    citation: 'Toll-Free: 1915 / SMS to 8800001915',
    description: 'Official pre-litigation alternate dispute resolution platform operated by the Government of India.'
  },
  {
    id: 'src_edaakhil',
    title: 'e-Daakhil Consumer Grievance Portal',
    authority: 'National Consumer Disputes Redressal Commission (NCDRC)',
    url: 'https://edaakhil.nic.in',
    citation: 'Digital Filing System for District, State, and National Consumer Commissions',
    description: 'Official online portal for filing formal consumer commission complaints across India without mandatory physical presence.'
  },
  {
    id: 'src_rbi_ombudsman',
    title: 'RBI Integrated Ombudsman Scheme',
    authority: 'Reserve Bank of India',
    url: 'https://cms.rbi.org.in',
    citation: 'Reserve Bank - Integrated Ombudsman Scheme, 2021',
    description: 'For unresolved payment gateway, UPI failure, unauthorized debit, or merchant refund crediting disputes.'
  }
];
