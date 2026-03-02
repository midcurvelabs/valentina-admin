// Mock data shaped like Google Sheets tabs — easy swap to real API later

export interface Resident {
    id: string;
    name: string;
    email: string;
    whatsapp: string;
    roomType: 'Studio' | '1-Bedroom';
    roomNumber: string;
    checkIn: string;
    checkOut: string;
    monthlyRate: number;
    paymentStatus: 'Paid' | 'Pending' | 'Overdue';
    paymentMethod: 'Stripe' | 'Bank Transfer';
    notes: string;
}

export interface Member {
    id: string;
    name: string;
    email: string;
    whatsapp: string;
    tier: 'Coworking' | 'Spa' | 'Combo Monthly' | 'Founding 10' | 'Standard Yearly';
    stripeSubId: string;
    startDate: string;
    nextBilling: string;
    active: boolean;
    roomMember: boolean;
    memberRate: number | null;
}

export interface DayPass {
    id: string;
    name: string;
    email: string;
    date: string;
    stripePaymentId: string;
    paid: boolean;
}

export interface EventRSVP {
    name: string;
    email: string;
    confirmed: boolean;
}

export interface CommunityEvent {
    id: string;
    name: string;
    date: string;
    time: string;
    emoji: string;
    maxSpots: number;
    rsvps: EventRSVP[];
    status: 'Open' | 'Full' | 'Completed';
}

export interface Payment {
    id: string;
    date: string;
    amount: number;
    type: 'Membership' | 'Day Pass' | 'Room' | 'Event';
    customer: string;
    stripePaymentId: string;
    status: 'Succeeded' | 'Failed' | 'Pending';
}

// ──────────────────────── RESIDENTS ────────────────────────

export const residents: Resident[] = [
    {
        id: 'r1', name: 'Sarah Kim', email: 'sarah@example.com', whatsapp: '+49170...',
        roomType: 'Studio', roomNumber: 'S1', checkIn: '2026-02-01', checkOut: '2026-04-30',
        monthlyRate: 750, paymentStatus: 'Paid', paymentMethod: 'Stripe',
        notes: 'Vegan, needs standing desk',
    },
    {
        id: 'r2', name: 'Marcus Torres', email: 'marcus@example.com', whatsapp: '+44770...',
        roomType: '1-Bedroom', roomNumber: '1B-A', checkIn: '2026-01-15', checkOut: '2026-04-15',
        monthlyRate: 850, paymentStatus: 'Paid', paymentMethod: 'Stripe',
        notes: 'Startup founder, quiet room',
    },
    {
        id: 'r3', name: 'Elena Petrova', email: 'elena@example.com', whatsapp: '+359888...',
        roomType: 'Studio', roomNumber: 'S2', checkIn: '2026-03-01', checkOut: '2026-05-31',
        monthlyRate: 500, paymentStatus: 'Paid', paymentMethod: 'Stripe',
        notes: 'Founding member rate, returning guest',
    },
    {
        id: 'r4', name: 'James Chen', email: 'james@example.com', whatsapp: '+1650...',
        roomType: 'Studio', roomNumber: 'S3', checkIn: '2026-02-15', checkOut: '2026-03-15',
        monthlyRate: 750, paymentStatus: 'Paid', paymentMethod: 'Bank Transfer',
        notes: 'First time in Bansko',
    },
    {
        id: 'r5', name: 'Ana Dubois', email: 'ana@example.com', whatsapp: '+33612...',
        roomType: '1-Bedroom', roomNumber: '1B-B', checkIn: '2026-03-01', checkOut: '2026-06-30',
        monthlyRate: 600, paymentStatus: 'Paid', paymentMethod: 'Stripe',
        notes: 'Combo member, remote designer',
    },
    {
        id: 'r6', name: 'Liam O\'Brien', email: 'liam@example.com', whatsapp: '+353870...',
        roomType: 'Studio', roomNumber: 'S4', checkIn: '2026-03-10', checkOut: '2026-04-10',
        monthlyRate: 750, paymentStatus: 'Pending', paymentMethod: 'Stripe',
        notes: 'Arriving next week',
    },
    {
        id: 'r7', name: 'Yuki Tanaka', email: 'yuki@example.com', whatsapp: '+81903...',
        roomType: 'Studio', roomNumber: 'S5', checkIn: '2026-01-01', checkOut: '2026-03-31',
        monthlyRate: 750, paymentStatus: 'Paid', paymentMethod: 'Stripe',
        notes: 'Developer, loves skiing',
    },
    {
        id: 'r8', name: 'Sofia Garcia', email: 'sofia@example.com', whatsapp: '+34612...',
        roomType: '1-Bedroom', roomNumber: '1B-C', checkIn: '2026-02-20', checkOut: '2026-05-20',
        monthlyRate: 850, paymentStatus: 'Paid', paymentMethod: 'Bank Transfer',
        notes: 'Working on a book',
    },
];

