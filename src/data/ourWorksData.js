import ourWork1 from '../assets/our-work-1.png';
import ourWork2 from '../assets/our-work-2.png';

export const ourWorksData = [
  {
    id: 'nepal-earthquake-2015',
    image: ourWork1,
    imageAlt:
      'Volunteers distributing humanitarian aid boxes to residents in a mountain village in Gorkha after the 2015 earthquake',
    date: '25 April 2015',
    dateTime: '2015-04-25',
    location: 'Gorkha and surrounding districts',
    title: 'Nepal Earthquake 2015',
    description: 'Response to the 7.8 magnitude earthquake.',
    services: [
      { label: 'Search and Rescue', icon: 'search' },
      { label: 'Medical Aid', icon: 'medical' },
      { label: 'Relief Distribution', icon: 'relief' },
    ],
  },
  {
    id: 'bhotekoshi-flood-2026',
    image: ourWork2,
    imageAlt:
      'Rescue team helping an elderly person across rocky terrain beside the flooded Bhotekoshi River',
    date: '26 August 2026',
    dateTime: '2026-08-26',
    location: 'Rasuwa and downstream districts',
    title: 'Bhotekoshi Flood 2026',
    description: 'Response to the devastating Bhotekoshi River flood.',
    services: [
      { label: 'Search Operations', icon: 'compass' },
      { label: 'Evacuation', icon: 'boat' },
      { label: 'Relief Support', icon: 'handshake' },
    ],
  },
];
