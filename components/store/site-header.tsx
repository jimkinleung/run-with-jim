import { Mountain } from 'lucide-react'
import { cn } from '@/lib/utils'

export type View = 'home' | 'product' | 'checkout'

const steps: { id: View; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'product', label: 'Product' },
  { id: 'checkout', label: 'Checkout' },
]

export function SiteHeader({ view, onNavigate }: { view: View; onNavigate: (view: View) => void }) {
  return (
    <header className="flex shrink-0 items-center justify-between px-5 py-4 md:px-10 md:py-6">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Mountain className="size-4" aria-hidden="true" />
        </span>
        Ridgeline
      </button>

      <nav aria-label="Store sections">
        <ol className="flex items-center gap-1 rounded-full border border-border bg-card p-1 font-mono text-xs backdrop-blur-md">
          {steps.map((step) => {
            const active = step.id === view
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'rounded-full px-3 py-1.5 uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-ring',
                    active ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {step.label}
                </button>
              </li>
            )
          })}
        </ol>
      </nav>
    </header>
  )
}