// ──────────────────────── MEMBERS ────────────────────────

export const members: Member[] = [
    { id: 'm1', name: 'Ana Moreno', email: 'ana.m@example.com', whatsapp: '+34...', tier: 'Combo Monthly', stripeSubId: 'sub_001', startDate: '2026-01-15', nextBilling: '2026-04-15', active: true, roomMember: false, memberRate: null },
    { id: 'm2', name: 'Jan Wilder', email: 'jan@example.com', whatsapp: '+31...', tier: 'Coworking', stripeSubId: 'sub_002', startDate: '2026-02-01', nextBilling: '2026-04-01', active: true, roomMember: false, memberRate: null },
    { id: 'm3', name: 'Freya Lindqvist', email: 'freya@example.com', whatsapp: '+46...', tier: 'Spa', stripeSubId: 'sub_003', startDate: '2026-02-10', nextBilling: '2026-04-10', active: true, roomMember: false, memberRate: null },
    { id: 'm4', name: 'Elena Petrova', email: 'elena@example.com', whatsapp: '+359...', tier: 'Founding 10', stripeSubId: 'sub_004', startDate: '2026-01-01', nextBilling: '2027-01-01', active: true, roomMember: true, memberRate: 500 },
    { id: 'm5', name: 'Carlos Reyes', email: 'carlos@example.com', whatsapp: '+52...', tier: 'Founding 10', stripeSubId: 'sub_005', startDate: '2026-01-05', nextBilling: '2027-01-05', active: true, roomMember: false, memberRate: null },
    { id: 'm6', name: 'Ana Dubois', email: 'ana.d@example.com', whatsapp: '+33...', tier: 'Founding 10', stripeSubId: 'sub_006', startDate: '2026-01-10', nextBilling: '2027-01-10', active: true, roomMember: true, memberRate: 600 },
    { id: 'm7', name: 'Oliver Schmidt', email: 'oliver@example.com', whatsapp: '+49...', tier: 'Coworking', stripeSubId: 'sub_007', startDate: '2026-03-01', nextBilling: '2026-04-01', active: true, roomMember: false, memberRate: null },
    { id: 'm8', name: 'Mia Johansson', email: 'mia@example.com', whatsapp: '+46...', tier: 'Combo Monthly', stripeSubId: 'sub_008', startDate: '2026-02-20', nextBilling: '2026-03-20', active: true, roomMember: false, memberRate: null },
    { id: 'm9', name: 'Tom Baker', email: 'tom@example.com', whatsapp: '+44...', tier: 'Spa', stripeSubId: 'sub_009', startDate: '2026-01-15', nextBilling: '2026-04-15', active: true, roomMember: false, memberRate: null },
    { id: 'm10', name: 'Lucia Fernandez', email: 'lucia@example.com', whatsapp: '+34...', tier: 'Combo Monthly', stripeSubId: 'sub_010', startDate: '2025-12-01', nextBilling: '2026-03-01', active: false, roomMember: false, memberRate: null },
    { id: 'm11', name: 'David Park', email: 'david@example.com', whatsapp: '+82...', tier: 'Coworking', stripeSubId: 'sub_011', startDate: '2026-02-15', nextBilling: '2026-03-15', active: true, roomMember: false, memberRate: null },
    { id: 'm12', name: 'Nina Koval', email: 'nina@example.com', whatsapp: '+380...', tier: 'Founding 10', stripeSubId: 'sub_012', startDate: '2026-01-20', nextBilling: '2027-01-20', active: true, roomMember: false, memberRate: null },
    { id: 'm13', name: 'Felix Braun', email: 'felix@example.com', whatsapp: '+49...', tier: 'Standard Yearly', stripeSubId: 'sub_013', startDate: '2026-02-01', nextBilling: '2027-02-01', active: true, roomMember: false, memberRate: null },
    { id: 'm14', name: 'Ava Williams', email: 'ava@example.com', whatsapp: '+1...', tier: 'Combo Monthly', stripeSubId: 'sub_014', startDate: '2026-03-01', nextBilling: '2026-04-01', active: true, roomMember: false, memberRate: null },
    { id: 'm15', name: 'Riku Yamada', email: 'riku@example.com', whatsapp: '+81...', tier: 'Coworking', stripeSubId: 'sub_015', startDate: '2026-02-25', nextBilling: '2026-03-25', active: true, roomMember: false, memberRate: null },
];

