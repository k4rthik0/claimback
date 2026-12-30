import type { Metadata } from 'next';
import { RefundLetter } from '@/components/tools/Tools';
export const metadata: Metadata = { title: 'Refund Letter Generator — Printable, English & Hindi | Disputiq', description: 'Generate a polite or firm refund/grievance letter for Amazon, Flipkart, Meesho, Myntra, Zomato, Swiggy, Blinkit or Zepto. Print or save as PDF. Free, no login.' };
export default function Page() { return <RefundLetter />; }
