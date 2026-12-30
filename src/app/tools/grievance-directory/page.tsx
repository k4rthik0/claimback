import type { Metadata } from 'next';
import { GrievanceDirectory } from '@/components/tools/Tools';
export const metadata: Metadata = { title: 'Grievance Email Directory — Amazon, Flipkart, Meesho, Myntra, Zomato, Zepto | Disputiq', description: 'Verified grievance officer emails checked against official company pages on 30 Dec 2026, with a copy-ready complaint draft, evidence checklist and 48-hour deadline calculator.' };
export default function Page() { return <GrievanceDirectory />; }