// ──────────────────────── DAY PASSES ────────────────────────

export const dayPasses: DayPass[] = [
    { id: 'dp1', name: 'Alex Turner', email: 'alex@gmail.com', date: '2026-03-01', stripePaymentId: 'pi_dp001', paid: true },
    { id: 'dp2', name: 'Emma Watson', email: 'emma.w@gmail.com', date: '2026-03-01', stripePaymentId: 'pi_dp002', paid: true },
    { id: 'dp3', name: 'Chris Martin', email: 'chris@gmail.com', date: '2026-03-02', stripePaymentId: 'pi_dp003', paid: true },
    { id: 'dp4', name: 'Natasha Romanova', email: 'nat@gmail.com', date: '2026-03-02', stripePaymentId: 'pi_dp004', paid: true },
    { id: 'dp5', name: 'Peter Parker', email: 'peter@gmail.com', date: '2026-03-02', stripePaymentId: 'pi_dp005', paid: true },
    { id: 'dp6', name: 'Diana Prince', email: 'diana@gmail.com', date: '2026-03-03', stripePaymentId: 'pi_dp006', paid: true },
    { id: 'dp7', name: 'Bruce Wayne', email: 'bruce@gmail.com', date: '2026-03-04', stripePaymentId: 'pi_dp007', paid: true },
    { id: 'dp8', name: 'Clark Kent', email: 'clark@gmail.com', date: '2026-03-04', stripePaymentId: 'pi_dp008', paid: true },
    { id: 'dp9', name: 'Tony Stark', email: 'tony@gmail.com', date: '2026-03-05', stripePaymentId: 'pi_dp009', paid: true },
    { id: 'dp10', name: 'Wanda Maximoff', email: 'wanda@gmail.com', date: '2026-03-06', stripePaymentId: 'pi_dp010', paid: true },
    { id: 'dp11', name: 'Steve Rogers', email: 'steve@gmail.com', date: '2026-03-07', stripePaymentId: 'pi_dp011', paid: true },
    { id: 'dp12', name: 'Lara Croft', email: 'lara@gmail.com', date: '2026-03-08', stripePaymentId: 'pi_dp012', paid: true },
    { id: 'dp13', name: 'Nathan Drake', email: 'nathan@gmail.com', date: '2026-03-09', stripePaymentId: 'pi_dp013', paid: true },
    { id: 'dp14', name: 'Aloy Nora', email: 'aloy@gmail.com', date: '2026-03-10', stripePaymentId: 'pi_dp014', paid: true },
    { id: 'dp15', name: 'Joel Miller', email: 'joel@gmail.com', date: '2026-03-11', stripePaymentId: 'pi_dp015', paid: true },
    { id: 'dp16', name: 'Ellie Williams', email: 'ellie@gmail.com', date: '2026-03-12', stripePaymentId: 'pi_dp016', paid: true },
    { id: 'dp17', name: 'John Marston', email: 'john@gmail.com', date: '2026-03-13', stripePaymentId: 'pi_dp017', paid: true },
    { id: 'dp18', name: 'Arthur Morgan', email: 'arthur@gmail.com', date: '2026-03-14', stripePaymentId: 'pi_dp018', paid: true },
];

