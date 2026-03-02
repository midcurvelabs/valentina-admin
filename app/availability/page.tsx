import PageHeader from '../components/PageHeader';
import { rooms, residents } from '../lib/mock-data';

export const metadata = { title: 'Availability' };

interface Gap {
    room: string;
    roomType: string;
    start: string;
    end: string;
    days: number;
}

function getAvailabilityGaps(): Gap[] {
    const gaps: Gap[] = [];
    const monthEnd = new Date('2026-06-30');

    rooms.forEach(room => {
        const bookings = residents
            .filter(r => r.roomNumber === room.id)
            .sort((a, b) => a.checkIn.localeCompare(b.checkIn));

        if (bookings.length === 0) {
            gaps.push({
                room: room.name,
                roomType: room.type,
                start: '2026-03-02',
                end: '2026-06-30',
                days: 120,
            });
            return;
        }

        // Check gap before first booking
        const firstCheckin = new Date(bookings[0].checkIn);
        const today = new Date('2026-03-02');
        if (firstCheckin > today) {
            const daysBefore = Math.round((firstCheckin.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
            if (daysBefore >= 7) {
                gaps.push({
                    room: room.name,
                    roomType: room.type,
                    start: '2026-03-02',
                    end: bookings[0].checkIn,
                    days: daysBefore,
                });
            }
        }

        // Check gaps between bookings
        for (let i = 0; i < bookings.length - 1; i++) {
            const gapStart = new Date(bookings[i].checkOut);
            gapStart.setDate(gapStart.getDate() + 1);
            const gapEnd = new Date(bookings[i + 1].checkIn);
            gapEnd.setDate(gapEnd.getDate() - 1);

            if (gapEnd > gapStart) {
                const daysDiff = Math.round((gapEnd.getTime() - gapStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                if (daysDiff >= 7) {
                    gaps.push({
                        room: room.name,
                        roomType: room.type,
                        start: gapStart.toISOString().split('T')[0],
                        end: gapEnd.toISOString().split('T')[0],
                        days: daysDiff,
                    });
                }
            }
        }

        // Check gap after last booking
        const lastCheckout = new Date(bookings[bookings.length - 1].checkOut);
        if (lastCheckout < monthEnd) {
            const daysAfter = Math.round((monthEnd.getTime() - lastCheckout.getTime()) / (1000 * 60 * 60 * 24));
            if (daysAfter >= 7) {
                const gapStart = new Date(lastCheckout);
                gapStart.setDate(gapStart.getDate() + 1);
                gaps.push({
                    room: room.name,
                    roomType: room.type,
                    start: gapStart.toISOString().split('T')[0],
                    end: '2026-06-30',
                    days: daysAfter,
                });
            }
        }
    });

    return gaps.sort((a, b) => a.start.localeCompare(b.start));
}

export default function AvailabilityPage() {
    const gaps = getAvailabilityGaps();
    const shortTerm = gaps.filter(g => g.days >= 7 && g.days <= 30);
    const longTerm = gaps.filter(g => g.days > 30);
    const totalAvailDays = gaps.reduce((sum, g) => sum + g.days, 0);

    return (
        <>
            <PageHeader title="Room Availability" subtitle="Gaps between bookings — opportunities for short-term stays">
                <span className="px-4 py-2 rounded-xl bg-amber-50 text-amber-700 text-sm font-semibold border border-amber-200">
                    {gaps.length} opportunities found
                </span>
            </PageHeader>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-amber-500">{shortTerm.length}</p>
                    <p className="text-xs text-gray-400">Short-term Gaps (7–30 days)</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-primary">{longTerm.length}</p>
                    <p className="text-xs text-gray-400">Long-term Availabilities (30+ days)</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-900">{totalAvailDays}</p>
                    <p className="text-xs text-gray-400">Total Available Room-Days</p>
                </div>
            </div>

            {/* Tip */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-200/50 mb-6">
                <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                        <p className="text-sm font-semibold text-amber-800">Revenue Opportunity</p>
                        <p className="text-xs text-amber-600 mt-1">
                            Short-term gaps between long-stay residents can be listed on Airbnb or advertised in Bansko nomad groups.
                            A 2-week gap at €50/night = €700 extra revenue per gap.
                        </p>
                    </div>
                </div>
            </div>

            {/* Gap cards */}
            <div className="space-y-3">
                {gaps.map((gap, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg ${gap.days <= 30 ? 'bg-amber-50 text-amber-500' : 'bg-primary/10 text-primary'
                                    }`}>
                                    {gap.roomType === 'Studio' ? '🏠' : '🏡'}
                                </div>
                                <div>
                                    <p className="font-heading font-semibold text-gray-900">{gap.room}</p>
                                    <p className="text-xs text-gray-400">{gap.roomType}</p>
                                </div>
                            </div>

                            <div className="text-center">
                                <p className="text-sm font-medium text-gray-700">{gap.start} → {gap.end}</p>
                                <p className="text-xs text-gray-400">{gap.days} days available</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="text-right">
                                    <p className="text-sm font-bold text-green-600">
                                        €{gap.days <= 30 ? (gap.days * 50).toLocaleString() : (gap.days <= 60 ? ((gap.days / 30) * 750).toFixed(0) : ((gap.days / 30) * 750).toFixed(0))}
                                    </p>
                                    <p className="text-[10px] text-gray-400">est. revenue</p>
                                </div>
                                <div className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${gap.days <= 30
                                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                        : 'bg-primary/10 text-primary border border-primary/20'
                                    }`}>
                                    {gap.days <= 30 ? 'Short-term' : 'Long-term'}
                                </div>
                            </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-2 mt-4 pt-3 border-t border-gray-50">
                            <button className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors">
                                📢 Advertise
                            </button>
                            <button className="px-3 py-1.5 rounded-lg bg-gray-50 text-gray-500 text-xs font-semibold hover:bg-gray-100 transition-colors">
                                ✏️ Mark Reserved
                            </button>
                            <button className="px-3 py-1.5 rounded-lg bg-gray-50 text-gray-500 text-xs font-semibold hover:bg-gray-100 transition-colors">
                                🔗 Create Airbnb Listing
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
