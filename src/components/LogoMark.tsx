type LogoMarkProps = {
  className?: string
  imgClassName?: string
}

/** The event mark, exactly as drawn by the team. */
function LogoMark({ className, imgClassName }: LogoMarkProps) {
  return (
    <img
      src="/itemeet-2026.svg"
      alt="IT Meet 2026"
      width={691}
      height={290}
      fetchPriority="high"
      className={`block select-none ${className ?? ''} ${imgClassName ?? ''}`}
    />
  )
}

export default LogoMark
