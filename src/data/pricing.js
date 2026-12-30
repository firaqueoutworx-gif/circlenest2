export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'For getting started with CircleNest',
    priceLabel: 'Pricing coming soon',
    description:
      'Plan entitlements and availability will be published here prior to general launch.',
    featured: false,
    ctaLabel: 'Explore CircleNest',
    ctaTo: '/features',
    features: [
      'Community access for eligible members',
      'Core points wallet visibility',
      'Access to assigned community rooms',
      'Participation history overview',
      'Final plan limits to be confirmed',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Expanded tools for community organizers',
    priceLabel: 'Pricing coming soon',
    description:
      'Designed for administrators looking for extended room and activity management capabilities once confirmed.',
    featured: true,
    ctaLabel: 'View Download Status',
    ctaTo: '/download',
    features: [
      'Expanded community organization tools',
      'Enhanced room and activity configuration',
      'Detailed member participation tracking',
      'Streamlined points administration',
      'Final pricing and entitlements to be confirmed',
    ],
  },
];

export const comparisonRows = [
  {
    feature: 'Mobile-first community access',
    free: 'To be confirmed',
    premium: 'To be confirmed',
  },
  {
    feature: 'In-app points wallet & activity history',
    free: 'Included concept',
    premium: 'Included concept',
  },
  {
    feature: 'Community room organization',
    free: 'To be confirmed',
    premium: 'To be confirmed',
  },
  {
    feature: 'Committee & number-based activities',
    free: 'To be confirmed',
    premium: 'To be confirmed',
  },
  {
    feature: 'Multi-community management limits',
    free: 'To be confirmed',
    premium: 'To be confirmed',
  },
  {
    feature: 'Subscription pricing',
    free: 'Coming soon',
    premium: 'Coming soon',
  },
];

export const pricingFaq = [
  {
    id: 'pricing-final',
    question: 'Are the prices and plan limits final?',
    answer:
      'No. Pricing and specific plan entitlements are not yet finalized and will be updated once officially announced.',
  },
  {
    id: 'website-checkout',
    question: 'Can I purchase a plan on this website?',
    answer:
      'No. This public website is informational only and does not process payments or subscriptions.',
  },
  {
    id: 'points-money',
    question: 'Are in-app points a paid currency or cash balance?',
    answer:
      'No. CircleNest uses an in-app points system for community participation only. Real-money withdrawals are not supported.',
  },
];
