import { useEffect, useRef, type CSSProperties } from 'react'

export type FaqDrawerOptions = {
  /** Small caps line above the title. */
  label?: string
  title?: string
  lead?: string
  /** The text on the drawer's label holder. */
  drawer?: string
  /** How many cards, 3 to 7. */
  count?: number
  /** Which card starts open: "1" to "7", or "none". */
  open?: 'none' | '1' | '2' | '3' | '4' | '5' | '6' | '7'
  /** Opening one card closes the others. */
  single?: boolean
  askNote?: string
  askLabel?: string
  /** http(s), mailto, tel or a path. Anything else falls back to the default. */
  askHref?: string
  /** "auto" follows the page: prefers-color-scheme, a .dark ancestor, or a [data-finish] ancestor. */
  finish?: 'auto' | 'aluminium' | 'graphite'
}

/** Dark when a .dark / [data-theme=dark] ancestor says so, light when .light says so, else the system's setting. */
const isDark = (host: Element, mq: MediaQueryList | null): boolean => {
  if (host.closest('.dark, [data-theme="dark"]')) return true
  if (host.closest('.light, [data-theme="light"]')) return false
  return !!mq?.matches
}

/** The questions, written for IT Meet. */
const CARDS = Object.freeze([
  Object.freeze({
    id: 'who',
    tab: 'Eligibility',
    q: 'Who can join IT Meet?',
    a: 'Students from schools, +2 colleges and universities across Nepal can join. Some events are open to everyone.',
  }),
  Object.freeze({
    id: 'register',
    tab: 'Sign up',
    q: 'How do I register?',
    a: 'Registration opens with the event schedule. Follow our social pages or write to us to get the link first.',
  }),
  Object.freeze({
    id: 'venue',
    tab: 'Venue',
    q: 'Where is the event held?',
    a: 'At Kathmandu University, Dhulikhel, Kavre. The campus is about an hour by road from Kathmandu.',
  }),
  Object.freeze({
    id: 'team',
    tab: 'Teams',
    q: 'Do I need a team?',
    a: 'Some competitions are solo and some need a team of two to four people. Each event card shows the format.',
  }),
  Object.freeze({
    id: 'fee',
    tab: 'Fees',
    q: 'Is there a fee to take part?',
    a: 'Most events are free for students. Some competitions ask for a small fee per team, and the event card lists the amount.',
  }),
  Object.freeze({
    id: 'when',
    tab: 'Dates',
    q: 'When is the next IT Meet?',
    a: 'The next edition starts on 25 January 2027 at Kathmandu University. The full schedule is posted with the events.',
  }),
  Object.freeze({
    id: 'help',
    tab: 'Contact',
    q: 'Who do I contact for help?',
    a: 'Mail itmeet@ku.edu.np or talk to any KUCC member. We usually answer within a day.',
  }),
])

const FINISHES: readonly string[] = Object.freeze(['auto', 'aluminium', 'graphite'])
const OPEN_AT = Object.freeze(['none', '1', '2', '3', '4', '5', '6', '7'])

const DEFAULTS: Required<FaqDrawerOptions> = Object.freeze({
  label: 'FAQ',
  title: 'Good to know.',
  lead: 'The questions students ask most before IT Meet, filed where you can find them. Pull a card to read it.',
  drawer: 'IT Meet · FAQ',
  count: 7,
  open: '1',
  single: true,
  askNote: 'Still stuck? A person answers, usually within a day.',
  askLabel: 'Mail us',
  askHref: 'mailto:itmeet@ku.edu.np',
  finish: 'auto',
})

type Resolved = Required<FaqDrawerOptions>

/** Tabs sit at three stations along the top edge, as a filing clerk staggers them. */
const TAB_STATIONS = Object.freeze([0.04, 0.37, 0.7])
const tabStation = (i: number) => TAB_STATIONS[i % TAB_STATIONS.length]

/** How far into the drawer a card stands: 0 at the front, 1 at the back. */
const depthOf = (i: number, n: number) => (n <= 1 ? 0 : (n - 1 - i) / (n - 1))

