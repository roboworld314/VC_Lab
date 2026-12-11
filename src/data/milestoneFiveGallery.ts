import type { GalleryWindow } from './milestoneThreeGallery';

const milestonePhoto = (filename: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/images/milestone-5/${filename}`;

// Stable window numbers: M5-01 through M5-07, in page order.
// Keep the cover first, followed by photographs in display order.
// Add more entries to a window's photos array to extend its carousel.

export const handsOnWindows: GalleryWindow[] = [
  {
    id: 'm5-01',
    caption: 'Our students and their robots',
    photos: [
      {
        src: milestonePhoto('Image_20261211002628_186_41.png'),
        alt: 'The class posing with their robotic vehicles and signs in the Vehicle Computing Lab',
      },
      {
        src: milestonePhoto('Image_20261211002622_184_41.png'),
        alt: 'Students and the instructor gathered with their robots for a class photograph in the lab',
      },
      {
        src: milestonePhoto('Image_20261211002625_185_41.png'),
        alt: 'Students celebrating together with their robots in the Vehicle Computing Lab',
      },
    ],
  },
  {
    id: 'm5-02',
    caption: 'AI-assisted programming',
    photos: [
      {
        src: milestonePhoto('Image_20261211003612_222_41.jpg'),
        alt: 'Two students testing a robotic vehicle beside a water bottle on the lab road network',
      },
      {
        src: milestonePhoto('Image_20261211003207_196_41.jpg'),
        alt: 'Students working together on their robotic vehicle in the Vehicle Computing Lab',
      },
    ],
  },
  {
    id: 'm5-03',
    caption: 'Navigating the road network',
    photos: [
      {
        src: milestonePhoto('Image_20261211003547_211_41.jpg'),
        alt: 'Milestone 5 road-network navigation activity in the Vehicle Computing Lab, photograph 1',
      },
      {
        src: milestonePhoto('Image_20261211003201_194_41.jpg'),
        alt: 'Milestone 5 road-network navigation activity in the Vehicle Computing Lab, photograph 2',
      },
    ],
  },
  {
    id: 'm5-04',
    caption: 'Creative driving scenarios',
    photos: [
      {
        src: milestonePhoto('Image_20261211003138_188_41.jpg'),
        alt: 'Milestone 5 creative driving scenario in the Vehicle Computing Lab, photograph 1',
      },
      {
        src: milestonePhoto('Image_20261211003150_191_41.jpg'),
        alt: 'Milestone 5 creative driving scenario in the Vehicle Computing Lab, photograph 2',
      },
    ],
  },
  {
    id: 'm5-05',
    caption: 'Testing and refining',
    photos: [
      {
        src: milestonePhoto('Image_20261211003618_225_41.jpg'),
        alt: 'Milestone 5 robot testing and refinement in the Vehicle Computing Lab, photograph 1',
      },
      {
        src: milestonePhoto('Image_20261211003536_207_41.jpg'),
        alt: 'Milestone 5 robot testing and refinement in the Vehicle Computing Lab, photograph 2',
      },
    ],
  },
];

export const testingWindows: GalleryWindow[] = [
  {
    id: 'm5-06',
    caption: 'Holiday gift exchange',
    photos: [
      {
        src: milestonePhoto('Image_20261211003640_233_41.jpg'),
        alt: 'Students sharing a moment together with their project gifts in the Vehicle Computing Lab',
        position: 'center 35%',
      },
      {
        src: milestonePhoto('Image_20261211003644_235_41.jpg'),
        alt: 'Students showing their colorful gifts beside the lab road network and robotic vehicles',
      },
    ],
  },
  {
    id: 'm5-07',
    caption: 'Celebrating the end of the semester',
    photos: [
      {
        src: milestonePhoto('Image_20261211003646_236_41.jpg'),
        alt: 'Students celebrating together in the Vehicle Computing Lab',
        position: 'center 15%',
      },
      {
        src: milestonePhoto('Image_20261211003637_232_41.jpg'),
        alt: 'Students together in the Vehicle Computing Lab during the final milestone',
        position: 'center 30%',
      },
    ],
  },
];
