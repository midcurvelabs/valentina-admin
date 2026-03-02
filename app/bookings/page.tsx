import PageHeader from '../components/PageHeader';
import { rooms, residents } from '../lib/mock-data';

export const metadata = { title: 'Bookings Calendar' };

// Generate days of March 2026
const marchDays = Array.from({ length: 31 }, (_, i) => i + 1);

function getBarStyle(checkIn: string, checkOut: string, month: number, year: number) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const monthStart = new Date(year, month - 1, 1);
    const monthEnd = new Date(year, month, 0);

    const effectiveStart = start < monthStart ? 1 : start.getDate();
    const effectiveEnd = end > monthEnd ? monthEnd.getDate() : end.getDate();

    const left = ((effectiveStart - 1) / 31) * 100;
    const width = ((effectiveEnd - effectiveStart + 1) / 31) * 100;

    return { left: `${left}%`, width: `${width}%` };
}

export default function BookingsPage() {
    const year = 2026;
    const month = 3;

    // Find gaps for each room
    const roomBookings = rooms.map(room => {
        const bookings = residents
            .filter(r => r.roomNumber === room.id)
            .sort((a, b) => a.checkIn.localeCompare(b.checkIn));

        // Detect gaps between bookings
        const gaps: { start: number; end: number }[] = [];
        for (let i = 0; i < bookings.length - 1; i++) {
            const gapStart = new Date(bookings[i].checkOut);
            const gapEnd = new Date(bookings[i + 1].checkIn);
            gapStart.setDate(gapStart.getDate() + 1);
            if (gapEnd > gapStart) {
                const daysDiff = Math.round((gapEnd.getTime() - gapStart.getTime()) / (1000 * 60 * 60 * 24));
                if (daysDiff >= 3) {
                    gaps.push({
                        start: Math.max(gapStart.getDate(), 1),
                        end: Math.min(gapEnd.getDate() - 1, 31),
                    });
                }
            }
        }

        // Also check if room is empty (no bookings in this month at all)
        const hasBookings = bookings.some(b => {
            const start = new Date(b.checkIn);
            const end = new Date(b.checkOut);
            const monthStart = new Date(year, month - 1, 1);
            const monthEnd = new Date(year, month, 0);
            return start <= monthEnd && end >= monthStart;
        });

        return { room, bookings, gaps, hasBookings };
    });

    return (
        <>
            <PageHeader title="Bookings Calendar" subtitle="Room occupancy — March 2026">
                <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-primary/70" />
                        Occupied
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-amber-300" />
                        Gap (opportunity)
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-gray-100 border border-gray-200" />
                        Available
                    </span>
                </div>
            </PageHeader>

            {/* Month navigation */}
            <div className="flex items-center gap-4 mb-6">
                <button className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">← Feb</button>
                <h3 className="font-heading font-semibold text-gray-900">March 2026</h3>
                <button className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">Apr →</button>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <div className="min-w-[900px]">
                        {/* Day headers */}
                        <div className="flex border-b border-gray-100">
                            <div className="w-32 shrink-0 py-2 px-3 bg-gray-50 text-xs font-semibold text-gray-500 uppercase">Room</div>
                            <div className="flex-1 flex">
                                {marchDays.map(d => (
                                    <div
                                        key={d}
                                        className={`flex-1 py-2 text-center text-[10px] font-medium border-l border-gray-50 ${d === 2 ? 'bg-primary/10 text-primary font-bold' : 'text-gray-400'
                                            }`}
                                    >
                                        {d}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Room rows */}
                        {roomBookings.map(({ room, bookings, gaps }) => (
                            <div key={room.id} className="flex border-b border-gray-50 hover:bg-gray-50/30 transition-colors">
                                <div className="w-32 shrink-0 py-4 px-3 flex items-center gap-2">
                                    <span className="text-sm font-medium text-gray-700">{room.name}</span>
                                    <span className="text-[10px] text-gray-400">{room.type === 'Studio' ? '🏠' : '🏡'}</span>
                                </div>
                                <div className="flex-1 relative h-14">
                                    {/* Grid lines */}
                                    {marchDays.map(d => (
                                        <div
                                            key={d}
                                            className={`absolute top-0 bottom-0 border-l border-gray-50 ${d === 2 ? 'bg-primary/5' : ''}`}
                                            style={{ left: `${((d - 1) / 31) * 100}%`, width: `${(1 / 31) * 100}%` }}
                                        />
                                    ))}

                                    {/* Booking bars */}
                                    {bookings.map(b => {
                                        const style = getBarStyle(b.checkIn, b.checkOut, month, year);
                                        return (
                                            <div
                                                key={b.id}
                                                className="absolute top-2 h-10 bg-primary/70 rounded-md flex items-center px-2 text-[10px] text-white font-medium truncate hover:bg-primary transition-colors cursor-pointer"
                                                style={{ left: style.left, width: style.width }}
                                                title={`${b.name}: ${b.checkIn} → ${b.checkOut}`}
                                            >
                                                {b.name.split(' ')[0]}
                                            </div>
                                        );
                                    })}

                                    {/* Gap indicators */}
                                    {gaps.map((gap, i) => {
                                        const left = ((gap.start - 1) / 31) * 100;
                                        const width = ((gap.end - gap.start + 1) / 31) * 100;
                                        return (
                                            <div
                                                key={i}
                                                className="absolute top-2 h-10 bg-amber-200/60 border border-amber-300/50 rounded-md flex items-center justify-center text-[9px] text-amber-700 font-medium cursor-pointer hover:bg-amber-200 transition-colors"
                                                style={{ left: `${left}%`, width: `${width}%` }}
                                                title={`Gap: ${gap.end - gap.start + 1} days — short-term opportunity`}
                                            >
                                                🔥 Gap
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Availability summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 mb-1">Overall Occupancy</p>
                    <div className="flex items-end gap-2">
                        <p className="text-2xl font-bold text-gray-900">88%</p>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '88%' }} />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 mb-1">Short-term Opportunities</p>
                    <p className="text-2xl font-bold text-amber-500">
                        {roomBookings.reduce((sum, rb) => sum + rb.gaps.length, 0)}
                    </p>
                    <p className="text-[10px] text-gray-300">Gaps available for short stays</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 mb-1">Avg. Stay Duration</p>
                    <p className="text-2xl font-bold text-gray-900">2.3 mo</p>
                    <p className="text-[10px] text-gray-300">Across all current residents</p>
                </div>
            </div>
        </>
    );
}
