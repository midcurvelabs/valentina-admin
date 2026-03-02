import KPICard from './components/KPICard';
import StatusBadge from './components/StatusBadge';
import PageHeader from './components/PageHeader';
import { getKPIs, events, payments, residents } from './lib/mock-data';

export default function OverviewPage() {
  const kpis = getKPIs();

  // Revenue by day for mini chart
  const revByDay: Record<string, number> = {};
  payments
    .filter(p => p.status === 'Succeeded' && p.date.startsWith('2026-03'))
    .forEach(p => {
      revByDay[p.date] = (revByDay[p.date] || 0) + p.amount;
    });
  const revDays = Object.entries(revByDay).sort((a, b) => a[0].localeCompare(b[0]));
  const maxRev = Math.max(...revDays.map(d => d[1]), 1);

  // Recent payments
  const recentPayments = [...payments].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  // Today/upcoming check-ins
  const upcomingCheckins = residents
    .filter(r => new Date(r.checkIn) >= new Date('2026-03-02'))
    .sort((a, b) => a.checkIn.localeCompare(b.checkIn))
    .slice(0, 3);

  return (
    <>
      <PageHeader title="Dashboard Overview" subtitle="March 2, 2026" />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          icon="👥"
          label="Active Members"
          value={kpis.activeMembers}
          subtitle={`of which 4 Founding`}
          trend={{ value: '+3 this month', up: true }}
        />
        <KPICard
          icon="🏠"
          label="Occupancy"
          value={`${kpis.occupancyPct}%`}
          subtitle={`${kpis.occupiedRooms}/${kpis.totalRooms} rooms`}
          trend={{ value: '+5%', up: true }}
        />
        <KPICard
          icon="💰"
          label="Revenue This Month"
          value={`€${kpis.revenueThisMonth.toLocaleString()}`}
          trend={{ value: '+12%', up: true }}
        />
        <KPICard
          icon="🎫"
          label="Day Passes Sold"
          value={kpis.dayPassesSold}
          subtitle="March so far"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-heading font-semibold text-gray-900 mb-1">Revenue This Month</h3>
          <p className="text-xs text-gray-400 mb-4">Daily breakdown, March 2026</p>
          <div className="flex items-end gap-1.5 h-36">
            {revDays.map(([date, amount]) => (
              <div key={date} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-primary/80 rounded-t-md hover:bg-primary transition-colors min-h-[4px]"
                  style={{ height: `${(amount / maxRev) * 100}%` }}
                  title={`€${amount} on ${date}`}
                />
                <span className="text-[9px] text-gray-300">
                  {date.split('-')[2]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* This Week's Events */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-heading font-semibold text-gray-900 mb-1">This Week&apos;s Events</h3>
          <p className="text-xs text-gray-400 mb-4">March 2 — March 8, 2026</p>
          <div className="space-y-3">
            {events.map(ev => (
              <div key={ev.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <span className="text-2xl">{ev.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{ev.name}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(ev.date).toLocaleDateString('en-US', { weekday: 'short' })} · {ev.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-700">
                    {ev.rsvps.length}/{ev.maxSpots}
                  </p>
                  <p className="text-[10px] text-gray-400">RSVPs</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-heading font-semibold text-gray-900 mb-4">Recent Payments</h3>
          <div className="space-y-3">
            {recentPayments.map(p => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{p.customer}</p>
                  <p className="text-xs text-gray-400">{p.type} · {p.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-700">€{p.amount}</span>
                  <StatusBadge status={p.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Check-ins */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-heading font-semibold text-gray-900 mb-4">Upcoming Check-ins</h3>
          <div className="space-y-3">
            {upcomingCheckins.map(r => (
              <div key={r.id} className="flex items-center gap-4 p-3 rounded-xl bg-primary/5 border border-primary/10">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                  {r.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{r.name}</p>
                  <p className="text-xs text-gray-400">{r.roomType} {r.roomNumber} · Check-in {r.checkIn}</p>
                </div>
                <StatusBadge status={r.paymentStatus} />
              </div>
            ))}
            {upcomingCheckins.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No upcoming check-ins</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
