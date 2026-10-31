import { ProjectContentType, ProjectData } from '../../types';

export const passwordRevealContent: ProjectData[] = [
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/password-reveal/password-reveal-initial.png',
      backgroundColor: 'var(--black-color)',
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/password-reveal/password-reveal-input.png',
      backgroundColor: 'var(--black-color)',
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/password-reveal/password-reveal-reveal.png',
      backgroundColor: 'var(--black-color)',
    },
  },
];
