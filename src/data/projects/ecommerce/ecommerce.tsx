import { ProjectContentType, ProjectData } from '../../types';

export const ecommerceContent: ProjectData[] = [
  {
    type: ProjectContentType.heading,
    content: 'Introduction',
  },
  {
    type: ProjectContentType.text,
    content:
      'This is a group project developed as part of a university Software Engineering course. The project focused on designing an online restaurant platform that allows customers to browse menus, place orders, and arrange deliveries. As a team, we applied software engineering principles to plan and design the system, including its requirements, architecture, user interactions, and overall functionality.',
  },
  {
    type: ProjectContentType.heading,
    content: 'Images',
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/ecommerce/ecommerce-landing.png',
      backgroundColor: 'transparent',
      height: '60vh',
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/ecommerce/ecommerce-cart.png',
      backgroundColor: 'transparent',
      height: '60vh',
      cssProperties: {
        marginTop: '5rem',
      },
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/ecommerce/ecommerce-user-profile.png',
      backgroundColor: 'transparent',
      height: '60vh',
      cssProperties: {
        marginTop: '5rem',
      },
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/ecommerce/ecommerce-chef-profile.png',
      backgroundColor: 'transparent',
      height: '60vh',
      cssProperties: {
        marginTop: '5rem',
      },
    },
  },
  {
    type: ProjectContentType.image,
    imageData: {
      image: '/images/ecommerce/ecommerce-manager-profile.png',
      backgroundColor: 'transparent',
      height: '60vh',
      cssProperties: {
        marginTop: '5rem',
      },
    },
  },
];
