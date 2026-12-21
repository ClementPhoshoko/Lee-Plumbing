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
    overview: 'Plumbing inspections, repairs and maintenance for leaks, taps, valves, pipework, toilets, sinks, showers and related fixtures. Drainage work is undertaken within the team’s competence and applicable requirements.',
    seoTitle: 'Plumbing Maintenance & Repairs | Lee Plumbing',
    seoDescription: 'Plumbing inspections, repairs and maintenance for leaks, taps, valves, pipework and fixtures. Drainage work is subject to competence and requirements.',
    scope: ['Inspection and repair of leaks, taps, valves and pipework.', 'Maintenance and repair of toilets, sinks, showers and related plumbing fixtures.', 'Drainage troubleshooting and basic maintenance where within the appointed team’s competence.'],
    href: '/services/plumbing-maintenance-repairs',
    Icon: Wrench,
    image: plumbingMaintenanceImage,
    imageAlt: 'Newly installed toilet and plumbing fixtures in a tiled bathroom',
  },
  {
    label: 'Water metering maintenance',
    description: 'Inspection, maintenance, repair, replacement and reinstallation of water meters and connections.',
    overview: 'Water-meter inspection, maintenance, repair, replacement and reinstallation, including associated meter connections, pipework and fittings.',
    seoTitle: 'Water Meter Maintenance | Lee Plumbing',
    seoDescription: 'Water-meter inspection, maintenance, repair, replacement and reinstallation, including meter connections, pipework and fittings.',
    scope: ['Inspection, maintenance and repair of water meters and meter connections.', 'Replacement and reinstallation of water meters, related pipework and fittings where required.'],
    href: '/services/water-metering-maintenance',
    Icon: Gauge,
    image: waterMeteringImage,
    imageAlt: 'Water meters and pipe connections',
  },
  {
    label: 'Pipes, fittings & materials',
    description: 'Pipes, tubes, fittings, fixtures, valves and related hardware, subject to availability and specification.',
    overview: 'Sourcing and supply of pipes, tubes, fittings, plumbing fixtures, valves, connectors and related hardware according to client specifications and availability.',
    seoTitle: 'Pipes, Fittings & Plumbing Materials | Lee Plumbing',
    seoDescription: 'Sourcing and supply of plumbing pipes, tubes, fittings, fixtures, valves and connectors according to client specifications and availability.',
    scope: ['Supply of pipes, piping and pipe fittings.', 'Supply of tubes, tubing and tube fittings.', 'Supply of plumbing fixtures, valves, connectors and related hardware subject to availability and specification.'],
    href: '/services/pipes-fittings-materials',
    Icon: Pipette,
    image: pipesAndFittingsImage,
    imageAlt: 'Copper and PVC pipework with fittings',
  },
  {
    label: 'Building & facility maintenance',
    description: 'Planned and responsive support for residential, commercial and public facilities, including minor building maintenance.',
    overview: 'Planned and responsive maintenance support for residential, commercial and public facilities, including minor building maintenance and coordination of qualified trades where required.',
    seoTitle: 'Building & Facility Maintenance | Lee Plumbing',
    seoDescription: 'Planned and responsive maintenance for residential, commercial and public facilities, including minor building maintenance and trade coordination.',
    scope: ['Planned and reactive maintenance support for residential, commercial and public facilities.', 'Minor building maintenance.', 'Coordination of suitably qualified trades where required.'],
    href: '/services/facility-maintenance',
    Icon: Building2,
    image: buildingMaintenanceImage,
    imageAlt: 'Completed shower fixture in a tiled bathroom',
  },
  {
    label: 'Construction support',
    description: 'Plumbing-related subcontracting and project support, subject to project scope and applicable qualifications and registrations.',
    overview: 'Plumbing-related subcontracting and project support for contractors and property maintenance providers, subject to scope and applicable qualification and registration requirements.',
    seoTitle: 'Plumbing Construction Support | Lee Plumbing',
    seoDescription: 'Plumbing subcontracting and project support for contractors, subject to project scope and applicable qualification and registration requirements.',
    scope: ['Plumbing-related subcontracting support for building contractors and property maintenance providers.', 'Construction and maintenance project support subject to tender scope, qualifications and required registrations.'],
    href: '/services/construction-support',
    Icon: HardHat,
    image: constructionSupportImage,
    imageAlt: 'Plumbing pipework being fitted around a concealed cistern during construction',
  },
  {
    label: 'General procurement',
    description: 'Sourcing and supply within registered CSD commodity categories and client specifications.',
    overview: 'General sourcing and supply of goods within the company’s registered CSD commodity categories and in accordance with client requirements.',
    seoTitle: 'General Procurement & Supplies | Lee Plumbing',
    seoDescription: 'General sourcing and supply within the company’s registered CSD commodity categories and in line with client requirements.',
    scope: ['Sourcing and supply of goods listed within the company’s registered CSD commodity categories.', 'Supply in line with client specifications.'],
    href: '/services/general-procurement',
    Icon: Package,
    image: procurementImage,
    imageAlt: 'Hot-water cylinder and associated plumbing pipework',
  },
];
