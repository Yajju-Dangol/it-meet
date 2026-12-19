import { useState } from 'react'
import { SheenPillButton } from '@/components/ui/sheen-pill-button'

const FAQS = [
  {
    q: 'Who can join IT Meet?',
    a: 'Students from schools, +2 colleges and universities across Nepal can join. Some events are open to everyone.',
  },
  {
    q: 'How do I register?',
    a: 'Registration opens with the event schedule. Follow our social pages or write to us to get the link first.',
  },
  {
    q: 'Where is the event held?',
    a: 'At Kathmandu University, Dhulikhel, Kavre. The campus is about an hour by road from Kathmandu.',
  },
  {
    q: 'Do I need a team?',
    a: 'Some competitions are solo and some need a team of two to four people. Each event card shows the format.',
  },
  {
    q: 'Is there a fee to take part?',
    a: 'Most events are free for students. Some competitions ask for a small fee per team, and the event card lists the amount.',
  },
  {
    q: 'When is the next IT Meet?',
    a: 'The next edition starts on 25 January 2027 at Kathmandu University. The full schedule is posted with the events.',
  },
  {
    q: 'Who do I contact for help?',
    a: 'Mail itmeet@ku.edu.np or talk to any KUCC member. We usually answer within a day.',
  },
] as const

function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-b border-white/10 py-24 [content-visibility:auto] [contain-intrinsic-size:auto_820px]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:items-start lg:gap-14">
        {/* Head */}
        <div className="max-w-md">
          <p className="text-[11px] font-bold tracking-[0.09em] text-white/85 uppercase">FAQ</p>
          <h2 className="mt-4 text-4xl leading-[1.02] font-bold tracking-tight text-balance text-white sm:text-5xl">
            Good to know.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-pretty text-white/85">
            The questions students ask most before IT Meet, filed where you can find them.
          </p>
        </div>

        {/* Clean glass list */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-[28px] border border-double border-[rgba(51,51,51,0.08)] bg-[rgba(255,255,255,0.08)] px-2 backdrop-blur-[5px] brightness-[1.05] [box-shadow:inset_2px_-2px_1px_-1px_rgba(255,255,255,0.9),inset_-2px_2px_1px_-1px_rgba(255,255,255,0.9),inset_6px_-6px_1px_-6px_rgba(255,255,255,0.55),inset_-6px_6px_1px_-6px_rgba(255,255,255,0.55),inset_0_0_2px_rgba(0,0,0,0.8),0_4px_8px_rgba(0,0,0,0.2)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-[28px] bg-[linear-gradient(45deg,rgba(255,255,255,0.55)_0%,transparent_15%,transparent_85%,rgba(255,255,255,0.55)_100%)] opacity-70 blur-[7px]"
            />
            {FAQS.map((item, i) => {
              const isOpen = open === i
              return (
                <div
                  key={item.q}
                  className={
                    'relative z-20 ' + (i < FAQS.length - 1 ? 'border-b border-white/20' : '')
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-5 py-5 text-left sm:px-7"
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="text-base font-medium text-white sm:text-lg">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="relative h-3 w-3 shrink-0 text-white/90"
                    >
                      <span className="absolute top-1/2 right-0 left-0 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
                      <span
                        className={
                          'absolute top-0 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-250 ease-out ' +
                          (isOpen ? 'scale-y-0' : 'scale-y-100')
                        }
                      />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className={
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out ' +
                      (isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')
                    }
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-sm leading-relaxed text-white/85 sm:px-7 sm:text-[15px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-2">
            <p className="text-sm text-white/80">Still stuck? A person answers, usually within a day.</p>
            <SheenPillButton
              width={118}
              height={42}
              aria-label="Mail us at itmeet@ku.edu.np"
              onClick={() => {
                window.location.href = 'mailto:itmeet@ku.edu.np'
              }}
            >
              <span className="text-[12px] uppercase tracking-[0.08em]">Mail us</span>
            </SheenPillButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Faq
