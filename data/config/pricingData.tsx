import {
  PricingTier,
  PricingTierFrequency,
} from '@/data/config/pricingDataInterface';

export const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    id: 'tier-1',
    href: '/subscribe',
    discountPrice: { '1': '', '2': '' },
    price: { '1': '$0', '2': '$0' },
    description: 'Get all goodies for free, no credit card required.',
    features: [
      'Multi-platform compatibility',
      'Real-time notification system',
      'Advanced user permissions',
    ],
    featured: false,
    highlighted: false,
    cta: 'Sign up',
  },
];

export const pricingFrequencies: PricingTierFrequency[] = [
  {
    id: '03212a22-35cf-4d8d-a901-cde3fd90814a',
    value: '1',
    label: 'Monthly',
    priceSuffix: '/month',
  },
  {
    id: '1a80a21c-9515-4d80-a9af-9fb71ccbad2b',
    value: '2',
    label: 'Annually',
    priceSuffix: '/year',
  },
];
