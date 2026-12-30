import type { Metadata } from 'next';
import { ScamCheckerTool } from '@/components/tools/Tools';
export const metadata: Metadata = { title: 'Scam Checker — Seller, Store Link & GSTIN Red Flags | Disputiq', description: 'Check a seller, store link or GSTIN for scam red flags before you pay. Instant, rule-based, runs in your browser.' };
export default function Page() { return <ScamCheckerTool />; }
