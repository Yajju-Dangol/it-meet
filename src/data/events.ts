export type EventItem = {
  slug: string
  name: string
  tag: string
  meta: string
  summary: string
  description: string[]
  format: { label: string; value: string }[]
  rounds: { title: string; text: string }[]
  prize: string
}

export const events: EventItem[] = [
  {
    slug: 'hackathon',
    name: 'Hackathon',
    tag: 'Competition',
    meta: '36 hours · Teams of 2–4',
    summary: 'Build a working product around this year’s theme and present it to the judges.',
    description: [
      'The Hackathon is the centrepiece of IT Meet. Teams get a theme at the opening ceremony and have thirty-six hours to design, build and ship a working product.',
      'Mentors walk the floor through the night. On the final morning each team gets a short demo slot and a few questions from the judges.',
    ],
    format: [
      { label: 'Team size', value: '2 to 4 people' },
      { label: 'Duration', value: '36 hours, on site' },
      { label: 'Venue', value: 'KU Block 09, Dhulikhel' },
      { label: 'Requirements', value: 'Laptop and your own tools' },
    ],
    rounds: [
      { title: 'Opening & theme reveal', text: 'Teams check in, pick a table and get the theme at the opening ceremony.' },
      { title: 'Build sprint', text: 'Thirty-six hours of building with mentor check-ins every six hours.' },
      { title: 'Demo day', text: 'Each team presents a live demo for five minutes, then answers judge questions.' },
    ],
    prize: 'Rs. 150,000 + partner credits',
  },
  {
    slug: 'capture-the-flag',
    name: 'Capture The Flag',
    tag: 'Competition',
    meta: 'Online qualifier · Teams of 2',
    summary: 'Security challenges across web, binary, crypto and forensics.',
    description: [
      'Capture The Flag tests practical security skills. Challenges span web exploitation, binary analysis, cryptography and digital forensics, with points for each flag you submit.',
      'The online qualifier decides who reaches the on-campus final. The live scoreboard runs all day and teams can see who is close behind them.',
    ],
    format: [
      { label: 'Team size', value: '2 people' },
      { label: 'Duration', value: '6 hours final' },
      { label: 'Venue', value: 'Online qualifier, then KU lab' },
      { label: 'Requirements', value: 'Laptop with a Linux virtual machine' },
    ],
    rounds: [
      { title: 'Online qualifier', text: 'Open to teams across Nepal. Top sixteen teams move to the final.' },
      { title: 'On-campus final', text: 'Six hours of live challenges with a public scoreboard.' },
      { title: 'Write-up round', text: 'Finalists explain how they solved one challenge of their choice.' },
    ],
    prize: 'Rs. 80,000 + internship interviews',
  },
  {
    slug: 'robotics-challenge',
    name: 'Robotics Challenge',
    tag: 'Competition',
    meta: 'On-ground · Teams of 4',
    summary: 'Design, build and drive a robot through a timed arena course.',
    description: [
      'Teams build a robot that can move through a marked arena, collect objects and reach the finish line in the shortest time.',
      'The course is revealed on the day, so the robot must handle more than one surface and a few tight turns. A practice arena is open the day before.',
    ],
    format: [
      { label: 'Team size', value: '4 people' },
      { label: 'Duration', value: '2 days' },
      { label: 'Venue', value: 'KU sports ground' },
      { label: 'Requirements', value: 'Your own robot and spare parts' },
    ],
    rounds: [
      { title: 'Inspection', text: 'Judges check size, weight and safety limits before the first run.' },
      { title: 'Time trials', text: 'Each team gets three runs and the best time counts.' },
      { title: 'Knockout final', text: 'The eight fastest teams race side by side.' },
    ],
    prize: 'Rs. 70,000 + component kit',
  },
  {
    slug: 'code-sprint',
    name: 'Code Sprint',
    tag: 'Competition',
    meta: '3 hours · Individual',
    summary: 'Solve algorithmic problems against the clock with live scoring.',
    description: [
      'Code Sprint is an individual contest with a set of algorithmic problems of rising difficulty. Your score depends on how many problems you solve and how fast you solve them.',
      'You can use any language the judge supports. Wrong answers cost penalty time, so it pays to test before you submit.',
    ],
    format: [
      { label: 'Team size', value: 'Individual' },
      { label: 'Duration', value: '3 hours' },
      { label: 'Venue', value: 'KU computer lab' },
      { label: 'Requirements', value: 'No internet, no printed notes' },
    ],
    rounds: [
      { title: 'Practice round', text: 'A short warm-up set the evening before the contest.' },
      { title: 'Main contest', text: 'Three hours, eight problems, live scoreboard.' },
    ],
    prize: 'Rs. 50,000 + mechanical keyboard',
  },
  {
    slug: 'ui-ux-challenge',
    name: 'UI/UX Challenge',
    tag: 'Competition',
    meta: '6 hours · Teams of 2',
    summary: 'Take a real brief from concept sketches to a clickable prototype.',
    description: [
      'Design a product for a real brief from a partner organisation. Teams move from research notes and sketches to a clickable prototype in one day.',
      'Judges look at how well the design solves the brief, the clarity of the flow and the quality of the hand-off, not only how it looks.',
    ],
    format: [
      { label: 'Team size', value: '2 people' },
      { label: 'Duration', value: '6 hours' },
      { label: 'Venue', value: 'KU design studio' },
      { label: 'Requirements', value: 'Laptop and your design tool of choice' },
    ],
    rounds: [
      { title: 'Brief and research', text: 'The brief is handed out and teams plan their flow.' },
      { title: 'Design and prototype', text: 'Screens, states and a clickable prototype.' },
      { title: 'Presentation', text: 'Seven minutes to walk the judges through the work.' },
    ],
    prize: 'Rs. 60,000 + design tool licences',
  },
  {
    slug: 'tech-talks',
    name: 'Tech Talks',
    tag: 'Open session',
    meta: 'All days · Free entry',
    summary: 'Short sessions from engineers, founders and researchers in the community.',
    description: [
      'Tech Talks brings speakers from industry, research and startups to campus. Each talk is short and the floor stays open for questions.',
      'No ticket is needed. Seats are first come, first served, and the sessions are also streamed on our social pages.',
    ],
    format: [
      { label: 'Audience', value: 'Open to everyone' },
      { label: 'Duration', value: '45 minutes each' },
      { label: 'Venue', value: 'KU main hall' },
      { label: 'Entry', value: 'Free, no registration' },
    ],
    rounds: [
      { title: 'Morning track', text: 'Engineering deep dives from partner teams.' },
      { title: 'Afternoon track', text: 'Founders and researchers on building products in Nepal.' },
      { title: 'Open floor', text: 'Questions and short hallway conversations after each talk.' },
    ],
    prize: 'Free entry',
  },
]

export function findEvent(slug: string) {
  return events.find((event) => event.slug === slug)
}
