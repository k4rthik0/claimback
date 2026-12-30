import { PLATFORMS_DATA } from './platforms-data';

export const inr = (n:number)=>'₹'+Number(n||0).toLocaleString('en-IN');

export interface EscalationStepDef { key:string; title:string; channel:string; waitHours:number; description:string; }
export const ESCALATION_STEPS: EscalationStepDef[] = [
 {key:'support',title:'Platform support',channel:'In-app chat / help centre',waitHours:72,description:'Raise it in the app first and save the ticket ID and chat transcript. 72 hours is a suggested follow-up point, not a platform deadline.'},
 {key:'grievance',title:'Grievance officer',channel:'Email',waitHours:48,description:'Rule 4(5), Consumer Protection (E-Commerce) Rules, 2020: acknowledgement within 48 hours and redressal within one month.'},
 {key:'nch',title:'National Consumer Helpline',channel:'1915 / consumerhelpline.gov.in',waitHours:24*15,description:'Government pre-litigation channel (Department of Consumer Affairs). Suggested follow-up after 15 days — not an official resolution deadline.'},
 {key:'ejagriti',title:'e-Jagriti consumer commission',channel:'e-jagriti.gov.in',waitHours:0,description:'Formal consumer commission filing through the official e-Jagriti portal. Check jurisdiction, fees and limitation before filing.'},
];

export function platformFor(name?:string){ return PLATFORMS_DATA.find(p=>p.name.toLowerCase()===(name||'').toLowerCase()||p.slug===(name||'').toLowerCase()); }

export function escalationDraft(stepKey:string,c:any,name='Consumer'){
 const p=platformFor(c.platform_name); const amt=inr(c.claim_amount);
 const head=`Order ${c.order_id||''} · ${c.platform_name} · Amount in dispute ${amt}\nPurchased: ${c.purchase_date||''}\nIssue: ${c.title}\n${c.description||''}`;
 const bodies:Record<string,string>={
  support:`Hello ${c.platform_name} support,\n\n${head}\n\nPlease resolve this or refund ${amt} to my original payment method. Please share a ticket ID and a clear timeline in writing.\n\n${name}`,
  grievance:`To the Grievance Officer${p?.grievance_information.email?` (${p.grievance_information.email})`:''},\n\n${head}\n\nI raised this with support and it remains unresolved. Under the Consumer Protection (E-Commerce) Rules, 2020, please acknowledge within 48 hours and redress within one month. I am attaching my invoice, payment proof and support transcript. Please refund ${amt} or state your reasons in writing.\n\n${name}`,
  nch:`National Consumer Helpline complaint\n\n${head}\n\nI contacted the platform and its grievance officer without resolution. I request intervention for a refund of ${amt} and written closure. Evidence: invoice, payment proof, support/grievance correspondence.\n\n${name}`,
  ejagriti:`Consumer commission complaint summary (e-Jagriti)\n\nComplainant: ${name}\nOpposite party: ${c.platform_name}${p?.grievance_information.address?`, ${p.grievance_information.address}`:''}\n${head}\n\nRelief sought: refund of ${amt}, compensation for deficiency in service as the Commission deems fit, and costs. I attempted resolution through support, the grievance officer and the National Consumer Helpline before filing.\n\n${name}`,
 };
 return bodies[stepKey]||bodies.support;
}

export function chargebackDraft(c:any,name='Consumer'){
 return `To my bank / UPI provider — payment dispute\n\nI paid ${inr(c.claim_amount)} to ${c.platform_name} for order ${c.order_id||''} on ${c.purchase_date||''}. The merchant has not delivered as promised / has not credited my refund despite follow-ups (support and grievance correspondence attached).\n\nPlease raise a chargeback / UPI dispute for ${inr(c.claim_amount)}, share the dispute reference number, and tell me the timeline and any documents you need. My invoice, payment proof (UTR/reference) and merchant correspondence are attached.\n\n${name}`;
}

export function missingProof(c:any){
 const cats=new Set((c.evidence||[]).map((e:any)=>e.category));
 const items=[
  {key:'invoice',label:'Tax invoice',have:cats.has('invoice'),why:'Proves what you bought, from whom, at what price.'},
  {key:'payment_receipt',label:'Payment proof / UTR',have:cats.has('payment_receipt'),why:'Proves the money left your account.'},
  {key:'chat_transcript',label:'Support chat or email',have:cats.has('chat_transcript')||cats.has('email_thread'),why:'The platform’s own words — promises and ticket IDs.'},
  {key:'delivery',label:'Delivery / pickup record',have:cats.has('delivery_proof')||cats.has('return_slip'),why:'Tracking history or courier AWB slip.'},
  {key:'product_photo',label:'Photos of the problem',have:cats.has('product_photo'),why:'Wrong, damaged or missing item, with shipping label.'},
 ];
 return items;
}

