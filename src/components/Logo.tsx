import LogoMark from './LogoMark'

type LogoProps = {
  className?: string
}

/** Small lockup for the nav and the footer. */
function Logo({ className }: LogoProps) {
  return <LogoMark className={className} imgClassName="h-7 w-auto sm:h-8" />
}

export default Logo
