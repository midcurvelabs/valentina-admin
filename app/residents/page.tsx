import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { residents } from '../lib/mock-data';

export const metadata = { title: 'Residents' };

export default function ResidentsPage() {
    const now = new Date('2026-03-02');
    const current = residents.filter(r => new Date(r.checkIn) <= now && new Date(r.checkOut) >= now);
    const pendingCheckins = residents.filter(r => new Date(r.checkIn) > now);
    const totalRooms = 8;
    const occupancy = Math.round((current.length / totalRooms) * 100);

    return (
        <>
            <PageHeader title="Residents" subtitle="Current and upcoming residents" />

            {/* Summary Bar */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-900">{current.length}</p>
                    <p className="text-xs text-gray-400">Current Residents</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-amber-500">{pendingCheckins.length}</p>
                    <p className="text-xs text-gray-400">Pending Check-ins</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-primary">{occupancy}%</p>
                    <p className="text-xs text-gray-400">Occupancy</p>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Room</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Check-in</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Check-out</th>
                                <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rate</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Notes</th>
                            </tr>
                        </thead>
                        <tbody>
                            {residents.map(r => (
                                <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary text-xs font-bold">
                                                {r.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{r.name}</p>
                                                <p className="text-xs text-gray-400">{r.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 px-4">
                                        <p className="text-sm text-gray-700">{r.roomNumber}</p>
                                        <p className="text-xs text-gray-400">{r.roomType}</p>
                                    </td>
                                    <td className="py-3.5 px-4 text-sm text-gray-600">{r.checkIn}</td>
                                    <td className="py-3.5 px-4 text-sm text-gray-600">{r.checkOut}</td>
                                    <td className="py-3.5 px-4 text-sm text-gray-700 font-semibold text-right">€{r.monthlyRate}</td>
                                    <td className="py-3.5 px-4 text-center">
                                        <StatusBadge status={r.paymentStatus} />
                                    </td>
                                    <td className="py-3.5 px-4 text-xs text-gray-400 max-w-[200px] truncate">{r.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
