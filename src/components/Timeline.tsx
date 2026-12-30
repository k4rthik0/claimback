'use client';

import React, { useState } from 'react';
import { TimelineEvent } from '@/lib/types';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Plus,
  Trash2,
  X,
  FileText
} from 'lucide-react';

interface TimelineProps {
  events: TimelineEvent[];
  caseId: string;
  onEventAdded?: () => void;
  onEventDeleted?: () => void;
  readOnly?: boolean;
}

export default function Timeline({ events, caseId, onEventAdded, onEventDeleted, readOnly = false }: TimelineProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState(new Date().toISOString().split('T')[0]);
  const [eventType, setEventType] = useState('followup');

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/cases/${caseId}/timeline`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          event_date: `${eventDate}T12:00:00Z`,
          event_type: eventType,
          is_milestone: eventType === 'refund_promised' || eventType === 'pickup'
        })
      });
      if (res.ok) {
        setTitle('');
        setDescription('');
        setModalOpen(false);
        if (onEventAdded) onEventAdded();
      }
    } catch (err) {
      console.error('Error adding event:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('Remove this event from the timeline?')) return;
    try {
      const res = await fetch(`/api/cases/${caseId}/timeline?eventId=${eventId}`, {
        method: 'DELETE'
      });
      if (res.ok && onEventDeleted) {
        onEventDeleted();
      }
    } catch (err) {
      console.error('Error deleting event:', err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
        <div>
          <h3 className="text-sm font-black text-dark-900 uppercase tracking-wider">Chronological Timeline</h3>
          <p className="text-xs text-slate-500">Documented milestones linked to verified source evidence</p>
        </div>
        {!readOnly && (
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-dark-900 bg-white hover:bg-slate-50 rounded-lg border border-black/10 shadow-editorial-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Event
          </button>
        )}
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-dark-900">
        {events.map((event) => {
          const dateFormatted = new Date(event.event_date).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          });

          return (
            <div key={event.id} className="relative group text-xs">
              {/* Bold black square bullet */}
              <div className={`absolute -left-6 top-1.5 w-3.5 h-3.5 border border-black/10 ${
                event.is_milestone ? 'bg-electric-lime' : 'bg-white'
              }`} />

              <div className="rounded-xl border border-black/10 bg-white p-4 shadow-editorial hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono font-bold text-dark-900">{dateFormatted}</span>
                    <span className="text-slate-400 mx-1.5">—</span>
                    <span className="font-black text-dark-900 text-xs sm:text-sm">{event.title}</span>
                  </div>
                  {!readOnly && (
                    <button
                      onClick={() => handleDeleteEvent(event.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-0.5 rounded transition-all"
                      title="Delete event"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-slate-700 mt-1 leading-relaxed whitespace-pre-line font-medium">{event.description}</p>
                {event.amount && event.amount > 0 ? (
                  <div className="mt-2 font-bold text-dark-900 text-[11px] inline-block px-2 py-0.5 rounded bg-electric-limeGlow border border-dark-900">
                    Disputed Amount: ₹{new Intl.NumberFormat('en-IN').format(event.amount)}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Event Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/40 backdrop-blur-xs">
          <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-black/10 max-w-md w-full p-6 shadow-editorial-lg space-y-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-slate-100">
              <h3 className="font-black text-dark-900 text-sm">Add Timeline Event</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-dark-900">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-dark-900 mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Doorstep Pickup Completed"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-black/10 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-dark-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-dark-900 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3 py-2 border border-black/10 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-dark-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-dark-900 mb-1">Event Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3 py-2 border border-black/10 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-dark-900 bg-white"
                  >
                    <option value="followup">Support Follow-up</option>
                    <option value="pickup">Courier Pickup</option>
                    <option value="refund_promised">Refund Commitment</option>
                    <option value="escalation">Grievance Escalation</option>
                    <option value="resolution">Case Resolution</option>
                    <option value="custom">Custom Milestone</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-dark-900 mb-1">Description / Notes</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Briefly describe what took place and who you spoke with..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-black/10 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-dark-900"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-slate-700 font-bold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 rounded-lg bg-dark-900 hover:bg-slate-800 text-white font-black text-xs border border-black/10 shadow-editorial-sm"
                >
                  {loading ? 'Saving...' : 'Save Milestone'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
