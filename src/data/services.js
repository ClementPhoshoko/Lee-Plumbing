import {
  Building2,
  Gauge,
  HardHat,
  Package,
  Pipette,
  Wrench,
} from 'lucide-react';
import buildingMaintenanceImage from '../assets/services/showers.jpg';
import procurementImage from '../assets/services/1000423655.jpg';
import plumbingMaintenanceImage from '../assets/services/1000423626.jpg';
import pipesAndFittingsImage from '../assets/services/1000423648.jpg';
import constructionSupportImage from '../assets/services/1000423641.jpg';
import waterMeteringImage from '../assets/services/meters.jpg';

export const serviceLinks = [
  {
    label: 'Plumbing maintenance & repairs',
    description: 'Inspections, repairs and maintenance for leaks, taps, valves, pipework and plumbing fixtures.',
    href: '/services/plumbing-maintenance-repairs',
    Icon: Wrench,
    image: plumbingMaintenanceImage,
    imageAlt: 'Newly installed toilet and plumbing fixtures in a tiled bathroom',
  },
  {
    label: 'Water metering maintenance',
    description: 'Inspection, maintenance, repair, replacement and reinstallation of water meters and connections.',
    href: '/services/water-metering-maintenance',
    Icon: Gauge,
    image: waterMeteringImage,
    imageAlt: 'Water meters and pipe connections',
  },
  {
    label: 'Pipes, fittings & materials',
    description: 'Pipes, tubes, fittings, fixtures, valves and related hardware, subject to availability and specification.',
    href: '/services/pipes-fittings-materials',
    Icon: Pipette,
    image: pipesAndFittingsImage,
    imageAlt: 'Copper and PVC pipework with fittings',
  },
  {
    label: 'Building & facility maintenance',
    description: 'Planned and responsive support for residential, commercial and public facilities, including minor building maintenance.',
    href: '/services/facility-maintenance',
    Icon: Building2,
    image: buildingMaintenanceImage,
    imageAlt: 'Completed shower fixture in a tiled bathroom',
  },
  {
    label: 'Construction support',
    description: 'Plumbing-related subcontracting and project support, subject to project scope and applicable qualifications and registrations.',
    href: '/services/construction-support',
    Icon: HardHat,
    image: constructionSupportImage,
    imageAlt: 'Plumbing pipework being fitted around a concealed cistern during construction',
  },
  {
    label: 'General procurement',
    description: 'Sourcing and supply within registered CSD commodity categories and client specifications.',
    href: '/services/general-procurement',
    Icon: Package,
    image: procurementImage,
    imageAlt: 'Hot-water cylinder and associated plumbing pipework',
  },
];
