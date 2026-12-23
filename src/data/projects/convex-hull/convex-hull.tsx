import { ProjectContentType, ProjectData } from '../../types';

export const convexHullContent: ProjectData[] = [
  {
    type: ProjectContentType.text,
    content:
      'An interactive visualization of convex hull algorithms. Explore how different approaches build the smallest convex polygon containing a set of points, and see each algorithm in action through step-by-step visualizations.',
  },
  {
    type: ProjectContentType.video,
    videoData: {
      video: '/images/convex-hull/convex-hull.mov',
      boxShadow: '0px 0px 34px 40px #dddddd',
    },
  },
  {
    type: ProjectContentType.heading,
    content: 'How It Works',
  },
  {
    type: ProjectContentType.text,
    content:
      'The project visualizes three different approaches to finding a convex hull. Although they solve the same problem, each algorithm takes a different path to identify the points that belong to the hull.',
  },
  {
    type: ProjectContentType.subheading,
    subtitle: 'Graham Scan',
  },
  {
    type: ProjectContentType.text,
    multipleHtmlContent: [
      <span>
        <strong>Complexity:</strong> O(n log n)
      </span>,
      <span>
        Graham Scan starts by selecting a reference point and sorting the
        remaining points by their angle relative to it. The points are then
        processed using a stack, removing any points that do not contribute to
        the outer boundary.
      </span>,
    ],
  },
  {
    type: ProjectContentType.subheading,
    subtitle: 'Quick Hull',
  },
  {
    type: ProjectContentType.text,
    multipleHtmlContent: [
      <span>
        <strong>Complexity:</strong> O(n log n) average · O(n²) worst case
      </span>,
      <span>
        QuickHull takes a recursive, divide-and-conquer approach. It finds
        extreme points, separates the remaining points into regions, and
        recursively identifies the points that form the outer boundary.
      </span>,
    ],
  },
  {
    type: ProjectContentType.heading,
    content: 'What I Explored',
  },
  {
    type: ProjectContentType.text,
    content:
      'Building this visualization gave me a practical way to explore computational geometry, recursion, sorting, and geometric orientation while making the differences between the algorithms easier to understand visually.',
  },
];
