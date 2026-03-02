interface KPICardProps {
    icon: string;
    label: string;
    value: string | number;
    subtitle?: string;
    trend?: { value: string; up: boolean };
}

export default function KPICard({ icon, label, value, subtitle, trend }: KPICardProps) {
    return (
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{icon}</span>
                {trend && (
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trend.up ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
                        }`}>
                        {trend.up ? '↑' : '↓'} {trend.value}
                    </span>
                )}
            </div>
            <p className="text-2xl font-heading font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{label}</p>
            {subtitle && <p className="text-[10px] text-gray-300 mt-0.5">{subtitle}</p>}
        </div>
    );
}
