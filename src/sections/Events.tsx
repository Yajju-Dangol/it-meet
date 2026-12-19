import { useEffect, useState } from 'react'
import GlassFolder, { type ArtPreset } from '../components/ui/glass-folder-cards'
import { EVENTS, type EventItem } from '../lib/events'
import { navigateTo } from '../lib/navigation'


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
    <section id="events" className="border-b border-white/10 py-24 [content-visibility:auto] [contain-intrinsic-size:auto_1500px]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Pick your arena.
            </h2>
          </div>
        </div>

        <ul className="mt-14 grid justify-items-center gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((event: EventItem, index: number) => (
            <li key={event.name}>
              <GlassFolder
                label={event.name}
                meta={`${event.date} · ${event.category}`}
                tone={tone}
                art={FOLDER_ART[tone]}
                seed={3 + index * 7}
                action="none"
                width={folderWidth}
                onRegister={() => navigateTo(event.path)}
                onNavigate={(rect) => navigateTo(event.path, rect)}
                files={[{ name: event.name, meta: event.date }]}
              />
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}

export default Events
