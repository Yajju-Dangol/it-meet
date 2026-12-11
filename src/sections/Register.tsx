function Register() {
  return (
    <section id="register" className="relative overflow-hidden border-b border-white/10 py-16 sm:py-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-brand/25 blur-[130px]" />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
          Registrations open soon
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-6xl">
          Join IT Meet.<br />
          <span className="text-white/45">Six days. One campus.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm text-white/55">
          Leave your email and we will send you the schedule and the registration link.
        </p>

        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-full border border-white/15 bg-ink/80 px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-mint focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
          >
            Notify me
          </button>
        </form>
        <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-white/30 uppercase">
          The form is a placeholder. Connect it to your mailing list.
        </p>
      </div>
    </section>
  )
}

export default Register