// ──────────────────────── EVENTS ────────────────────────

export const events: CommunityEvent[] = [
    {
        id: 'e1', name: 'Social Sauna', date: '2026-03-02', time: '18:00', emoji: '🧖', maxSpots: 15,
        rsvps: [
            { name: 'Sarah Kim', email: 'sarah@example.com', confirmed: true },
            { name: 'Marcus Torres', email: 'marcus@example.com', confirmed: true },
            { name: 'Elena Petrova', email: 'elena@example.com', confirmed: true },
            { name: 'Ana Moreno', email: 'ana.m@example.com', confirmed: true },
            { name: 'Jan Wilder', email: 'jan@example.com', confirmed: true },
            { name: 'Yuki Tanaka', email: 'yuki@example.com', confirmed: true },
            { name: 'Mia Johansson', email: 'mia@example.com', confirmed: false },
            { name: 'Tom Baker', email: 'tom@example.com', confirmed: true },
        ],
        status: 'Open',
    },
    {
        id: 'e2', name: 'Work From Anywhere', date: '2026-03-03', time: '10:00', emoji: '🌍', maxSpots: 20,
        rsvps: [
            { name: 'James Chen', email: 'james@example.com', confirmed: true },
            { name: 'Oliver Schmidt', email: 'oliver@example.com', confirmed: true },
            { name: 'David Park', email: 'david@example.com', confirmed: true },
        ],
        status: 'Open',
    },
    {
        id: 'e3', name: 'Community Dinner', date: '2026-03-04', time: '19:30', emoji: '👨‍🍳', maxSpots: 20,
        rsvps: [
            { name: 'Sarah Kim', email: 'sarah@example.com', confirmed: true },
            { name: 'Marcus Torres', email: 'marcus@example.com', confirmed: true },
            { name: 'Elena Petrova', email: 'elena@example.com', confirmed: true },
            { name: 'Ana Dubois', email: 'ana.d@example.com', confirmed: true },
            { name: 'James Chen', email: 'james@example.com', confirmed: true },
            { name: 'Yuki Tanaka', email: 'yuki@example.com', confirmed: true },
            { name: 'Sofia Garcia', email: 'sofia@example.com', confirmed: true },
            { name: 'Freya Lindqvist', email: 'freya@example.com', confirmed: true },
            { name: 'Ana Moreno', email: 'ana.m@example.com', confirmed: true },
            { name: 'Mia Johansson', email: 'mia@example.com', confirmed: true },
            { name: 'Nina Koval', email: 'nina@example.com', confirmed: true },
            { name: 'Ava Williams', email: 'ava@example.com', confirmed: true },
        ],
        status: 'Open',
    },
    {
        id: 'e4', name: 'Members Bar Night', date: '2026-03-05', time: '20:00', emoji: '🍺', maxSpots: 25,
        rsvps: [
            { name: 'Sarah Kim', email: 'sarah@example.com', confirmed: true },
            { name: 'Marcus Torres', email: 'marcus@example.com', confirmed: true },
            { name: 'Elena Petrova', email: 'elena@example.com', confirmed: true },
            { name: 'Ana Moreno', email: 'ana.m@example.com', confirmed: true },
            { name: 'Jan Wilder', email: 'jan@example.com', confirmed: true },
            { name: 'Carlos Reyes', email: 'carlos@example.com', confirmed: true },
            { name: 'Tom Baker', email: 'tom@example.com', confirmed: true },
            { name: 'Felix Braun', email: 'felix@example.com', confirmed: true },
            { name: 'Riku Yamada', email: 'riku@example.com', confirmed: true },
            { name: 'Oliver Schmidt', email: 'oliver@example.com', confirmed: true },
        ],
        status: 'Open',
    },
    {
        id: 'e5', name: 'Activity Day', date: '2026-03-06', time: '09:00', emoji: '🎿', maxSpots: 15,
        rsvps: [
            { name: 'James Chen', email: 'james@example.com', confirmed: true },
            { name: 'Yuki Tanaka', email: 'yuki@example.com', confirmed: true },
            { name: 'Marcus Torres', email: 'marcus@example.com', confirmed: true },
            { name: 'Ana Dubois', email: 'ana.d@example.com', confirmed: true },
            { name: 'David Park', email: 'david@example.com', confirmed: true },
            { name: 'Riku Yamada', email: 'riku@example.com', confirmed: true },
        ],
        status: 'Open',
    },
    {
        id: 'e6', name: 'Post-Activity Dinner', date: '2026-03-07', time: '19:00', emoji: '🍝', maxSpots: 20,
        rsvps: [
            { name: 'James Chen', email: 'james@example.com', confirmed: true },
            { name: 'Yuki Tanaka', email: 'yuki@example.com', confirmed: true },
            { name: 'Marcus Torres', email: 'marcus@example.com', confirmed: true },
            { name: 'Sofia Garcia', email: 'sofia@example.com', confirmed: true },
        ],
        status: 'Open',
    },
    {
        id: 'e7', name: 'Sunday Brunch', date: '2026-03-08', time: '11:00', emoji: '🥐', maxSpots: 25,
        rsvps: [
            { name: 'Sarah Kim', email: 'sarah@example.com', confirmed: true },
            { name: 'Elena Petrova', email: 'elena@example.com', confirmed: true },
            { name: 'Ana Dubois', email: 'ana.d@example.com', confirmed: true },
            { name: 'James Chen', email: 'james@example.com', confirmed: true },
            { name: 'Sofia Garcia', email: 'sofia@example.com', confirmed: true },
            { name: 'Ana Moreno', email: 'ana.m@example.com', confirmed: true },
            { name: 'Freya Lindqvist', email: 'freya@example.com', confirmed: true },
        ],
        status: 'Open',
    },
];

