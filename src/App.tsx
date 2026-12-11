import { useState } from 'react'

const stack = [
  { name: 'React', version: '19', href: 'https://react.dev/' },
  { name: 'Vite', version: '8', href: 'https://vite.dev/' },
  {
    name: 'Tailwind CSS',
    version: '4',
    href: 'https://tailwindcss.com/docs',
  },
] as const

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-10 p-6">
      <header className="text-center">
        <p className="mb-2 text-sm font-semibold tracking-widest text-sky-400 uppercase">
          IT Meet
        </p>
        <h1 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
          Vite + React + Tailwind
        </h1>
        <p className="mx-auto mt-4 max-w-md text-balance text-slate-400">
          Edit{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-sm text-sky-300">
            src/App.tsx
          </code>{' '}
          and save to see the changes instantly.
        </p>
      </header>

      <ul className="flex flex-wrap items-center justify-center gap-3">
        {stack.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-baseline gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm transition hover:border-sky-500 hover:bg-slate-800"
            >
              <span className="font-medium text-slate-100">{item.name}</span>
              <span className="text-xs text-slate-500 group-hover:text-sky-400">
                v{item.version}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 active:scale-95"
      >
        Count is {count}
      </button>
    </main>
  )
}

export default App
