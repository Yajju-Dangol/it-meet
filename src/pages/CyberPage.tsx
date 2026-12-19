import { SheenPillButton } from '@/components/ui/sheen-pill-button'
import { navigateTo } from '@/lib/navigation'

/** The We Shield Cyber event page, reached from its folder on the Events grid. */
function CyberPage() {
  return (
    <main className="mx-auto min-h-svh w-full max-w-4xl px-6 pt-28 pb-20">
      <div className="mb-8">
        <SheenPillButton
          width={128}
          height={44}
          aria-label="Back to events"
          onClick={(e) => navigateTo('/', e.currentTarget.getBoundingClientRect())}
        >
          <span className="text-[12px] uppercase tracking-[0.08em]">← Back</span>
        </SheenPillButton>
      </div>

      <article className="relative overflow-hidden rounded-[32px] border border-double border-[rgba(51,51,51,0.08)] bg-[rgba(255,255,255,0.1)] px-8 py-10 backdrop-blur-[8px] [box-shadow:inset_2px_-2px_1px_-1px_rgba(255,255,255,0.8),inset_-2px_2px_1px_-1px_rgba(255,255,255,0.8),inset_0_0_2px_rgba(0,0,0,0.5),0_16px_40px_rgba(0,0,0,0.25)] sm:px-12 sm:py-14">
        <p className="text-[11px] font-bold tracking-[0.14em] text-white/85 uppercase">
          Pre-Event
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          We Shield Cyber
        </h1>
        <p className="mt-3 font-mono text-sm tracking-[0.04em] text-white/85">22 Jan 2027</p>

        <div className="mt-10 max-w-2xl space-y-4 text-base leading-relaxed text-white/90">
          <p>
            A hands-on session on online safety, digital privacy and how to spot common cyber
            threats. Learn the basics every student should know before they go online.
          </p>
          <p>
            Open to students from schools, +2 colleges and universities across Nepal. Bring a
            laptop if you have one.
          </p>
        </div>
      </article>
    </main>
  )
}

export default CyberPage