// ──────────────────────── PAYMENTS ────────────────────────

export const payments: Payment[] = [
    { id: 'p1', date: '2026-03-01', amount: 150, type: 'Membership', customer: 'Ana Moreno', stripePaymentId: 'pi_101', status: 'Succeeded' },
    { id: 'p2', date: '2026-03-01', amount: 750, type: 'Room', customer: 'Sarah Kim', stripePaymentId: 'pi_102', status: 'Succeeded' },
    { id: 'p3', date: '2026-03-01', amount: 850, type: 'Room', customer: 'Ana Dubois', stripePaymentId: 'pi_103', status: 'Succeeded' },
    { id: 'p4', date: '2026-03-01', amount: 500, type: 'Room', customer: 'Elena Petrova', stripePaymentId: 'pi_104', status: 'Succeeded' },
    { id: 'p5', date: '2026-03-01', amount: 15, type: 'Day Pass', customer: 'Alex Turner', stripePaymentId: 'pi_dp001', status: 'Succeeded' },
    { id: 'p6', date: '2026-03-01', amount: 15, type: 'Day Pass', customer: 'Emma Watson', stripePaymentId: 'pi_dp002', status: 'Succeeded' },
    { id: 'p7', date: '2026-03-01', amount: 130, type: 'Membership', customer: 'Oliver Schmidt', stripePaymentId: 'pi_105', status: 'Succeeded' },
    { id: 'p8', date: '2026-03-02', amount: 15, type: 'Day Pass', customer: 'Chris Martin', stripePaymentId: 'pi_dp003', status: 'Succeeded' },
    { id: 'p9', date: '2026-03-02', amount: 75, type: 'Membership', customer: 'Tom Baker', stripePaymentId: 'pi_106', status: 'Succeeded' },
    { id: 'p10', date: '2026-03-02', amount: 15, type: 'Day Pass', customer: 'Natasha Romanova', stripePaymentId: 'pi_dp004', status: 'Succeeded' },
    { id: 'p11', date: '2026-03-03', amount: 150, type: 'Membership', customer: 'Mia Johansson', stripePaymentId: 'pi_107', status: 'Succeeded' },
    { id: 'p12', date: '2026-03-04', amount: 15, type: 'Day Pass', customer: 'Bruce Wayne', stripePaymentId: 'pi_dp007', status: 'Succeeded' },
    { id: 'p13', date: '2026-03-05', amount: 750, type: 'Room', customer: 'Liam O\'Brien', stripePaymentId: 'pi_108', status: 'Failed' },
    { id: 'p14', date: '2026-03-05', amount: 15, type: 'Day Pass', customer: 'Tony Stark', stripePaymentId: 'pi_dp009', status: 'Succeeded' },
    { id: 'p15', date: '2026-03-06', amount: 130, type: 'Membership', customer: 'David Park', stripePaymentId: 'pi_109', status: 'Succeeded' },
    { id: 'p16', date: '2026-03-07', amount: 15, type: 'Day Pass', customer: 'Steve Rogers', stripePaymentId: 'pi_dp011', status: 'Succeeded' },
    { id: 'p17', date: '2026-03-08', amount: 850, type: 'Room', customer: 'Sofia Garcia', stripePaymentId: 'pi_110', status: 'Succeeded' },
    { id: 'p18', date: '2026-03-10', amount: 150, type: 'Membership', customer: 'Ava Williams', stripePaymentId: 'pi_111', status: 'Succeeded' },
];

