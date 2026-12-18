import { useState } from 'react'
import { Button, Input } from 'glisse'

function Register() {
  const [email, setEmail] = useState('')
  return (
    <section id="register" className="relative overflow-hidden border-b border-white/10 py-24 [content-visibility:auto] [contain-intrinsic-size:auto_520px]">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Join IT Meet.<br />
          <span className="text-[#0A2540]">Six days. One campus.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm text-[#0A2540]">
          Leave your email and we will send you the schedule and the registration link.
        </p>

        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <Input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            aria-label="Email address"
            value={email}
            onValueChange={setEmail}
            size="lg"
            clearable={false}
            className="w-full flex-1"
          />
          <Button
            type="submit"
            variant="filled"
            tint="#24e077"
            size="lg"
            style={{ color: '#0d1a24', fontWeight: 600, paddingInline: 24 }}
          >
            Notify me
          </Button>
        </form>
        <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#0A2540] uppercase">
          The form is a placeholder. Connect it to your mailing list.
        </p>
      </div>
    </section>
  )
}

export default Register
