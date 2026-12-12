import { useEffect, useState } from 'react'
import GlassFolder, { type ArtPreset } from '../components/ui/glass-folder-cards'

type EventItem = {
  name: string
  category: string
  date: string
}

const events: EventItem[] = [
  // Pre-Events
  { name: 'Empower Her', category: 'Pre-Event', date: '20 Jan 2027' },
  { name: 'Idea Pitching', category: 'Pre-Event', date: '21 Jan 2027' },
  { name: 'Gaming Events', category: 'Pre-Event', date: '21 Jan 2027' },
  { name: 'We Shield Cyber', category: 'Pre-Event', date: '22 Jan 2027' },
  // Main Day Events
  { name: 'Project Exhibition', category: 'Main Day', date: '25 Jan 2027' },
  { name: 'Panel Discussion', category: 'Main Day', date: '25 Jan 2027' },
  { name: 'Mock Placement', category: 'Main Day', date: '25 Jan 2027' },
  { name: 'Career Fair', category: 'Main Day', date: '25 Jan 2027' },
  { name: 'Blood Donation', category: 'Main Day', date: '25 Jan 2027' },
  { name: 'IT Quiz', category: 'Main Day', date: '25 Jan 2027' },
  // Post Event
  { name: 'Acoustic Night', category: 'Post Event', date: '25 Jan 2027' },
]

/** One shared tile recipe per theme, so every folder reads as part of the same set. */
const FOLDER_ART: Record<'dark' | 'light', ArtPreset> = { dark: 'tile', light: 'tileLight' }

/** The footer toggle owns the theme; the folders just follow the `bright` class. */
function useBrightTheme() {
  const [bright, setBright] = useState(() =>
    typeof document === 'undefined' ? false : document.documentElement.classList.contains('bright'),
  )
  useEffect(() => {
    const root = document.documentElement
    const sync = () => setBright(root.classList.contains('bright'))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])
  return bright
}

/** Folder width follows the breakpoint (1 / 2 / 3 columns) so a folder never overflows its track. */
function useFolderWidth() {
  const compute = () => {
    const vw = window.innerWidth
    if (vw < 640) return Math.min(340, vw - 48)
    if (vw < 1024) return Math.min(340, (vw - 48 - 24) / 2)
    return 340
  }
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 340 : compute()))
  useEffect(() => {
    const onResize = () => setWidth(compute())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return width
}

function Events() {
  const folderWidth = useFolderWidth()
  const bright = useBrightTheme()
  const tone = bright ? 'light' : 'dark'

  return (
    <section id="events" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">03 — Events</p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Pick your arena.
            </h2>
          </div>
          <a href="#register" className="text-sm font-semibold text-mint transition hover:text-white">
            See full schedule →
          </a>
        </div>

        <ul className="mt-14 grid justify-items-center gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <li key={event.name}>
              <GlassFolder
                label={event.name}
                meta={`${event.date} · ${event.category}`}
                tone={tone}
                art={FOLDER_ART[tone]}
                seed={3 + index * 7}
                action="none"
                width={folderWidth}
                appearDelay={(index % 3) * 120}
                files={[{ name: event.name, meta: event.date }]}
              />
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">
          Hover to lean · Click a folder to open
        </p>
      </div>
    </section>
  )
}

export default Events
