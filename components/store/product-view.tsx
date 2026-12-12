import Image from 'next/image'
import { Check, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { type Finish, formatPrice, product } from '@/lib/product'

type ProductViewProps = {
  finish: Finish
  quantity: number
  onFinishChange: (finish: Finish) => void
  onQuantityChange: (quantity: number) => void
  onBuy: () => void
}

export function ProductView({ finish, quantity, onFinishChange, onQuantityChange, onBuy }: ProductViewProps) {
  return (
    <section aria-labelledby="product-title" className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
      <div className="relative mx-auto aspect-square w-full max-w-56 overflow-hidden rounded-2xl border border-border md:max-w-md">
        <Image
          src={product.image}
          alt={`${product.name} handheld navigator showing a topographic route`}
          fill
          sizes="(min-width: 768px) 28rem, 14rem"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 backdrop-blur-md md:gap-5 md:p-7">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">{product.tagline}</p>
          <div className="flex items-baseline justify-between gap-4">
            <h1 id="product-title" className="text-2xl font-semibold tracking-tight md:text-3xl">
              {product.name}
            </h1>
            <p className="font-mono text-xl">{formatPrice(product.price)}</p>
          </div>
        </div>

        <ul className="hidden flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:flex">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Finish · <span className="text-foreground">{finish}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.finishes.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === finish}
                onClick={() => onFinishChange(option)}
                className={cn(
                  'rounded-md border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring',
                  option === finish
                    ? 'border-primary bg-primary/15 text-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <dl className="grid grid-cols-4 gap-2 border-y border-border py-3">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex flex-col gap-0.5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
              <dd className="text-sm font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-md border border-border" role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="flex size-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-8 text-center font-mono" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onQuantityChange(Math.min(5, quantity + 1))}
              disabled={quantity >= 5}
              className="flex size-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <Button size="lg" onClick={onBuy} className="h-10 flex-1 text-sm">
            Buy Now · {formatPrice(product.price * quantity)}
          </Button>
        </div>
      </div>
    </section>
  )
}
