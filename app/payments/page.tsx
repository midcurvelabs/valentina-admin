import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { payments } from '../lib/mock-data';

export const metadata = { title: 'Payments' };

export default function PaymentsPage() {
    const succeeded = payments.filter(p => p.status === 'Succeeded');
    const failed = payments.filter(p => p.status === 'Failed');
    const totalRevenue = succeeded.reduce((sum, p) => sum + p.amount, 0);

    // Breakdown by type
    const byType: Record<string, { count: number; total: number }> = {};
    succeeded.forEach(p => {
        if (!byType[p.type]) byType[p.type] = { count: 0, total: 0 };
        byType[p.type].count++;
        byType[p.type].total += p.amount;
    });

    const typeColors: Record<string, string> = {
        'Room': 'bg-primary',
        'Membership': 'bg-blue-500',
        'Day Pass': 'bg-amber-400',
        'Event': 'bg-purple-500',
    };

    return (
        <>
            <PageHeader title="Payments" subtitle="All Stripe transactions — March 2026" />

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-900">€{totalRevenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">Total Revenue</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-green-500">{succeeded.length}</p>
                    <p className="text-xs text-gray-400">Successful</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-red-500">{failed.length}</p>
                    <p className="text-xs text-gray-400">Failed</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-primary">{payments.length}</p>
                    <p className="text-xs text-gray-400">Total Transactions</p>
                </div>
            </div>

            {/* Revenue breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
                <h3 className="font-heading font-semibold text-gray-900 mb-4">Revenue by Type</h3>
                <div className="space-y-3">
                    {Object.entries(byType).sort((a, b) => b[1].total - a[1].total).map(([type, data]) => {
                        const pct = Math.round((data.total / totalRevenue) * 100);
                        return (
                            <div key={type} className="flex items-center gap-4">
                                <div className="w-24 text-sm font-medium text-gray-700">{type}</div>
                                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${typeColors[type] || 'bg-gray-400'}`}
                                        style={{ width: `${pct}%` }}
                                    />
                                </div>
                                <div className="w-20 text-right text-sm font-semibold text-gray-700">€{data.total.toLocaleString()}</div>
                                <div className="w-12 text-right text-xs text-gray-400">{pct}%</div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Transactions table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stripe ID</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...payments].sort((a, b) => b.date.localeCompare(a.date)).map(p => (
                                <tr key={p.id} className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${p.status === 'Failed' ? 'bg-red-50/30' : ''}`}>
                                    <td className="py-3.5 px-4 text-sm text-gray-600">{p.date}</td>
                                    <td className="py-3.5 px-4 text-sm font-medium text-gray-900">{p.customer}</td>
                                    <td className="py-3.5 px-4">
                                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium text-gray-600`}>
                                            <span className={`w-2 h-2 rounded-full ${typeColors[p.type] || 'bg-gray-400'}`} />
                                            {p.type}
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-4 text-sm font-semibold text-gray-700 text-right">€{p.amount}</td>
                                    <td className="py-3.5 px-4 text-xs text-gray-400 font-mono">{p.stripePaymentId}</td>
                                    <td className="py-3.5 px-4 text-center">
                                        <StatusBadge status={p.status} />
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
