function Register() {
  return (
    <section id="register" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
        <p className="text-[12px] text-white/40">09 — Registration</p>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-6xl">
          Join IT Meet.
          <br />
          <span className="text-white/40">Six days. One campus.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/55">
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
            className="w-full rounded-sm border border-white/15 bg-white/[0.03] px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-signal focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-sm bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
          >
            Notify me
          </button>
        </form>
        <p className="mt-3 text-[12px] text-white/30">
          The form is a placeholder. Connect it to your mailing list.
        </p>
      </div>
    </section>
  )
}

export default Register
