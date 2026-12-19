export type EventItem = {
  name: string
  category: 'Pre-Event' | 'Main Day' | 'Post Event'
  date: string
  /** In-app path for the event page. */
  path: string
}

export const EVENTS: EventItem[] = [
  // Pre-Events
  { name: 'Empower Her', category: 'Pre-Event', date: '20 Jan 2027', path: '/empowerher' },
  { name: 'Idea Pitching', category: 'Pre-Event', date: '21 Jan 2027', path: '/ideapitching' },
  { name: 'Gaming Events', category: 'Pre-Event', date: '21 Jan 2027', path: '/gamingevents' },
  { name: 'We Shield Cyber', category: 'Pre-Event', date: '22 Jan 2027', path: '/weshieldcyber' },
  // Main Day Events
  { name: 'Project Exhibition', category: 'Main Day', date: '25 Jan 2027', path: '/projectexhibition' },
  { name: 'Panel Discussion', category: 'Main Day', date: '25 Jan 2027', path: '/paneldiscussion' },
  { name: 'Mock Placement', category: 'Main Day', date: '25 Jan 2027', path: '/mockplacement' },
  { name: 'Career Fair', category: 'Main Day', date: '25 Jan 2027', path: '/careerfair' },
  { name: 'Blood Donation', category: 'Main Day', date: '25 Jan 2027', path: '/blooddonation' },
  { name: 'IT Quiz', category: 'Main Day', date: '25 Jan 2027', path: '/itquiz' },
  // Post Event
  { name: 'Acoustic Night', category: 'Post Event', date: '25 Jan 2027', path: '/acousticnight' },
]

export const findEvent = (path: string) => EVENTS.find((event) => event.path === path)
