import PenguinSprintGame from '../components/PenguinSprintGame'

function PenguinSprint() {
  return (
    <section id="minigame" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              04 — Mini-Game
            </p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Play Penguin Sprint.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/50">
            Guess each tech number. The closer you are, the faster and farther the penguin sprints
            across the ice. Five rounds, one tundra.
          </p>
        </div>

        <div className="mt-14">
          <PenguinSprintGame />
        </div>
      </div>
    </section>
  )
}

export default PenguinSprint
