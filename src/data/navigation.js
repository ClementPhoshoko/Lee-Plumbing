import {
  Building2,
  BadgeCheck,
  Droplets,
  Gauge,
  HardHat,
  House,
  Package,
  Pipette,
  UsersRound,
  Wrench,
} from 'lucide-react';

export const serviceLinks = [
  {
    label: 'Plumbing maintenance & repairs',
    description: 'Repairs and maintenance for pipework and fixtures.',
    href: '/services/plumbing-maintenance-repairs',
    Icon: Wrench,
  },
  {
    label: 'Water metering maintenance',
    description: 'Inspection, repair and replacement of meters.',
    href: '/services/water-metering-maintenance',
    Icon: Gauge,
  },
  {
    label: 'Pipes, fittings & materials',
    description: 'Supply according to client specifications.',
    href: '/services/pipes-fittings-materials',
    Icon: Pipette,
  },
  {
    label: 'Building & facility maintenance',
    description: 'Planned and responsive maintenance support.',
    href: '/services/facility-maintenance',
    Icon: Building2,
  },
  {
    label: 'Construction support',
    description: 'Plumbing-related subcontracting and project support.',
    href: '/services/construction-support',
    Icon: HardHat,
  },
  {
    label: 'General procurement',
    description: 'Sourcing within registered commodity categories.',
    href: '/services/general-procurement',
    Icon: Package,
  },
];

export const primaryLinks = [
  { label: 'Home', href: '/', Icon: House },
  { label: 'About Us', href: '/about', Icon: Building2 },
  { label: 'Who We Serve', href: '/sectors', Icon: UsersRound },
  { label: 'Compliance', href: '/compliance', Icon: BadgeCheck },
];

export const companyLinks = [
  { label: 'About Lee Plumbing', href: '/about' },
  { label: 'Who We Serve', href: '/sectors' },
  { label: 'Compliance & Registration', href: '/compliance' },
];
