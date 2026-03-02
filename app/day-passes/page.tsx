import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { dayPasses } from '../lib/mock-data';

export const metadata = { title: 'Day Passes' };

export default function DayPassesPage() {
    const today = '2026-03-02';
    const todayPasses = dayPasses.filter(d => d.date === today);
    const totalRevenue = dayPasses.filter(d => d.paid).length * 15;

    // Group by date for visualization
    const byDate: Record<string, number> = {};
    dayPasses.forEach(d => {
        byDate[d.date] = (byDate[d.date] || 0) + 1;
    });
    const dateEntries = Object.entries(byDate).sort((a, b) => a[0].localeCompare(b[0]));
    const maxPasses = Math.max(...dateEntries.map(d => d[1]), 1);

    return (
        <>
            <PageHeader title="Day Passes" subtitle="Walk-in coworking passes — €15/day" />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-primary">{todayPasses.length}</p>
                    <p className="text-xs text-gray-400">Today&apos;s Passes</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-900">{dayPasses.length}</p>
                    <p className="text-xs text-gray-400">Total This Month</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-green-500">€{totalRevenue}</p>
                    <p className="text-xs text-gray-400">Revenue from Day Passes</p>
                </div>
            </div>

            {/* Mini chart */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
                <h3 className="font-heading font-semibold text-gray-900 mb-1">Daily Volume</h3>
                <p className="text-xs text-gray-400 mb-4">Number of day passes sold per day</p>
                <div className="flex items-end gap-2 h-24">
                    {dateEntries.map(([date, count]) => (
                        <div key={date} className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-[10px] text-gray-500 font-medium">{count}</span>
                            <div
                                className="w-full bg-primary/70 rounded-t-md hover:bg-primary transition-colors"
                                style={{ height: `${(count / maxPasses) * 100}%`, minHeight: '8px' }}
                            />
                            <span className="text-[9px] text-gray-300">{date.split('-')[2]}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Guest</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment ID</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dayPasses.map(dp => (
                                <tr key={dp.id} className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${dp.date === today ? 'bg-primary/5' : ''}`}>
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xs font-bold">
                                                {dp.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{dp.name}</p>
                                                <p className="text-xs text-gray-400">{dp.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 px-4 text-sm text-gray-600">
                                        {dp.date}
                                        {dp.date === today && <span className="ml-2 text-[10px] text-primary font-semibold">TODAY</span>}
                                    </td>
                                    <td className="py-3.5 px-4 text-xs text-gray-400 font-mono">{dp.stripePaymentId}</td>
                                    <td className="py-3.5 px-4 text-center">
                                        <StatusBadge status={dp.paid ? 'Paid' : 'Pending'} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
