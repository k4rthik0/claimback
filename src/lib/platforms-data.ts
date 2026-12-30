import { Platform, OfficialSource } from './types';

// Contacts below were checked on 30 Dec 2026 against each company's own
// privacy policy, terms, or grievance page (source_url per platform).
// Return windows and refund timelines vary by product/order, so none are
// stated here — check the window shown on your order page.
const CHECKED = '2026-12-30T00:00:00Z';
const RULE_NOTE = 'Rule 4(5), Consumer Protection (E-Commerce) Rules, 2020: acknowledgement within 48 hours, redressal within one month.';
const POLICY_NOTE = 'Return/refund windows vary by product and order — check the window shown on your order page.';

export const PLATFORMS_DATA: Platform[] = [
  {
    id: 'plat_amazon_in', slug: 'amazon-india', name: 'Amazon India', logo: 'A', category: 'ecommerce',
    support_url: 'https://www.amazon.in/gp/help/customer/display.html',
    grievance_information: {
      officer_name: 'Iniyan R, Grievance Officer, Amazon Seller Services Private Limited',
      email: 'grievance-officer@amazon.in',
      address: 'Amazon Seller Services Private Limited, Nos. 1401 to 1421, 14th Floor Block-E, International Trade Tower, Nehru Place, New Delhi 110019, India',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.amazon.in/gp/help/customer/display.html?nodeId=202056900',
      checked_at: CHECKED,
      scope_note: 'Listed in Amazon India privacy material; raise order issues in Your Orders first.',
    },
    official_policy_url: 'https://www.amazon.in/gp/help/customer/display.html',
    official_consumer_information: POLICY_NOTE,
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_flipkart', slug: 'flipkart', name: 'Flipkart', logo: 'F', category: 'ecommerce',
    support_url: 'https://www.flipkart.com/helpcentre',
    grievance_information: {
      officer_name: 'Mr Karthik R, Associate Director, Flipkart Internet Pvt Ltd',
      email: 'grievance.officer@flipkart.com',
      address: 'Flipkart Internet Pvt Ltd, Block B (Begonia), 7th Floor, Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Varthur Hobli, Bengaluru East Taluk, Bengaluru District, Karnataka 560103, India. Phone: 044-45614700 (Mon-Sat 9:00-18:00)',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.flipkart.com/pages/grievance-redressal-mechanism',
      checked_at: CHECKED,
      scope_note: 'Privacy grievances go to a separate address on Flipkart\u2019s privacy page.',
    },
    official_policy_url: 'https://www.flipkart.com/pages/grievance-redressal-mechanism',
    official_consumer_information: POLICY_NOTE,
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_meesho', slug: 'meesho', name: 'Meesho', logo: 'M', category: 'ecommerce',
    support_url: 'https://www.meesho.com/legal/privacy?embed=true',
    grievance_information: {
      officer_name: 'Murthy S.N, Grievance Officer, Meesho',
      email: 'legalsupport@meesho.com',
      address: '3rd Floor, Wing-E, Helios Business Park, Kadubeesanahalli Village, Varthur Hobli, Outer Ring Road, Bellandur, Bangalore, Bangalore South, Karnataka, India 560103',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.meesho.com/legal/privacy?embed=true',
      checked_at: CHECKED,
      scope_note: 'General grievance contact. caremppl@meesho.com is only for Meesho Payments (MPPL) lending/payment matters.',
    },
    official_policy_url: 'https://www.meesho.com/legal/cancellation',
    official_consumer_information: POLICY_NOTE,
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_myntra', slug: 'myntra', name: 'Myntra', logo: 'M', category: 'ecommerce',
    support_url: 'https://www.myntra.com/grievanceredressal',
    grievance_information: {
      officer_name: 'Mr. Arshwaal Singh, Sr Manager - CC - Escalation Desk, Myntra Designs Pvt Ltd',
      email: 'customergrievance@myntra.com',
      address: 'Myntra Designs Pvt Ltd, Alyssa, Begonia and Clover, Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Varthur Hobli, Bengaluru, Karnataka 560103, India. Phone: 080-40011450 (Mon-Fri 9:00-18:00)',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.myntra.com/grievanceredressal',
      checked_at: CHECKED,
    },
    official_policy_url: 'https://www.myntra.com/grievanceredressal',
    official_consumer_information: POLICY_NOTE,
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_swiggy', slug: 'swiggy', name: 'Swiggy', logo: 'S', category: 'food_delivery',
    support_url: 'https://www.swiggy.com/privacy-policy',
    grievance_information: {
      officer_name: 'Grievance Officer, Swiggy Limited',
      email: 'grievances@swiggy.in',
      address: 'Survey No.14, No. 158, 3rd-6th Floor, Tower I, Sumadhura Capitol Towers, Pattanduru Agrahara Village, K.R. Puram Hobli, Bangalore East Taluk, Bengaluru, Karnataka 560066, India',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.swiggy.com/privacy-policy',
      checked_at: CHECKED,
      scope_note: 'Listed in Swiggy\u2019s privacy policy for policy/grievance queries; use in-app support first for order issues.',
    },
    official_policy_url: 'https://www.swiggy.com/privacy-policy',
    official_consumer_information: 'Report missing/wrong items in the app as soon as you notice, with photos.',
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_zomato', slug: 'zomato', name: 'Zomato', logo: 'Z', category: 'food_delivery',
    support_url: 'https://www.zomato.com/policies/terms-of-service',
    grievance_information: {
      officer_name: 'Swati Chauhan, Grievance Officer, Eternal Limited (formerly Zomato Limited)',
      email: 'grievance@zomato.com',
      address: 'Pioneer Square, Ground Floor, Golf Course Extension, Gurugram, Haryana 122102, India. Phone: 011 41171443 (Mon-Fri 09:00-18:00)',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.zomato.com/policies/terms-of-service',
      checked_at: CHECKED,
      scope_note: 'Zomato terms ask you to raise the issue in chat / order@zomato.com first and quote the ticket number when escalating.',
    },
    official_policy_url: 'https://www.zomato.com/policies/terms-of-service',
    official_consumer_information: 'Food safety concerns can also be reported to FSSAI (Food Safety Connect, toll-free 1800112100).',
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_blinkit', slug: 'blinkit', name: 'Blinkit', logo: 'B', category: 'quick_commerce',
    support_url: 'https://blinkit.com/privacy',
    grievance_information: {
      officer_name: 'Blink Commerce Private Limited',
      // No main-platform grievance email verified on blinkit.com on 30 Dec 2026.
      // The previously listed nodal address was removed rather than presented
      // as a grievance contact. Bistro by Blinkit terms list a grievance
      // officer for that service only, so it is not shown as the main contact.
      address: undefined,
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://blinkit.com/privacy',
      checked_at: CHECKED,
      scope_note: 'Unverified grievance email removed 30 Dec 2026. Use in-app help; privacy queries: privacy@blinkit.com per Blinkit\u2019s privacy policy.',
    },
    official_policy_url: 'https://blinkit.com/privacy',
    official_consumer_information: 'Report missing/damaged/expired items in the app as soon as you notice, with photos.',
    last_verified_at: CHECKED, active: true,
  },
  {
    id: 'plat_zepto', slug: 'zepto', name: 'Zepto', logo: 'Z', category: 'quick_commerce',
    support_url: 'https://www.zepto.com/s/terms-of-use-zmpl-copy',
    grievance_information: {
      officer_name: 'Mr. Zubair Shaikh, Associate Director, Grievance cum Nodal Officer, Zepto Marketplace Private Limited',
      email: 'grievances@zeptonow.com',
      address: 'First Floor, 773, Sarjapur Main Road, Kaikondarahalli, Bengaluru, Karnataka 560103, India. Phone: 9228853846 (Mon-Sat 09:00-18:00)',
      tat_hours: 48, notes: RULE_NOTE,
      source_url: 'https://www.zepto.com/s/terms-of-use-zmpl-copy',
      checked_at: CHECKED,
      scope_note: 'Zepto terms: order issues first via in-app chat; support@zeptonow.com is the support address.',
    },
    official_policy_url: 'https://www.zepto.com/s/terms-of-use-zmpl-copy',
    official_consumer_information: 'Report missing/damaged/expired items in the app as soon as you notice, with photos.',
    last_verified_at: CHECKED, active: true,
  },
];

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    id: 'src_cpa_2019',
    title: 'Consumer Protection Act, 2019',
    authority: 'Ministry of Consumer Affairs, Food and Public Distribution, Government of India',
    url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection',
    citation: 'Act No. 35 of 2019 (Section 69: two-year limitation from cause of action)',
    description: 'Framework for consumer rights, defective goods, deficiency in services and unfair trade practices.',
  },
  {
    id: 'src_ecommerce_rules_2020',
    title: 'Consumer Protection (E-Commerce) Rules, 2020',
    authority: 'Department of Consumer Affairs, Government of India',
    url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection/consumer-protection-e-commerce-rules-2020',
    citation: 'G.S.R. 462(E), Rule 4(4)-4(5)',
    description: 'E-commerce entities must appoint a grievance officer; acknowledgement within 48 hours and redressal within one month.',
  },
  {
    id: 'src_nch',
    title: 'National Consumer Helpline (NCH)',
    authority: 'Department of Consumer Affairs, Government of India',
    url: 'https://consumerhelpline.gov.in',
    citation: 'Call 1915 or 1800-11-4000; SMS/WhatsApp 8800001915',
    description: 'Official pre-litigation grievance channel. No official resolution deadline is promised.',
  },
  {
    id: 'src_ejagriti',
    title: 'e-Jagriti Portal',
    authority: 'Department of Consumer Affairs / National Informatics Centre',
    url: 'https://e-jagriti.gov.in',
    citation: 'Launched 1 January 2025; integrates e-Daakhil and other consumer commission systems',
    description: 'Official online route for filing consumer commission complaints. Check jurisdiction, fee and limitation before filing.',
  },
  {
    id: 'src_rbi_ombudsman',
    title: 'RBI Integrated Ombudsman Scheme',
    authority: 'Reserve Bank of India',
    url: 'https://cms.rbi.org.in',
    citation: 'Reserve Bank - Integrated Ombudsman Scheme, 2021',
    description: 'For unresolved bank/payment-service complaints after complaining to the regulated entity first.',
  },
];
