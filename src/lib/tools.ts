import { PLATFORMS_DATA } from './platforms-data';

export type Tone = 'polite' | 'firm';
export type Lang = 'en' | 'hi' | 'ml';
export interface DraftInput {
  platformSlug: string; name: string; orderId: string; amount: string;
  date: string; issue: string; ticketId?: string; tone: Tone; lang: Lang;
}
export const platformBySlug = (slug: string) =>
  PLATFORMS_DATA.find(p => p.slug === slug) || PLATFORMS_DATA[0];

export function evidenceChecklist(slug: string): string[] {
  const base = ['Tax invoice / order summary', 'Payment proof (UTR / reference)', 'Support chat or email with ticket ID'];
  if (['swiggy', 'zomato', 'blinkit', 'zepto'].includes(slug))
    return [...base, 'Photo of delivered items / packaging', 'Photo of expiry date & batch (if expired/spoiled)'];
  return [...base, 'Photos of item with shipping label (wrong/damaged)', 'Return pickup AWB slip (if returned)', 'Bank statement excerpt (if refund not credited)'];
}

export function deadlines(sentAt: Date) {
  const ack = new Date(sentAt.getTime() + 48 * 3600e3);
  const redress = new Date(sentAt); redress.setMonth(redress.getMonth() + 1);
  return { ack, redress };
}
export const fmtDate = (d: Date) =>
  d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export function buildDraft(i: DraftInput): { subject: string; body: string; email: string } {
  const p = platformBySlug(i.platformSlug);
  const email = p.grievance_information.email || '';
  const amt = i.amount ? `₹${i.amount}` : '[amount]';
  const subject = `Grievance: Order ${i.orderId || '[order ID]'} — ${p.name} — refund of ${amt}`;
  if (i.lang === 'hi') {
    const firm = i.tone === 'firm'
      ? 'कृपया 48 घंटे के भीतर इस शिकायत की लिखित पावती दें और एक महीने के भीतर निवारण करें, जैसा कि उपभोक्ता संरक्षण (ई-कॉमर्स) नियम, 2020 के नियम 4(5) में प्रावधान है। यदि निवारण नहीं हुआ तो मैं राष्ट्रीय उपभोक्ता हेल्पलाइन (1915) पर शिकायत दर्ज करूँगा/करूँगी।'
      : 'कृपया इस मामले को देखकर जल्द से जल्द समाधान करें।';
    return { subject, email, body:
`सेवा में,
शिकायत अधिकारी, ${p.name}${email ? ` (${email})` : ''}

विषय: ${subject}

महोदय/महोदया,

मेरा नाम ${i.name || '[आपका नाम]'} है। मैंने ${i.date || '[तिथि]'} को ऑर्डर ${i.orderId || '[ऑर्डर आईडी]'} के लिए ${amt} का भुगतान किया था।
समस्या: ${i.issue || '[समस्या का विवरण]'}${i.ticketId ? `\nसहायता टिकट आईडी: ${i.ticketId}` : ''}

मैंने पहले ऐप/सहायता माध्यम से शिकायत की थी, लेकिन समाधान नहीं हुआ। कृपया ${amt} की राशि मूल भुगतान माध्यम में वापस करें, या लिखित में कारण बताएं। चालान, भुगतान प्रमाण और सहायता वार्तालाप संलग्न हैं।

${firm}

धन्यवाद,
${i.name || '[आपका नाम]'}` };
  }

  if (i.lang === 'ml') {
    const firm = i.tone === 'firm'
      ? 'ഉപഭോക്തൃ സംരക്ഷണ (ഇ-കൊമേഴ്‌സ്) ചട്ടങ്ങൾ, 2020-ലെ ചട്ടം 4(5) പ്രകാരം 48 മണിക്കൂറിനുള്ളിൽ ഈ പരാതി ലഭിച്ചതായി രേഖാമൂലം അറിയിക്കുകയും ഒരു മാസത്തിനുള്ളിൽ പരിഹാരം കാണുകയും ചെയ്യണമെന്ന് അഭ്യർത്ഥിക്കുന്നു. പരിഹാരം ലഭിച്ചില്ലെങ്കിൽ ദേശീയ ഉപഭോക്തൃ ഹെൽപ്പ്‌ലൈനിൽ (1915) പരാതി രജിസ്റ്റർ ചെയ്യുന്നതാണ്.'
      : 'ദയവായി ഈ വിഷയം പരിശോധിച്ച് എത്രയും വേഗം പരിഹാരം കാണണമെന്ന് അഭ്യർത്ഥിക്കുന്നു.';
    return { subject, email, body:
`സ്വീകർത്താവ്: പരാതി പരിഹാര ഉദ്യോഗസ്ഥൻ, ${p.name}${email ? ` (${email})` : ''}

വിഷയം: ${subject}

സർ/മാഡം,

എന്റെ പേര് ${i.name || '[നിങ്ങളുടെ പേര്]'}. ${i.date || '[തീയതി]'}-ന് ഓർഡർ ${i.orderId || '[ഓർഡർ ഐഡി]'}-നായി ${amt} അടച്ചിരുന്നു.
പ്രശ്നം: ${i.issue || '[പ്രശ്നം വിവരിക്കുക]'}${i.ticketId ? `\nസപ്പോർട്ട് ടിക്കറ്റ് ഐഡി: ${i.ticketId}` : ''}

ആദ്യം സപ്പോർട്ട് വിഭാഗത്തെ സമീപിച്ചെങ്കിലും പരിഹാരം ലഭിച്ചില്ല. ${amt} യഥാർത്ഥ പേയ്‌മെന്റ് രീതിയിലേക്ക് തിരികെ നൽകുകയോ കാരണം രേഖാമൂലം അറിയിക്കുകയോ ചെയ്യണമെന്ന് അഭ്യർത്ഥിക്കുന്നു. ഇൻവോയ്‌സ്, പേയ്‌മെന്റ് തെളിവ്, സപ്പോർട്ട് സംഭാഷണം എന്നിവ അറ്റാച്ച് ചെയ്തിട്ടുണ്ട്.

${firm}

നന്ദി,
${i.name || '[നിങ്ങളുടെ പേര്]'}` };
  }
  const firm = i.tone === 'firm'
    ? 'Under Rule 4(5) of the Consumer Protection (E-Commerce) Rules, 2020, please acknowledge this grievance within 48 hours and redress it within one month. If it remains unresolved, I will register it with the National Consumer Helpline (1915) and consider filing through e-Jagriti.'
    : 'I would appreciate a prompt resolution and a clear timeline in writing.';
  return { subject, email, body:
`To the Grievance Officer, ${p.name}${email ? ` (${email})` : ''}

Subject: ${subject}

Dear Sir/Madam,

I am ${i.name || '[your name]'}. I paid ${amt} for order ${i.orderId || '[order ID]'} on ${i.date || '[date]'}.
Issue: ${i.issue || '[describe the problem]'}${i.ticketId ? `\nSupport ticket ID: ${i.ticketId}` : ''}

I raised this with support first and it remains unresolved. Please refund ${amt} to my original payment method, or state your reasons in writing. My invoice, payment proof and support correspondence are attached.

${firm}

Thank you,
${i.name || '[your name]'}` };
}

