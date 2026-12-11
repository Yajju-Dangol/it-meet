type LogoProps = {
  className?: string
}

function Logo({ className }: LogoProps) {
  return (
    <span className={`flex items-baseline gap-1 ${className ?? ''}`}>
      <span className="text-xl leading-none font-extrabold tracking-tight text-white">
        it<span className="text-white/55">meet</span>
      </span>
      <span className="font-mono text-[10px] leading-none font-medium text-mint">26</span>
    </span>
  )
}

export default Logo
