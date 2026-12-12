type LogoProps = {
  className?: string
}

/** Teal/cyan snowflake sitting over the top-left of the "i" in "it". */
function Snowflake(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className={props.className}
    >
      <path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5L4.2 17.5" />
      <path d="M12 2l-2.2 2.2M12 2l2.2 2.2M12 22l-2.2-2.2M12 22l2.2-2.2" />
      <path d="M4.2 6.5L7.4 6.6M4.2 6.5l.1 3.2M19.8 17.5l-3.2-.1M19.8 17.5l-.1-3.2" />
      <path d="M19.8 6.5l-3.2.1M19.8 6.5l-.1 3.2M4.2 17.5l3.2-.1M4.2 17.5l.1-3.2" />
    </svg>
  )
}

/**
 * "itmeet '26" lockup matching the brand graphic:
 * vivid blue "it" (snowflake over the i), white "meet",
 * solid green bar under "mee" with white '26 to its right.
 * Proportions come from the design's 652 × 257.56 box; scales with font-size.
 */
function Logo({ className }: LogoProps) {
  return (
    <span
      className={`relative inline-flex flex-col justify-end ${className ?? ''}`}
      role="img"
      aria-label="itmeet ’26"
    >
      <span className="relative text-[1em] leading-[1] font-extrabold tracking-[-0.02em] whitespace-nowrap">
        <Snowflake className="absolute -top-[0.22em] -left-[0.06em] size-[0.34em] text-[#4dd8e6]" />
        <span className="text-[#2196f3]">it</span>
        <span className="text-white">meet</span>
      </span>
      <span className="relative mt-[0.14em] flex items-center gap-[0.14em] pl-[0.58em]">
        {/* bar starts under "mee" and spans roughly its width, '26 to its right */}
        <span className="h-[0.12em] w-[1.9em] bg-[#24e077]" />
        <span className="text-[0.42em] leading-none font-semibold text-white">&rsquo;26</span>
      </span>
    </span>
  )
}

export default Logo
