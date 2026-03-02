import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { members } from '../lib/mock-data';

export const metadata = { title: 'Members' };

const tierColors: Record<string, string> = {
    'Founding 10': 'bg-amber-50 text-amber-700 border-amber-200',
    'Standard Yearly': 'bg-purple-50 text-purple-700 border-purple-200',
    'Combo Monthly': 'bg-primary/10 text-primary-dark border-primary/20',
    'Coworking': 'bg-blue-50 text-blue-700 border-blue-200',
    'Spa': 'bg-pink-50 text-pink-700 border-pink-200',
};

const tierPrices: Record<string, string> = {
    'Founding 10': '€675/yr',
    'Standard Yearly': '€999/yr',
    'Combo Monthly': '€150/mo',
    'Coworking': '€130/mo',
    'Spa': '€75/mo',
};

export default function MembersPage() {
    const active = members.filter(m => m.active);
    const inactive = members.filter(m => !m.active);
    const founding = members.filter(m => m.tier === 'Founding 10' && m.active).length;
    const tiers = ['All', 'Founding 10', 'Combo Monthly', 'Coworking', 'Spa', 'Standard Yearly'];

    return (
        <>
            <PageHeader title="Members" subtitle={`${active.length} active members`} />

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-900">{active.length}</p>
                    <p className="text-xs text-gray-400">Active</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-amber-500">{founding}/10</p>
                    <p className="text-xs text-gray-400">Founding Spots Taken</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-primary">{members.filter(m => m.roomMember).length}</p>
                    <p className="text-xs text-gray-400">Room Members</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                    <p className="text-2xl font-bold text-gray-400">{inactive.length}</p>
                    <p className="text-xs text-gray-400">Inactive</p>
                </div>
            </div>

            {/* Tier Filter Pills */}
            <div className="flex gap-2 mb-4 flex-wrap">
                {tiers.map(tier => (
                    <button
                        key={tier}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${tier === 'All'
                                ? 'bg-dark text-white border-dark'
                                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                            }`}
                    >
                        {tier}
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Member</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tier</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Start Date</th>
                                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Next Billing</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Room Member</th>
                            </tr>
                        </thead>
                        <tbody>
                            {members.map(m => (
                                <tr key={m.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary text-xs font-bold">
                                                {m.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{m.name}</p>
                                                <p className="text-xs text-gray-400">{m.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 px-4">
                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${tierColors[m.tier] || ''}`}>
                                            {m.tier}
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-4 text-sm text-gray-600 font-medium">{tierPrices[m.tier]}</td>
                                    <td className="py-3.5 px-4 text-sm text-gray-600">{m.startDate}</td>
                                    <td className="py-3.5 px-4 text-sm text-gray-600">{m.nextBilling}</td>
                                    <td className="py-3.5 px-4 text-center">
                                        <StatusBadge status={m.active ? 'Active' : 'Inactive'} />
                                    </td>
                                    <td className="py-3.5 px-4 text-center">
                                        <StatusBadge status={m.roomMember ? 'Yes' : 'No'} />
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
