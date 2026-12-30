import type { Metadata } from 'next';
import { MyChecklist } from '@/components/tools/Tools';
export const metadata: Metadata = { title: 'My Checklist & Saved Drafts — Browser Only | Disputiq', description: 'Track your consumer dispute checklist and saved grievance drafts in your browser. No account; export/import JSON backup.' };
export default function Page() { return <MyChecklist />; }
