'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { href: '/', label: 'Overview', icon: '📊' },
    { href: '/residents', label: 'Residents', icon: '🏠' },
    { href: '/members', label: 'Members', icon: '👥' },
    { href: '/bookings', label: 'Bookings', icon: '📅' },
    { href: '/events', label: 'Events', icon: '🎉' },
    { href: '/day-passes', label: 'Day Passes', icon: '🎫' },
    { href: '/payments', label: 'Payments', icon: '💳' },
    { href: '/availability', label: 'Availability', icon: '🟢' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed top-0 left-0 h-screen w-60 bg-sidebar flex flex-col z-50">
            {/* Logo */}
            <div className="px-5 py-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white font-heading font-bold text-sm">
                        V
                    </div>
                    <div>
                        <p className="text-white font-heading font-bold text-sm tracking-wide">VALENTINA</p>
                        <p className="text-gray-500 text-[10px] tracking-widest uppercase">Heights Admin</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${isActive
                                    ? 'bg-primary/20 text-primary-light font-semibold'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <span className="text-base">{item.icon}</span>
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-xs text-primary-light font-bold">
                        R
                    </div>
                    <div>
                        <p className="text-white text-xs font-medium">Rik</p>
                        <p className="text-gray-500 text-[10px]">Admin</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
