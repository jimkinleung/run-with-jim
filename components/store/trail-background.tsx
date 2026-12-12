import Image from 'next/image'

export function TrailBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Image
        src="/images/trail.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover brightness-150 saturate-125"
      />
    </div>
  )
}