// Recently used tools (localStorage only, no account, nothing leaves the device)
const KEY = 'disputiq-recent-tools';
export function markRecent(tool: string) {
  try {
    const cur: string[] = JSON.parse(localStorage.getItem(KEY) || '[]');
    localStorage.setItem(KEY, JSON.stringify([tool, ...cur.filter(t => t !== tool)].slice(0, 3)));
  } catch { /* ignore */ }
}
export function recentTools(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
export async function shareTool(title: string, text: string) {
  const url = typeof window !== 'undefined' ? window.location.href : 'https://disputiq.in/tools';
  if (typeof navigator !== 'undefined' && navigator.share) {
    try { await navigator.share({ title, text, url }); return 'shared'; } catch { return 'cancelled'; }
  }
  try { await navigator.clipboard.writeText(`${text} ${url}`); return 'copied'; } catch { return 'failed'; }
}

export interface SavedDraft { id: string; savedAt: string; platform: string; subject: string; body: string; email: string; }
const DRAFT_KEY = 'disputiq-saved-drafts';
const CHECK_KEY = 'disputiq-checklist';
export function loadDrafts(): SavedDraft[] {
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '[]'); } catch { return []; }
}
export function saveDraft(d: Omit<SavedDraft, 'id' | 'savedAt'>): SavedDraft[] {
  const all = [{ ...d, id: Math.random().toString(36).slice(2, 10), savedAt: new Date().toISOString() }, ...loadDrafts()];
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(all)); } catch { /* ignore */ }
  return all;
}
export function storeDrafts(all: SavedDraft[]) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(all)); } catch { /* ignore */ } }
export function loadChecklist(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(CHECK_KEY) || '{}'); } catch { return {}; }
}
export function storeChecklist(c: Record<string, boolean>) { try { localStorage.setItem(CHECK_KEY, JSON.stringify(c)); } catch { /* ignore */ } }

export function whatsappUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
function icsDate(d: Date) { return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; }
export function downloadIcs(platformName: string, sentAt: Date) {
  const { ack, redress } = deadlines(sentAt);
  const ev = (uid: string, when: Date, summary: string, desc: string) => [
    'BEGIN:VEVENT', `UID:${uid}@disputiq.in`, `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(when)}`, `DTEND:${icsDate(new Date(when.getTime() + 3600e3))}`,
    `SUMMARY:${summary}`, `DESCRIPTION:${desc}`, 'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY',
    `DESCRIPTION:${summary}`, 'END:VALARM', 'END:VEVENT',
  ].join('\r\n');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Disputiq//Reminders//EN',
    ev('ack-' + sentAt.getTime(), ack, `${platformName} grievance acknowledgement due (48h)`,
      'Rule 4(5), E-Commerce Rules 2020: acknowledgement within 48 hours. If none, follow up and consider NCH 1915.'),
    ev('redress-' + sentAt.getTime(), redress, `${platformName} grievance redressal due (one month)`,
      'Rule 4(5): redressal within one month. If unresolved, register with National Consumer Helpline 1915 / e-Jagriti.'),
    'END:VCALENDAR'].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'disputiq-deadlines.ics'; a.click();
  URL.revokeObjectURL(a.href);
}
export interface TrackedCase { platform: string; orderId: string; amount: string; sentAt: string; status: string; }
const CASE_KEY = 'disputiq-tracked-case';
export function loadTrackedCase(): TrackedCase {
  try { return { platform: '', orderId: '', amount: '', sentAt: '', status: 'Sent to support', ...JSON.parse(localStorage.getItem(CASE_KEY) || '{}') }; }
  catch { return { platform: '', orderId: '', amount: '', sentAt: '', status: 'Sent to support' }; }
}
export function storeTrackedCase(c: TrackedCase) { try { localStorage.setItem(CASE_KEY, JSON.stringify(c)); } catch { /* ignore */ } }
