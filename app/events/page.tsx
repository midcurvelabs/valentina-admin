'use client';

import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { events } from '../lib/mock-data';

export default function EventsPage() {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const totalRSVPs = events.reduce((sum, e) => sum + e.rsvps.length, 0);
    const confirmedRSVPs = events.reduce((sum, e) => sum + e.rsvps.filter(r => r.confirmed).length, 0);

    return (
        <>
            <PageHeader title="Events" subtitle="This week at Valentina — March 2–8, 2026" />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-900">{events.length}</p>
                    <p className="text-xs text-gray-400">Events This Week</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-primary">{totalRSVPs}</p>
                    <p className="text-xs text-gray-400">Total RSVPs</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-green-500">{confirmedRSVPs}</p>
                    <p className="text-xs text-gray-400">Confirmed</p>
                </div>
            </div>

            {/* Event list */}
            <div className="space-y-3">
                {events.map(ev => {
                    const isExpanded = expandedId === ev.id;
                    const confirmed = ev.rsvps.filter(r => r.confirmed).length;
                    const fillPct = Math.round((ev.rsvps.length / ev.maxSpots) * 100);

                    return (
                        <div key={ev.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <button
                                onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                                className="w-full flex items-center gap-4 p-5 hover:bg-gray-50/50 transition-colors text-left"
                            >
                                <span className="text-3xl">{ev.emoji}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="font-heading font-semibold text-gray-900">{ev.name}</p>
                                    <p className="text-xs text-gray-400">
                                        {new Date(ev.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} · {ev.time}
                                    </p>
                                </div>
                                <div className="text-right mr-4">
                                    <p className="text-lg font-bold text-gray-900">{ev.rsvps.length}<span className="text-gray-300 font-normal text-sm">/{ev.maxSpots}</span></p>
                                    <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                                        <div
                                            className={`h-full rounded-full ${fillPct > 80 ? 'bg-amber-400' : 'bg-primary'}`}
                                            style={{ width: `${fillPct}%` }}
                                        />
                                    </div>
                                </div>
                                <span className={`text-gray-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                                    ▾
                                </span>
                            </button>

                            {isExpanded && (
                                <div className="px-5 pb-5 border-t border-gray-100">
                                    <div className="mt-3 space-y-2">
                                        <div className="flex items-center justify-between text-xs text-gray-400 pb-2">
                                            <span>Attendee</span>
                                            <span>{confirmed} confirmed / {ev.rsvps.length} RSVP&apos;d</span>
                                        </div>
                                        {ev.rsvps.map((r, i) => (
                                            <div key={i} className="flex items-center justify-between py-1.5">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[9px] text-primary font-bold">
                                                        {r.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span className="text-sm text-gray-700">{r.name}</span>
                                                </div>
                                                <span className={`text-xs font-medium ${r.confirmed ? 'text-green-500' : 'text-gray-300'}`}>
                                                    {r.confirmed ? '✓ Confirmed' : 'Pending'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </>
    );
}
