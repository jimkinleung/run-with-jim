import { ArrowRight, Satellite } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice, product } from '@/lib/product'

export function HeroView({ onShop }: { onShop: () => void }) {
  return (
    <section aria-labelledby="hero-title" className="flex max-w-2xl flex-col gap-6">
      <p className="flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground backdrop-blur-md">
        <Satellite className="size-3.5 text-primary" aria-hidden="true" />
        Now shipping · Batch 04
      </p>
      <h1 id="hero-title" className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        Signal ends here. <span className="text-primary">Your route doesn&apos;t.</span>
      </h1>
      <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground md:text-lg">
        {product.name} is a pocket-sized satellite navigator with offline topo maps and two-way messaging — so
        the last bar of reception is just another trail marker.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Button size="lg" onClick={onShop} className="h-11 gap-2 px-5 text-sm">
          Explore {product.name}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
        <span className="font-mono text-sm text-muted-foreground">From {formatPrice(product.price)}</span>
      </div>
      <dl className="mt-2 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-5">
        {product.specs.slice(0, 3).map((spec) => (
          <div key={spec.label} className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
            <dd className="font-medium">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
