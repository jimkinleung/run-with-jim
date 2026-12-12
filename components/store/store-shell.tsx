'use client'

import { useState } from 'react'
import type { Finish } from '@/lib/product'
import { product } from '@/lib/product'
import { TrailBackground } from './trail-background'
import { SiteHeader, type View } from './site-header'
import { HeroView } from './hero-view'
import { ProductView } from './product-view'
import { CheckoutView } from './checkout-view'

export function StoreShell() {
  const [view, setView] = useState<View>('home')
  const [finish, setFinish] = useState<Finish>(product.finishes[0])
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="relative isolate flex h-dvh flex-col overflow-hidden text-foreground">
      <TrailBackground />
      <SiteHeader view={view} onNavigate={setView} />
      <main className="flex min-h-0 flex-1 items-center px-5 pb-5 md:px-10 md:pb-8">
        <div key={view} className="mx-auto w-full max-w-6xl animate-in fade-in slide-in-from-bottom-2 duration-500">
          {view === 'home' && <HeroView onShop={() => setView('product')} />}
          {view === 'product' && (
            <ProductView
              finish={finish}
              quantity={quantity}
              onFinishChange={setFinish}
              onQuantityChange={setQuantity}
              onBuy={() => setView('checkout')}
            />
          )}
          {view === 'checkout' && (
            <CheckoutView
              finish={finish}
              quantity={quantity}
              onBack={() => setView('product')}
              onDone={() => {
                setQuantity(1)
                setView('home')
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}
