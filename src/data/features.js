export const featuresList = [
  {
    id: 'community-management',
    badge: 'Core Platform',
    title: 'Community Management',
    description:
      'Create structured digital communities where administrators can organize members, manage access, and coordinate shared spaces from one mobile experience.',
    points: [
      'Create and configure dedicated communities',
      'Organize members within admin-managed groups',
      'Support multiple community associations where permitted',
      'Group activities into community-specific rooms',
      'Keep community navigation simple and intuitive',
    ],
    screen: 'dashboard',
  },
  {
    id: 'points-wallet',
    badge: 'Points System',
    title: 'Points Wallet',
    description:
      'Maintain a clear record of member participation with an in-app points balance and transparent activity log for additions and deductions.',
    points: [
      'View current in-app points balance per community',
      'Record administrator-managed points additions',
      'Record administrator-managed points deductions',
      'Browse a chronological points activity history',
      'Use points for eligible community activities',
    ],
    note: 'CircleNest uses an in-app points system for participation. Points are not a cash withdrawal balance.',
    screen: 'wallet',
  },
  {
    id: 'committee-management',
    badge: 'Shared Activities',
    title: 'Committee Activities',
    description:
      'Coordinate point-based committee rounds inside your community with defined entry points, shared points pools, and clear participation tracking.',
    points: [
      'Create structured committee rooms',
      'Set clear entry points for participation',
      'Pool member points within the activity room',
      'Display winner allocation transparently',
      'Track round status and participant lists',
    ],
    screen: 'rooms',
  },
  {
    id: 'number-pulse',
    badge: 'Interactive Experience',
    title: 'Number Pulse',
    description:
      'Bring energy to community sessions with an interactive 1–10 number highlighting experience built around points-based participation.',
    points: [
      'Interactive grid of numbers from 1 to 10',
      'Smooth animated number highlighting preview',
      'Clear entry points and shared points pool display',
      'Transparent winner selection display',
      'Designed specifically for mobile touch interaction',
    ],
    screen: 'number-pulse',
  },
  {
    id: 'number-selection',
    badge: 'Interactive Experience',
    title: 'Number Selection',
    description:
      'Run flexible number-based community activities where members can pick one or multiple digits from 0–9 with clear point totals.',
    points: [
      'Support for multiple number selections (0–9)',
      'Per-selection entry points calculation',
      'Shared points pool visibility',
      'Clear winner allocation display',
      'Instant visual summary before confirming',
    ],
    screen: 'number-selection',
  },
  {
    id: 'room-management',
    badge: 'Spaces & Flow',
    title: 'Room Management',
    description:
      'Keep every activity neatly organized inside dedicated community rooms so members always know what is open and where to participate.',
    points: [
      'Create dedicated rooms for different activities',
      'Control room availability and open status',
      'Review participating members at a glance',
      'Organize active and completed sessions',
      'Simple room cards built for quick access',
    ],
    screen: 'rooms',
  },
  {
    id: 'admin-controls',
    badge: 'Administration',
    title: 'Admin Controls',
    description:
      'Give community administrators practical tools to keep membership organized, points updated, and shared activities running smoothly.',
    points: [
      'Add, review, and organize community members',
      'Manage points additions and deductions',
      'Configure rooms and activity parameters',
      'Monitor overall member participation',
      'Maintain centralized community oversight',
    ],
    screen: 'members',
  },
  {
    id: 'member-experience',
    badge: 'Member First',
    title: 'Member Experience',
    description:
      'A calm, mobile-first interface where members can check their communities, review points history, and join activities without clutter.',
    points: [
      'Access communities where you have been added',
      'Check your current points balance anytime',
      'Join available community rooms and activities',
      'Review your past participation history',
      'Switch smoothly between multiple communities',
    ],
    screen: 'dashboard',
  },
];
