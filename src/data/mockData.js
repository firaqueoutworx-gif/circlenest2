// All names, communities, balances, and activities below are strictly illustrative sample data.
export const sampleCommunities = [
  {
    id: 'c1',
    name: 'Northside Circle',
    role: 'Admin',
    members: 24,
    rooms: 3,
    points: '4,250',
  },
  {
    id: 'c2',
    name: 'Weekend Club',
    role: 'Member',
    members: 18,
    rooms: 2,
    points: '1,180',
  },
];

export const sampleWalletActivity = [
  {
    id: 'w1',
    title: 'Committee Round #08',
    subtitle: 'Northside Circle • Shared Pool',
    amount: '+240 pts',
    type: 'credit',
    time: 'Illustrative',
  },
  {
    id: 'w2',
    title: 'Number Pulse Entry',
    subtitle: 'Northside Circle • Room A',
    amount: '-50 pts',
    type: 'debit',
    time: 'Illustrative',
  },
  {
    id: 'w3',
    title: 'Admin Adjustment',
    subtitle: 'Weekend Club • Addition',
    amount: '+300 pts',
    type: 'credit',
    time: 'Illustrative',
  },
  {
    id: 'w4',
    title: 'Number Selection',
    subtitle: 'Weekend Club • 2 digits',
    amount: '-40 pts',
    type: 'debit',
    time: 'Illustrative',
  },
];

export const sampleRooms = [
  {
    id: 'r1',
    title: 'Evening Committee',
    category: 'Committee',
    participants: 12,
    entry: '100 pts',
    pool: '1,200 pts',
    status: 'Open',
  },
  {
    id: 'r2',
    title: 'Number Pulse Live',
    category: 'Pulse 1–10',
    participants: 10,
    entry: '50 pts',
    pool: '500 pts',
    status: 'Active',
  },
  {
    id: 'r3',
    title: 'Digit Pick Room',
    category: 'Select 0–9',
    participants: 14,
    entry: '20 pts',
    pool: '280 pts',
    status: 'Open',
  },
];

export const sampleMembers = [
  { id: 'm1', name: 'Aarav M.', initials: 'AM', role: 'Admin', points: '1,450 pts' },
  { id: 'm2', name: 'Meera K.', initials: 'MK', role: 'Member', points: '980 pts' },
  { id: 'm3', name: 'Rohan S.', initials: 'RS', role: 'Member', points: '820 pts' },
  { id: 'm4', name: 'Priya D.', initials: 'PD', role: 'Member', points: '640 pts' },
  { id: 'm5', name: 'Kabir T.', initials: 'KT', role: 'Member', points: '510 pts' },
];
