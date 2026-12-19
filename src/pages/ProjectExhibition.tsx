import { useEffect } from 'react'
import { SheenPillButton } from '@/components/ui/sheen-pill-button'
import { navigateTo } from '@/lib/navigation'

/** Project Exhibition event page. */
function ProjectExhibition() {
  useEffect(() => {
    document.title = 'Project Exhibition — IT Meet 2026'
    return () => {
      document.title = 'IT Meet 2026'
    }
  }, [])

  return (
    <main className="relative flex min-h-svh w-full flex-col">
      {/* Aligned with the landing page content column (max-w-6xl, px-6). */}
      <div className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl justify-start px-6 pt-7">
          <SheenPillButton
            width={128}
            height={44}
            aria-label="Back to events"
            onClick={(e) => navigateTo('/', e.currentTarget.getBoundingClientRect())}
          >
            <span className="text-[12px] uppercase tracking-[0.08em]">← Back</span>
          </SheenPillButton>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-6">
        <h1 className="text-center text-[clamp(3rem,15vw,13rem)] leading-[0.9] font-black tracking-[-0.04em] text-white">
          Coming soon...
        </h1>
      </div>
    </main>
  )
}

export default ProjectExhibition
