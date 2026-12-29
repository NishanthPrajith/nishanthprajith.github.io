// All owner-editable copy. Text in [brackets] is a fact only the owner has: fill it in.
export const COPY = {
  email: 'nishanth.prajith@gmail.com',
  headline: 'Building software worth using',
  role: 'Senior Software Engineer at McKinsey & Company',
  chapters: [
    'Hello',
    'Now at McKinsey',
    'Things I built',
    'How I got here',
    'What I care about',
    'The camera',
    'Where I am',
  ],
  now: [
    "I'm Nishanth. I build software, and lately most of it has AI in it.",
    "Since February 2023 I've been a Senior Software Engineer at McKinsey & Company. I help clients deliver technology transformation projects across various industries, including building new estimation software for a construction client, developing an end-to-end software development lifecycle for a banking client, and integrating AI into the day-to-day marketing operations of clients.",
  ],
  // [place, label, [detail, when][]]
  stops: [
    ['India', 'Where I started', []],
    [
      'New York',
      'High school, then college',
      [
        ['SkillsUSA New York State web design, winner', '2017, 2018'],
        [
          'The City College of New York, B.S. Computer Science',
          'Aug 2019 to Dec 2022',
        ],
      ],
    ],
    [
      'McKinsey & Company',
      'Senior Software Engineer',
      [['Joined', 'Feb 2023, New York City']],
    ],
    ['London', 'Where I am now', []],
  ] as [string, string, [string, string][]][],
  gotHere: [
    'I was born in India. I moved to New York in 2013.',
    "I didn't have a name for it then, but coding was already the thread. In high school I built websites for competitions, and in 2017 and 2018 I won the SkillsUSA New York State web design contest.",
    'College is where I found a passion for learning, research and exploring new concepts.',
  ],
  care: [
    'Outside of work it comes down to',
    "They feed each other more than you'd think. A lap at Silverstone, a late goal, a well-set line of type: it is all the same kind of attention.",
  ],
  camera:
    "I got into photography when my dad bought a Canon, which sparked my curiosity to start taking pictures myself. After moving to London, I decided it was time to get a camera of my own. Now, I carry my Fujifilm X-M5 wherever I go, capturing little moments, interesting places, and whatever catches my eye. Here are some of the places I've explored through my lens so far.",
  closing: [
    "I'm in London, still building and still learning, with a camera in my bag.",
    'Thanks for stopping by. You can reach me at nishanth.prajith@gmail.com.',
    'Nishanth, London, 2026',
  ],
  projects: {
    'car-identification-app':
      'Point a camera at a car and it tells you what it is.',
    'california-wildfire-detection':
      'Where California burns, and what the data says about why.',
    // Unverified draft lines not used yet; current descriptions kept.
    'least-squares-curve-fitting':
      'Exploring long-term trends in NYC population and water consumption through curve fitting',
    'e-commerce-marketplace':
      'A marketplace where buyers, chefs and managers each see their own site.',
    'convex-hull-visualizer':
      'Watch convex hull algorithms work, one step at a time.',
    'weather-app':
      'A weather app that shows the weather for a given location using open-meteo data',
    'password-revealer': 'A password field you reveal with a flashlight.',
  } as Record<string, string>,
  facts: ['[role]', '[stack]', '[year]'],
  labels: {
    close: 'Close',
    nextProject: 'Next project',
    github: 'GitHub',
    website: 'View website',
    previousPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    photoInfo: 'Camera details',
  },
  site: {
    title: 'Nishanth Prajith | Software Engineer',
    description:
      'Nishanth Prajith is a software engineer at McKinsey & Company in London. Projects, a bit of background, and photographs.',
  },
};
