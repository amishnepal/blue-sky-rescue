import ourWork1 from '../assets/our-work-1.png';
import ourWork2 from '../assets/our-work-2.png';
import bhotekoshi1 from '../assets/bhotekoshi-1.jpeg';
import bhotekoshi2 from '../assets/bhotekoshi-2.jpeg';
import bhotekoshi3 from '../assets/bhotekoshi-3.jpeg';
import bhotekoshi4 from '../assets/bhotekoshi-4.jpeg';
import bhotekoshi5 from '../assets/bhotekoshi-5.jpeg';
import bhotekoshi6 from '../assets/bhotekoshi-6.jpeg';
import bhotekoshi7 from '../assets/bhotekoshi-7.jpeg';
import bhotekoshi8img from '../assets/bhotekoshi-8.jpeg';
import bhotekoshi9 from '../assets/bhotekoshi-9.jpeg';
import bhotekoshi10 from '../assets/bhotekoshi-10.jpeg';
import bhotekoshiVideo1 from '../assets/bhotekoshi-8.mp4';
import bhotekoshiVideo2 from '../assets/bhotekoshi-11.mp4';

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
    description: 'Rapid disaster response and rescue operation during the devastating 7.8 magnitude earthquake — search and rescue, medical aid, and relief distribution across affected districts.',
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
      'Rescue team helping an elderly person across rocky terrain beside the flooded Bhote Koshi River',
    date: '26 August 2026',
    dateTime: '2026-08-26',
    location: 'Rasuwa and downstream districts',
    title: 'Bhote Koshi Flood 2026',
    description: 'Emergency flood rescue and evacuation operations along the Bhote Koshi River — swift deployment of search teams, boat rescue, and humanitarian relief support.',
    services: [
      { label: 'Search Operations', icon: 'compass' },
      { label: 'Evacuation', icon: 'boat' },
      { label: 'Relief Support', icon: 'handshake' },
    ],
    gallery: {
      images: [bhotekoshi1, bhotekoshi2, bhotekoshi3, bhotekoshi4, bhotekoshi5, bhotekoshi6, bhotekoshi7, bhotekoshi8img, bhotekoshi9, bhotekoshi10],
      videos: [bhotekoshiVideo1, bhotekoshiVideo2],
      details: 'On 26 August 2026, the Bhote Koshi River surged to catastrophic levels following intense monsoon rainfall, devastating communities in Rasuwa and downstream districts. Blue Sky Rescue Nepal deployed teams within hours — conducting swift water rescues, evacuating stranded families, and setting up relief camps. Over 150 volunteers worked around the clock for 5 days, rescuing 200+ individuals and distributing essential supplies to 500+ affected families.',
    },
  },
];