/** The index printed on a card: Q.01, Q.02… */
const cardNumber = (i: number) => `Q.${String(i + 1).padStart(2, '0')}`

/** A link the Ask key may carry: a page, a path, mail or a phone - never a script. */
const safeHref = (h: unknown, fallback = DEFAULTS.askHref) => {
  const s = String(h ?? '').trim()
  return /^(https?:\/\/|mailto:|tel:|\/|#|\.\/|\.\.\/)/i.test(s) ? s : fallback
}

function normalise(opts: FaqDrawerOptions = {}, prev: Resolved = DEFAULTS): Resolved {
  const o: Record<string, unknown> = { ...prev, ...opts }
  for (const k of ['label', 'title', 'lead', 'drawer', 'askNote', 'askLabel']) o[k] = String(o[k] ?? '')
  o.askHref = safeHref(o.askHref)
  o.count = Math.min(CARDS.length, Math.max(3, Math.round(Number(o.count)) || DEFAULTS.count))
  o.open = OPEN_AT.includes(String(o.open)) ? String(o.open) : DEFAULTS.open
  if (o.open !== 'none' && Number(o.open) > (o.count as number)) o.open = 'none'
  o.single = o.single !== false && o.single !== 'false'
  if (!FINISHES.includes(String(o.finish))) o.finish = 'auto'
  return o as Resolved
}

function resolveFinish(own: string, around: string | undefined, prefersDark: boolean, tone: string | undefined) {
  if (own === 'aluminium' || own === 'graphite') return own
  if (around === 'aluminium' || around === 'graphite') return around
  if (tone === 'light' || tone === 'dark') return tone === 'dark' ? 'graphite' : 'aluminium'
  return prefersDark ? 'graphite' : 'aluminium'
}

const esc = (s: unknown) =>
  String(s).replace(/[&<>"']/g, (c) => (({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }) as Record<string, string>)[c] as string)

let seq = 0

function mount(host: HTMLElement, opts: FaqDrawerOptions = {}) {
  let o = normalise(opts)
  const uid = `fq${(seq += 1)}`
  const root = document.createElement('section')
  root.className = 'fq'
  root.dataset.block = 'faq-drawer'
  root.setAttribute('aria-labelledby', `${uid}-title`)
  host.append(root)

  const render = () => {
    const n = o.count
    const cards = CARDS.slice(0, n)
      .map(
        (c, i) => `<details class="fq-card"${o.single ? ` name="${uid}"` : ''}${o.open === String(i + 1) ? ' open' : ''} style="--k: ${i}; --depth: ${depthOf(i, n).toFixed(3)}; --tab-at: ${tabStation(i)}">
      <summary class="fq-edge">
        <span class="fq-tab" aria-hidden="true">${esc(c.tab)}</span>
        <span class="fq-no" aria-hidden="true">${cardNumber(i)}</span>
        <span class="fq-q">${esc(c.q)}</span>
        <span class="fq-mark" aria-hidden="true"></span>
      </summary>
      <div class="fq-face"><p class="fq-a">${esc(c.a)}</p><p class="fq-filed" aria-hidden="true">Filed under ${esc(c.tab)} · ${cardNumber(i)}</p></div>
    </details>`,
      )
      .join('')
    root.innerHTML = `<div class="fq-wrap">
  <header class="fq-head">
    <p class="fq-label"></p>
    <h2 class="fq-title" id="${uid}-title"></h2>
    <p class="fq-lead"></p>
  </header>
  <div class="fq-cabinet">
    <div class="fq-drawer">
      <div class="fq-tray">${cards}</div>
      <div class="fq-front" aria-hidden="true">
        <span class="fq-holder"><span class="fq-holder-card"></span></span>
        <span class="fq-pull"></span>
      </div>
    </div>
    <div class="fq-ask">
      <p class="fq-note"></p>
      <a class="fq-key" href="${esc(o.askHref)}"></a>
    </div>
  </div>
</div>`
    root.querySelector('.fq-label')!.textContent = o.label
    root.querySelector('.fq-title')!.textContent = o.title
    root.querySelector('.fq-lead')!.textContent = o.lead
    root.querySelector('.fq-holder-card')!.textContent = o.drawer
    root.querySelector('.fq-note')!.textContent = o.askNote
    root.querySelector('.fq-key')!.textContent = o.askLabel
  }

  const dark = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null
  const applyFinish = () => {
    const f = resolveFinish(
      o.finish,
      host.closest<HTMLElement>('[data-finish]')?.dataset.finish,
      isDark(host, dark),
      host.closest<HTMLElement>('[data-tone="light"], [data-tone="dark"]')?.dataset.tone,
    )
    if (root.dataset.finish !== f) root.dataset.finish = f
  }
  const finishObs = new MutationObserver(applyFinish)
  finishObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-finish', 'class', 'data-theme'], subtree: true })
  dark?.addEventListener('change', applyFinish)

  render()
  applyFinish()

  return {
    root,
    /** Open card i (0-based), as a click would. */
    open(i: number) {
      const d = root.querySelectorAll<HTMLDetailsElement>('.fq-card')[i]
      if (d) d.open = true
    },
    update(next = {}) {
      o = normalise(next as FaqDrawerOptions, o)
      render()
      applyFinish()
    },
    destroy() {
      finishObs.disconnect()
      dark?.removeEventListener('change', applyFinish)
      root.remove()
    },
  }
}

export type FaqDrawerProps = FaqDrawerOptions & { className?: string; style?: CSSProperties }

/** An FAQ as a card-index drawer: each question typed along a card edge on a staggered tab, pull one to read it. */
export function FaqDrawer({ className, style, ...options }: FaqDrawerProps) {
  const host = useRef<HTMLDivElement>(null)
  const key = JSON.stringify(options)

  useEffect(() => {
    if (!host.current) return
    const block = mount(host.current, JSON.parse(key) as FaqDrawerOptions)
    return () => block.destroy()
  }, [key])

  return (
    <>
      <style>{CSS}</style>
      <div ref={host} className={className} style={{ width: '100%', ...style }} />
    </>
  )
}

export default FaqDrawer

// The stylesheet, as the source ships it (scoped under .fq). The original block
// embeds Instrument Sans and Geist Mono as data URIs; here we fall back to the
// system stacks instead so the bundle stays small.
const CSS = `/* FAQ Index - TACTILE UI block. Everything under .fq. */
.fq {
  color-scheme: light;
  --tui-desk: transparent;
  --tui-face: #e6e6e2;
  --tui-face-hi: #f2f2ef;
  --tui-face-lo: #cbccc8;
  --tui-well: #d3d4d0;
  --tui-skirt: #a4a5a1;
  --tui-ink: #ffffff;
  --tui-ink-2: rgb(255 255 255 / 0.82);
  --tui-rule: rgb(27 28 30 / 0.16);
  --tui-cap: #1e1f21;
  --tui-cap-hi: #2d2e31;
  --tui-cap-skirt: #070708;
  --tui-cap-ink: #efede8;
  --tui-cap-hl: rgb(255 255 255 / 0.14);
  --tui-hl: rgb(255 255 255 / 0.9);
  --tui-sh: 24 25 28;
  --tui-sh-a: 0.24;
  --tui-grain: 0.5;
  --tui-focus: #ffffff;
  --tui-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --tui-well-fill: linear-gradient(to bottom, color-mix(in oklab, var(--tui-well) 86%, rgb(var(--tui-sh))), var(--tui-well) 55%);
  --tui-raised:
    inset 0 1px 0 var(--tui-hl),
    0 0 0 1px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 0.35)),
    0 1px 1.5px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.2)),
    0 5px 12px -5px rgb(var(--tui-sh) / var(--tui-sh-a));
  --tui-inset:
    inset 0 3px 3px -2px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 2.6)),
    inset 0 9px 12px -9px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.8)),
    inset 0 0 0 1px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 0.45)),
    inset 0 -1px 0 color-mix(in oklab, var(--tui-hl) 60%, transparent),
    0 1px 0 var(--tui-hl),
    0 -1px 0 rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 0.35));
  --tui-pressed:
    inset 0 5px 5px -4px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 3)),
    inset 4px 0 4px -4px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.4)),
    inset -4px 0 4px -4px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.4)),
    0 -1px 0 rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.3)),
    0 1px 0 var(--tui-hl);
  --tui-noise: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.28 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");

  /* Index-card stock and typewriter ribbon: the same in both finishes. */
  --fq-paper: #f3f0e7;
  --fq-type: #26251f;
  --fq-type-2: #5d5b53;
  --fq-rule: rgb(38 37 31 / 0.13);
  --fq-rule-2: rgb(38 37 31 / 0.34);
  --fq-fibre: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='3' seed='9' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .42 0 0 0 0 .35 0 0 0 .1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E");
  --fq-drop: rgb(24 25 28 / 0.3);
  --fq-sans: 'Instrument Sans', ui-sans-serif, system-ui, sans-serif;
  --fq-type-face: 'Geist Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace;

  position: relative;
  container: fq / inline-size;
  interpolate-size: allow-keywords;
  /* The page's own blue shows through: no desk colour of its own. */
  background: transparent;
  color: var(--tui-ink);
  font: 400 15px/1.55 var(--fq-sans);
  -webkit-font-smoothing: antialiased;
}
.fq[data-finish='graphite'] {
  color-scheme: dark;
  --tui-face: #1b1c1e;
  --tui-face-hi: #28292c;
  --tui-face-lo: #141516;
  --tui-well: #121315;
  --tui-skirt: #09090a;
  --tui-ink: #e8e6e1;
  --tui-ink-2: #a6a7a9;
  --tui-rule: rgb(232 230 225 / 0.11);
  --tui-cap: #e9e7e2;
  --tui-cap-hi: #f6f4ef;
  --tui-cap-skirt: #a8a7a3;
  --tui-cap-ink: #17181a;
  --tui-cap-hl: rgb(255 255 255 / 0.8);
  --tui-hl: rgb(255 255 255 / 0.11);
  --tui-well-fill: linear-gradient(to bottom, #070808, var(--tui-well) 45%, #17181a);
  --tui-sh: 0 0 0;
  --tui-sh-a: 0.55;
  --tui-grain: 0.35;
  --tui-focus: #e8e6e1;
  --fq-drop: rgb(0 0 0 / 0.55);
}
.fq *, .fq *::before, .fq *::after { box-sizing: border-box; }
.fq-head > *, .fq-card p, .fq-ask p { margin: 0; }

/* ------------------------------------------------------------------ layout */
.fq-wrap {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.35fr);
  gap: 24px;
  align-items: start;
  width: 100%;
  margin-inline: auto;
  padding-block: 0;
}
/* The head stays in view while cards are pulled on a wide container. */
.fq-head { position: static; padding-top: 0; }
.fq-head .fq-label {
  margin-bottom: 16px;
  font: 700 10.5px/1.2 var(--fq-sans);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--tui-ink-2);
}
.fq-title {
  font: 700 clamp(32px, 4cqi, 52px)/1.02 var(--fq-sans);
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.fq-head .fq-lead { margin-top: 20px; max-width: 36ch; font-size: clamp(15px, 1.3cqi, 17px); color: var(--tui-ink-2); text-wrap: pretty; }

/* ------------------------------------------------------------------ the drawer */
/* The drawer's box: its metal sides frame the tray the cards stand in. */
.fq-drawer {
  position: relative;
  isolation: isolate;
  padding: 12px 12px 0;
  border-radius: 14px;
  background: var(--tui-face);
  box-shadow: var(--tui-raised);
}
.fq-drawer::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--tui-noise), linear-gradient(170deg, rgb(255 255 255 / 0.06), transparent 40%);
  opacity: var(--tui-grain);
  pointer-events: none;
}
/* The tray: a slim recess, dark under its back wall. */
.fq-tray {
  display: grid;
  padding: 40px 12px 16px;
  border-radius: 9px 9px 4px 4px;
  background: var(--tui-well-fill) var(--tui-well);
  box-shadow: var(--tui-inset);
}

/* ------------------------------------------------------------------ a card */
.fq-card {
  --shade: calc(var(--depth, 0) * 0.11);
  position: relative;
  margin-inline: calc(var(--depth, 0) * 5px);
  border-radius: 4px 4px 1px 1px;
  background:
    linear-gradient(rgb(40 36 26 / var(--shade)), rgb(40 36 26 / var(--shade))),
    var(--fq-fibre),
    var(--fq-paper);
  color: var(--fq-type);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.95),
    inset 0 2px 0 rgb(0 0 0 / 0.05),
    0 -1px 0 rgb(0 0 0 / 0.1),
    0 -7px 10px -5px var(--fq-drop);
  transition: transform 220ms var(--tui-ease), box-shadow 220ms var(--tui-ease);
}
.fq-card:first-child { box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.95), 0 -1px 0 rgb(0 0 0 / 0.08); }
/* A finger along the edges: the card under it rises a little, as cards do. */
.fq-card:not([open]):hover { transform: translateY(-3px); }
/* Pulled: out of the drawer, above the rest, its shadow deeper. */
.fq-card[open] {
  z-index: 2;
  margin-top: 9px;
  transform: translateY(-12px);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.95),
    0 -5px 9px -5px var(--fq-drop),
    0 22px 30px -16px var(--fq-drop),
    0 2px 3px rgb(0 0 0 / 0.12);
}

/* The top edge: the tab, the index, the question typed along it. */
.fq-edge {
  display: grid;
  grid-template-columns: 5.2ch minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: 12px;
  padding: 16px 18px 22px;
  list-style: none;
  cursor: pointer;
  font: 400 15px/22px var(--fq-type-face);
  border-radius: inherit;
  -webkit-tap-highlight-color: transparent;
}
.fq-edge::-webkit-details-marker { display: none; }
.fq-edge::marker { content: ''; }
.fq-edge:focus-visible { outline: 2px solid var(--fq-type); outline-offset: -5px; }
.fq-no { font-size: 11.5px; letter-spacing: 0.04em; color: var(--fq-type-2); }
.fq-q { text-wrap: pretty; }
.fq-mark { width: 12px; height: 12px; align-self: center; position: relative; }
.fq-mark::before, .fq-mark::after { content: ''; position: absolute; left: 1px; right: 1px; top: 5.25px; height: 1.5px; background: var(--fq-type-2); }
.fq-mark::after { transform: rotate(90deg); transition: transform 220ms var(--tui-ease); }
.fq-card[open] .fq-mark::after { transform: rotate(0deg); }

/* The tab stands up from the card's top edge at its station. */
.fq-tab {
  position: absolute;
  bottom: 100%;
  left: calc(var(--tab-at, 0) * 100%);
  height: 19px;
  padding: 3px 11px 0;
  border-radius: 5px 5px 0 0;
  background:
    linear-gradient(rgb(40 36 26 / var(--shade)), rgb(40 36 26 / var(--shade))),
    var(--fq-fibre),
    var(--fq-paper);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.95), 0 -4px 7px -4px var(--fq-drop);
  font: 400 10.5px/16px var(--fq-type-face);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--fq-type-2);
  white-space: nowrap;
  pointer-events: none;
}

/* The face: the answer typed on ruled stock, under a double heading rule. */
.fq-card::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 320ms var(--tui-ease), content-visibility 320ms allow-discrete;
}
.fq-card[open]::details-content { block-size: auto; }
.fq-face {
  margin: -8px 18px 0;
  padding: 16px 0 22px calc(5.2ch + 12px);
  border-top: 3px double var(--fq-rule-2);
  font: 400 14px/26px var(--fq-type-face);
  background: repeating-linear-gradient(to bottom, transparent 0 25px, var(--fq-rule) 25px 26px) 0 20px / 100% calc(100% - 42px) no-repeat;
}
.fq-a { max-width: 60ch; }
.fq-filed { margin-top: 26px; font-size: 11px; letter-spacing: 0.06em; color: var(--fq-type-2); text-align: right; }

/* ------------------------------------------------------------------ the drawer front */
.fq-front {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 10px;
  margin: 0 -12px;
  padding: 16px 0 18px;
  border-radius: 0 0 14px 14px;
  background: linear-gradient(to bottom, color-mix(in oklab, var(--tui-face-hi) 70%, var(--tui-face)), var(--tui-face));
  box-shadow: inset 0 1px 0 var(--tui-hl), inset 0 2px 0 rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 0.6)), 0 -1px 0 rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 0.9));
}
/* A label holder: a pressed frame with a card slid into it. */
.fq-holder {
  display: block;
  padding: 3px;
  border-radius: 3px;
  background: linear-gradient(var(--tui-face-lo), var(--tui-face-hi));
  box-shadow: 0 0 0 1px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.2)), 0 1px 0 var(--tui-hl), inset 0 1px 1px rgb(0 0 0 / 0.25);
}
.fq-holder-card {
  display: block;
  min-width: 132px;
  padding: 3px 12px 2px;
  border-radius: 1px;
  background: var(--fq-fibre), var(--fq-paper);
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.25);
  font: 400 11px/16px var(--fq-type-face);
  letter-spacing: 0.08em;
  text-align: center;
  text-transform: uppercase;
  color: var(--fq-type);
}
/* A cup pull: a half-round recess the fingers go into. */
.fq-pull {
  display: block;
  width: 108px;
  height: 22px;
  border-radius: 3px 3px 54px 54px / 3px 3px 22px 22px;
  background: var(--tui-well-fill) var(--tui-well);
  box-shadow: var(--tui-inset);
}

/* ------------------------------------------------------------------ ask */
.fq-ask {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  margin-top: 28px;
  padding-inline: 4px;
}
.fq-note { font-size: 14.5px; color: var(--tui-ink-2); max-width: 44ch; }
/* The one contrast key on the section. */
.fq-key {
  display: inline-flex;
  align-items: center;
  height: 44px;
  padding: 0 22px;
  border-radius: 9px;
  font: 700 14px/1 var(--fq-sans);
  color: var(--tui-cap-ink);
  text-decoration: none;
  background:
    radial-gradient(120% 90% at 50% 0%, rgb(255 255 255 / 0.1), transparent 60%),
    linear-gradient(var(--tui-cap-hi), var(--tui-cap));
  box-shadow:
    inset 0 1px 0 var(--tui-cap-hl),
    0 3px 0 var(--tui-cap-skirt),
    0 4px 2px rgb(var(--tui-sh) / calc(var(--tui-sh-a) * 1.4)),
    0 9px 14px -6px rgb(var(--tui-sh) / var(--tui-sh-a));
  transition: transform 70ms var(--tui-ease), box-shadow 70ms var(--tui-ease);
}
.fq-key:active { transform: translateY(3px); box-shadow: var(--tui-pressed); }
.fq-key:focus-visible { outline: 2px solid var(--tui-focus); outline-offset: 3px; }

/* ------------------------------------------------------------------ re-composed by the width it is given */
@container fq (max-width: 959px) {
  .fq-wrap { grid-template-columns: minmax(0, 1fr); }
  .fq-head { position: static; padding-top: 0; max-width: 640px; }
}
@container fq (max-width: 559px) {
  .fq-drawer { padding: 8px 8px 0; }
  .fq-tray { padding: 34px 6px 12px; }
  .fq-card { margin-inline: calc(var(--depth, 0) * 3px); }
  .fq-edge { grid-template-columns: minmax(0, 1fr) auto; padding: 14px 14px 20px; font-size: 14px; line-height: 21px; }
  .fq-no { display: none; }
  .fq-tab { font-size: 9.5px; padding-inline: 8px; }
  .fq-face { margin-inline: 14px; padding-left: 0; font-size: 13.5px; }
  .fq-front { margin-inline: -8px; }
  .fq-ask { flex-direction: column; align-items: stretch; }
  .fq-key { justify-content: center; }
}

@media (prefers-reduced-motion: reduce) {
  .fq-card, .fq-mark::after, .fq-key, .fq-card::details-content { transition: none; }
  .fq-card:not([open]):hover { transform: none; }
}
`
