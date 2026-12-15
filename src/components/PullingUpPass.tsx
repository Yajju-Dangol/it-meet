import { useState } from 'react'
import { copyToClipboard } from '../lib/clipboard'

const PASS_TEXT =
  "🐧 I'm Pulling Up to IT MEET '26! See you at Kathmandu University, Dhulikhel. Can't wait to connect, compute and create."

/** Shareable "I'm Pulling Up" conference pass with the official mascot. */
function PullingUpPass() {
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const ok = await copyToClipboard(PASS_TEXT)
    setCopied(ok)
    if (ok) window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="relative mx-auto mt-12 max-w-md overflow-hidden rounded-3xl border border-[#232A28] bg-[#141918] p-5 text-left">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 75% at 16% 48%, rgba(158,224,181,0.18), rgba(31,59,51,0.4) 45%, transparent 74%)',
        }}
      />
      <div className="relative flex items-center gap-4">
        <div className="relative flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#232A28] bg-[#0B0E0D]">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(65% 65% at 50% 58%, rgba(31,59,51,0.95) 0%, rgba(158,224,181,0.16) 55%, transparent 78%)',
            }}
          />
          <img
            src="/animation-mascot.svg"
            alt="IT Meet ’26 penguin mascot"
            draggable={false}
            className="relative h-24 w-auto max-w-none select-none"
          />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#9EE0B5] uppercase">
            IT MEET &rsquo;26 · Conference Pass
          </p>
          <p className="mt-1 text-2xl leading-tight font-black text-white">
            I&rsquo;m Pulling Up
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/50">
            Kathmandu University · Dhulikhel
            <br />
            25 Jan 2027
          </p>
        </div>
      </div>
      <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-[#232A28] pt-4">
        <span className="font-mono text-[9px] tracking-[0.18em] text-white/35 uppercase">
          Shareable pass
        </span>
        <button
          type="button"
          onClick={share}
          className="rounded-full bg-[#9EE0B5] px-4 py-2 font-mono text-[10px] font-black tracking-[0.16em] text-[#0B0E0D] uppercase transition hover:bg-[#b9edcb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EE0B5]"
        >
          {copied ? 'Copied!' : 'Share pass'}
        </button>
      </div>
    </div>
  )
}

export default PullingUpPass