export const PLAYBOOKS = PLATFORMS_DATA.filter(p=>['amazon-india','flipkart','meesho','myntra','zomato','zepto'].includes(p.slug)).map(p=>({
 slug:p.slug,name:p.name,support_url:p.support_url,
 grievance_email:p.grievance_information.email||'',grievance_address:p.grievance_information.address||'',source_url:p.grievance_information.source_url||p.support_url,scope_note:p.grievance_information.scope_note||'',
 policy:p.official_consumer_information,notes:p.grievance_information.notes||'',
 script:`“My order ${'{order_id}'} for ${'{amount}'} is unresolved. Please give me a ticket ID, the exact refund date in writing, and escalate to your grievance team if you cannot resolve it today.”`,
 evidence:['Tax invoice','Payment proof with UTR/reference','Support chat transcript with ticket ID','Photos with shipping label (wrong/damaged item)','Return pickup AWB slip if returned'],
 steps:['Raise in-app support, save transcript','Email grievance officer (48-hour acknowledgement, one-month redressal under Rule 4(5))','National Consumer Helpline 1915','e-Jagriti filing if still unresolved'],
}));

export function scamCheck(input:{seller?:string;link?:string;gstin?:string}){
 const flags:{level:'high'|'medium'|'low';text:string}[]=[]; let score=100;
 const gstin=(input.gstin||'').trim().toUpperCase();
 if(gstin){
   if(!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)){flags.push({level:'high',text:'GSTIN format is invalid — a real GSTIN is 15 characters in a fixed pattern.'});score-=40;}
   else flags.push({level:'low',text:'GSTIN format looks valid. Format alone does not prove it is active or belongs to this seller — verify on gst.gov.in.'});
 } else {flags.push({level:'medium',text:'No GSTIN provided. Legitimate sellers must show GSTIN on the invoice/listing.'});score-=15;}
 const link=(input.link||'').trim();
 if(link){
   let host=''; try{host=new URL(link.startsWith('http')?link:'https://'+link).hostname.toLowerCase();}catch{flags.push({level:'high',text:'Link does not parse as a valid URL.'});score-=30;}
   if(host){
     if(/^\d+\.\d+\.\d+\.\d+$/.test(host)){flags.push({level:'high',text:'Link is a raw IP address, not a domain — a classic scam pattern.'});score-=40;}
     if(/(amazon|flipkart|myntra|meesho|nykaa|ajio)/.test(host)&&!/(amazon\.in|flipkart\.com|myntra\.com|meesho\.com|nykaa\.com|ajio\.com)$/.test(host)){flags.push({level:'high',text:`Domain “${host}” imitates a known marketplace but is not its real domain.`});score-=45;}
     if(/-(offer|sale|deal|discount|free|win|prize)/.test(host)){flags.push({level:'medium',text:'Domain contains offer/sale bait words.'});score-=15;}
     if(/\.(xyz|top|click|live|online|site|shop)$/.test(host)){flags.push({level:'medium',text:'Unusual domain extension often used by throwaway stores.'});score-=10;}
     if((host.match(/-/g)||[]).length>=3){flags.push({level:'medium',text:'Domain has many hyphens, typical of lookalike sites.'});score-=10;}
     if(!flags.some(f=>f.level==='high')) flags.push({level:'low',text:`Domain “${host}” shows no obvious lookalike pattern.`});
   }
 } else {flags.push({level:'medium',text:'No link provided to check.'});score-=10;}
 if(input.seller && /(whatsapp|telegram|dm to order|advance payment|pay first)/i.test(input.seller)){flags.push({level:'high',text:'Seller pushes off-platform/advance payment — never pay outside a protected checkout.'});score-=35;}
 score=Math.max(0,Math.min(100,score));
 return {score,verdict:score>=75?'No obvious red flags':score>=45?'Proceed with caution':'High risk — avoid paying',flags,
  limits:'Rule-based check only. It cannot verify GSTIN status, domain age, or complaint history. Always pay through the platform checkout, never by direct UPI to a stranger.'};
}

export function deadlineHints(c:any){
 const out:{title:string;due:string;rule:string}[]=[]; const buy=c.purchase_date?new Date(c.purchase_date):null;
 if(buy&&!isNaN(buy.getTime())){
   const add=(d:number)=>new Date(buy.getTime()+d*864e5).toISOString().slice(0,10);
   out.push({title:'Check the return window shown on your order page (generic reminder only)',due:add(14),rule:'return_window'});
   out.push({title:'Check your warranty terms (generic reminder only)',due:add(365),rule:'warranty'});
   out.push({title:'Consumer commission limitation: 2 years from cause of action (Section 69) — date shown is from purchase, verify your cause-of-action date',due:add(730),rule:'limitation'});
 }
 if(c.refund_promised_date) out.push({title:'Refund promised by platform',due:String(c.refund_promised_date).slice(0,10),rule:'refund_promised'});
 return out;
}
