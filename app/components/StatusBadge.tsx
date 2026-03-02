interface StatusBadgeProps {
    status: string;
    variant?: 'default' | 'dot';
}

const colorMap: Record<string, string> = {
    Paid: 'bg-green-50 text-green-700 border-green-200',
    Succeeded: 'bg-green-50 text-green-700 border-green-200',
    Active: 'bg-green-50 text-green-700 border-green-200',
    Open: 'bg-blue-50 text-blue-700 border-blue-200',
    Pending: 'bg-amber-50 text-amber-700 border-amber-200',
    Overdue: 'bg-red-50 text-red-700 border-red-200',
    Failed: 'bg-red-50 text-red-700 border-red-200',
    Inactive: 'bg-gray-50 text-gray-500 border-gray-200',
    Full: 'bg-purple-50 text-purple-700 border-purple-200',
    Completed: 'bg-gray-50 text-gray-500 border-gray-200',
    Yes: 'bg-green-50 text-green-700 border-green-200',
    No: 'bg-gray-50 text-gray-400 border-gray-200',
};

const dotColorMap: Record<string, string> = {
    Paid: 'bg-green-500',
    Succeeded: 'bg-green-500',
    Active: 'bg-green-500',
    Open: 'bg-blue-500',
    Pending: 'bg-amber-500',
    Overdue: 'bg-red-500',
    Failed: 'bg-red-500',
    Inactive: 'bg-gray-400',
};

export default function StatusBadge({ status, variant = 'default' }: StatusBadgeProps) {
    if (variant === 'dot') {
        return (
            <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
                <span className={`w-2 h-2 rounded-full ${dotColorMap[status] || 'bg-gray-400'}`} />
                {status}
            </span>
        );
    }

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorMap[status] || 'bg-gray-50 text-gray-500 border-gray-200'
            }`}>
            {status}
        </span>
    );
}
