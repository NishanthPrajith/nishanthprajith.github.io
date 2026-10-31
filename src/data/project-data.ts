import { CarouselCardItem } from './types';
import { californiaWildfireContent } from './projects/california-wildfire/california-wildfire';
import { carDetectionContent } from './projects/car-detection/car-detection';
import { curveFittingContent } from './projects/curve-fitting/curve-fitting';
import { weatherAppContent } from './projects/weather-app/weather-app';
import { convexHullContent } from './projects/convex-hull/convex-hull';
import { ecommerceContent } from './projects/ecommerce/ecommerce';
import { passwordRevealContent } from './projects/password-reveal/password-reveal';

export const PROJECT_CARDS: CarouselCardItem[] = [
  {
    id: 'car-identification-app',
    href: 'https://github.com/NishanthPrajith/car-identification-app',
    image: '/images/car-detection-app/car-detection.jpg',
    title: 'Car Identification from Photos',
    description:
      'AI-powered car identification from images, with model specifications, search, and favorites',
    content: carDetectionContent,
    imageStyle: {
      backgroundColor: '#D7191E',
      objectFit: 'contain',
    },
  },
  {
    id: 'california-wildfire-detection',
    href: 'https://github.com/NishanthPrajith/california-wildfire-detection',
    image: '/images/wildfire-detection/wildfire.jpg',
    title: 'Predicting Wildfire Risk Across California',
    description:
      'Machine learning models for mapping wildfire risk from historical environmental data',
    content: californiaWildfireContent,
  },
  {
    id: 'least-squares-curve-fitting',
    href: 'https://github.com/NishanthPrajith/curve-fitting-using-least-squares-approximation',
    image: '/images/curve-fitting/curve-fitting.jpg',
    title: 'Least Squares Curve Fitting on NYC Open Data',
    description:
      'Exploring long-term trends in NYC population and water consumption through curve fitting',
    content: curveFittingContent,
  },
  {
    id: 'e-commerce-marketplace',
    href: 'https://github.com/NishanthPrajith/ecommerce-project',
    image: '/images/ecommerce/ecommerce.jpg',
    title: 'Role-Based E-commerce Marketplace',
    content: ecommerceContent,
    description:
      'A React and Firebase marketplace with tailored experiences for buyers, chefs, and managers',
  },
  {
    id: 'convex-hull-visualizer',
    href: 'https://github.com/NishanthPrajith/convex-hull-visualization',
    image: '/images/convex-hull/convex-hull.jpg',
    title: 'Convex Hull Algorithm Visualizer',
    description:
      'An interactive visualization of classic computational geometry algorithms',
    content: convexHullContent,
    additionalLinks: [
      {
        text: 'View Website',
        link: 'https://nishanthprajith.github.io/convex-hull-visualization/',
      },
    ],
  },
  {
    id: 'weather-app',
    href: 'https://github.com/NishanthPrajith/weather-app',
    image: '/images/weather-app/weather-app.jpg',
    title: 'Weather App',
    description:
      'A visually appealing weather app that shows the weather for a given location using open-meteo data',
    content: weatherAppContent,
    additionalLinks: [
      {
        text: 'View Website',
        link: 'https://weather-app-cool-ui.vercel.app/',
      },
    ],
  },
  {
    id: 'password-revealer',
    href: 'https://github.com/NishanthPrajith/password-revealer',
    image: '/images/password-reveal/password-reveal.jpg',
    title: 'Flashlight Password Reveal Interaction',
    content: passwordRevealContent,
    description:
      'A Flutter recreation of an interactive password reveal effect',
  },
];
