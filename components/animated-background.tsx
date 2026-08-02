export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Slow Ken Burns drift */}
      <div className="kenburns absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ambient-backdrop.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Readability overlays — keep the dark cinematic feel */}
      <div className="absolute inset-0 bg-background/72" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/80" />
    </div>
  )
}
