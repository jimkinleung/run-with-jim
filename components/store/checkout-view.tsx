'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { type Finish, formatPrice, product, SHIPPING, TAX_RATE } from '@/lib/product'
import { PaymentField } from './payment-field'

type CheckoutViewProps = {
  finish: Finish
  quantity: number
  onBack: () => void
  onDone: () => void
}

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

export function CheckoutView({ finish, quantity, onBack, onDone }: CheckoutViewProps) {
  const [card, setCard] = useState('')
  const [expiry, setExpiry] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const subtotal = product.price * quantity
  const tax = subtotal * TAX_RATE
  const total = subtotal + SHIPPING + tax

  if (submitted) {
    return (
      <section
        aria-live="polite"
        className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center backdrop-blur-md"
      >
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h1 className="text-2xl font-semibold tracking-tight">You&apos;re on the trail.</h1>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          Order for {quantity} × {product.name} ({finish}) totaling {formatPrice(total)} is confirmed. This is a
          demo checkout — no card was charged.
        </p>
        <Button onClick={onDone} className="mt-2">
          Back to home
        </Button>
      </section>
    )
  }

  return (
    <section aria-labelledby="checkout-title" className="grid gap-5 md:grid-cols-5 md:gap-8">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
        className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 backdrop-blur-md md:col-span-3 md:gap-4 md:p-7"
      >
        <div className="flex items-center justify-between">
          <h1 id="checkout-title" className="text-xl font-semibold tracking-tight md:text-2xl">
            Checkout
          </h1>
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </button>
        </div>

        <PaymentField label="Email" name="email" type="email" autoComplete="email" placeholder="you@trailmail.com" />
        <PaymentField label="Name on card" name="cc-name" autoComplete="cc-name" placeholder="Alex Rivera" />
        <PaymentField
          label="Card number"
          name="cc-number"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="4242 4242 4242 4242"
          value={card}
          onChange={(e) => setCard(formatCardNumber(e.target.value))}
          pattern="(\d{4} ){3}\d{4}"
          title="Enter a 16-digit card number"
        />
        <div className="grid grid-cols-3 gap-3">
          <PaymentField
            label="Expiry"
            name="cc-exp"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
            pattern="(0[1-9]|1[0-2])/\d{2}"
            title="Use MM/YY"
          />
          <PaymentField
            label="CVC"
            name="cc-csc"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="123"
            maxLength={4}
            pattern="\d{3,4}"
            title="3 or 4 digits"
          />
          <PaymentField
            label="ZIP"
            name="postal-code"
            autoComplete="postal-code"
            placeholder="80302"
            maxLength={10}
          />
        </div>

        <Button type="submit" size="lg" className="mt-1 h-11 gap-2 text-sm">
          <Lock className="size-4" aria-hidden="true" />
          Pay {formatPrice(total)}
        </Button>
        <p className="text-center font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Demo checkout · No payment is processed
        </p>
      </form>

      <aside
        aria-label="Order summary"
        className="hidden flex-col gap-4 rounded-2xl border border-border bg-card p-6 backdrop-blur-md md:col-span-2 md:flex"
      >
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Order summary</h2>
        <div className="flex items-center gap-4">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border">
            <Image src={product.image} alt="" fill sizes="4rem" className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col">
            <p className="font-medium">{product.name}</p>
            <p className="text-sm text-muted-foreground">
              {finish} · Qty {quantity}
            </p>
          </div>
          <p className="font-mono text-sm">{formatPrice(subtotal)}</p>
        </div>
        <dl className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
          <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
          <SummaryRow label="Shipping" value={SHIPPING === 0 ? 'Free' : formatPrice(SHIPPING)} />
          <SummaryRow label="Est. tax" value={formatPrice(tax)} />
          <div className="mt-2 flex items-center justify-between border-t border-border pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd className="font-mono">{formatPrice(total)}</dd>
          </div>
        </dl>
      </aside>
    </section>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted-foreground">
      <dt>{label}</dt>
      <dd className="font-mono text-foreground">{value}</dd>
    </div>
  )
}