// ──────────────────────── ROOMS (for calendar) ────────────────────────

export interface Room {
    id: string;
    name: string;
    type: 'Studio' | '1-Bedroom';
}

export const rooms: Room[] = [
    { id: 'S1', name: 'Studio 1', type: 'Studio' },
    { id: 'S2', name: 'Studio 2', type: 'Studio' },
    { id: 'S3', name: 'Studio 3', type: 'Studio' },
    { id: 'S4', name: 'Studio 4', type: 'Studio' },
    { id: 'S5', name: 'Studio 5', type: 'Studio' },
    { id: '1B-A', name: '1-Bed A', type: '1-Bedroom' },
    { id: '1B-B', name: '1-Bed B', type: '1-Bedroom' },
    { id: '1B-C', name: '1-Bed C', type: '1-Bedroom' },
];

// ──────────────────────── COMPUTED KPIs ────────────────────────

export function getKPIs() {
    const activeMembers = members.filter(m => m.active).length;
    const totalRooms = rooms.length;
    const occupiedRooms = residents.filter(r => {
        const now = new Date('2026-03-02');
        return new Date(r.checkIn) <= now && new Date(r.checkOut) >= now;
    }).length;
    const occupancyPct = Math.round((occupiedRooms / totalRooms) * 100);
    const revenueThisMonth = payments
        .filter(p => p.date.startsWith('2026-03') && p.status === 'Succeeded')
        .reduce((sum, p) => sum + p.amount, 0);
    const dayPassesSold = dayPasses.filter(d => d.date.startsWith('2026-03') && d.paid).length;

    return { activeMembers, occupancyPct, revenueThisMonth, dayPassesSold, totalRooms, occupiedRooms };
}
