import { ProjectContentType, ProjectData } from '../../types';

export const weatherAppContent: ProjectData[] = [
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/weather-app/ui/temperature-screen.png',
      cssProperties: {
        backgroundSize: '95%',
        padding: '0.5rem',
        height: 'auto',
      },
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/weather-app/ui/precipitation-screen.png',
      cssProperties: {
        backgroundSize: '95%',
        padding: '0.5rem',
        height: 'auto',
      },
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/weather-app/ui/wind-screen.png',
      cssProperties: {
        backgroundSize: '95%',
        padding: '0.5rem',
        height: 'auto',
      },
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/weather-app/ui/aqi-screen.png',
      cssProperties: {
        backgroundSize: '95%',
        padding: '0.5rem',
        height: 'auto',
      },
    },
  },
];
