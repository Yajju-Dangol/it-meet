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
    slug: 'empower-her',
    name: 'Empower Her',
    tag: 'Summit',
    meta: '20–21 Jan · Open to all',
    summary: 'Talks, a panel and a workshop for women building careers in tech.',
    description: [
      'Empower Her opens the week. The two days mix short talks, a panel with women working in engineering, design and product, and a hands-on workshop.',
      'The sessions are open to students from any college. Bring a laptop for the workshop and questions for the panel.',
    ],
    format: [
      { label: 'Dates', value: '20–21 January 2027' },
      { label: 'Duration', value: '2 days' },
      { label: 'Venue', value: 'KU main hall' },
      { label: 'Entry', value: 'Free, register in advance' },
    ],
    rounds: [
      { title: 'Talks', text: 'Four short talks on career paths in tech.' },
      { title: 'Panel', text: 'A panel on hiring, mentorship and building a career in Nepal.' },
      { title: 'Workshop', text: 'A hands-on session on day two, laptops needed.' },
    ],
    prize: 'Free entry',
  },
  {
    slug: 'idea-pitching',
    name: 'Idea Pitching',
    tag: 'Competition',
    meta: '21 Jan · Teams of 2–3',
    summary: 'Pitch an early product idea and take the questions from the judges.',
    description: [
      'Teams get a short slot to pitch a product idea that solves a local problem. No prototype is needed. Judges look at the problem, the idea and how well the team can explain it.',
      'The pitch is eight minutes long, plus four minutes of questions. Slides are welcome, a working demo is not required.',
    ],
    format: [
      { label: 'Date', value: '21 January 2027' },
      { label: 'Team size', value: '2 to 3 people' },
      { label: 'Pitch length', value: '8 minutes + questions' },
      { label: 'Venue', value: 'KU seminar hall' },
    ],
    rounds: [
      { title: 'Submission', text: 'A one-page summary of the idea is due a week before the event.' },
      { title: 'Pitch round', text: 'Every shortlisted team pitches to the panel.' },
      { title: 'Final', text: 'The top five teams pitch again on the main stage.' },
    ],
    prize: 'Rs. 40,000 + incubation support',
  },
  {
    slug: 'gaming',
    name: 'Gaming Event',
    tag: 'Competition',
    meta: '22 Jan · Solo and squads of 5',
    summary: 'Console and PC matches across the day, with a knockout bracket.',
    description: [
      'A full day of matches on the tournament floor. Console titles run solo brackets, and the team title runs with squads of five.',
      'Stations are set up on site. Players can bring their own keyboard and mouse but headsets are provided.',
    ],
    format: [
      { label: 'Date', value: '22 January 2027' },
      { label: 'Team size', value: 'Solo or squads of 5' },
      { label: 'Venue', value: 'KU student centre' },
      { label: 'Requirements', value: 'College ID at check-in' },
    ],
    rounds: [
      { title: 'Qualifiers', text: 'Group matches through the morning.' },
      { title: 'Knockout', text: 'The top eight move to the single-elimination bracket.' },
      { title: 'Final', text: 'The final match is played on the main stage.' },
    ],
    prize: 'Rs. 50,000 + gear',
  },
  {
    slug: 'hackfest',
    name: 'HackFest',
    tag: 'Flagship',
    meta: '23–25 Jan · Teams of 2–4',
    summary: 'Build a working product in two nights and present it on Main Day.',
    description: [
      'HackFest is the long build of the week. Teams get the theme at check-in and keep building through two nights on campus.',
      'Mentors walk the floor every few hours. The last commit is at midnight before Main Day, and every team gets a demo slot on the main stage.',
    ],
    format: [
      { label: 'Dates', value: '23–25 January 2027' },
      { label: 'Team size', value: '2 to 4 people' },
      { label: 'Duration', value: '48 hours on site' },
      { label: 'Venue', value: 'KU Block 09, Dhulikhel' },
    ],
    rounds: [
      { title: 'Check-in & theme', text: 'Teams pick a table and get the theme.' },
      { title: 'Build', text: 'Two nights of building with mentor check-ins.' },
      { title: 'Demo', text: 'A five-minute demo for the judges on Main Day.' },
    ],
    prize: 'Rs. 150,000 + partner credits',
  },
  {
    slug: 'main-day',
    name: 'Main Day',
    tag: 'Open day',
    meta: '25 Jan · Free entry',
    summary: 'The stage programme, the HackFest demos and the prize ceremony.',
    description: [
      'Main Day brings the week together. HackFest teams demo their builds, partners take the stage and the prizes for every event are handed out.',
      'The day is open to everyone, with no registration needed for visitors. The registration desk opens at 8 AM.',
    ],
    format: [
      { label: 'Date', value: '25 January 2027' },
      { label: 'Gates open', value: '8 AM' },
      { label: 'Venue', value: 'KU main hall and grounds' },
      { label: 'Entry', value: 'Free, no registration' },
    ],
    rounds: [
      { title: 'HackFest demos', text: 'Every team presents its build to the judges.' },
      { title: 'Stage programme', text: 'Talks, partner sessions and the closing panel.' },
      { title: 'Prize ceremony', text: 'Winners of every event take the stage.' },
    ],
    prize: 'Free entry',
  },
]

export function findEvent(slug: string) {
  return events.find((event) => event.slug === slug)
}
