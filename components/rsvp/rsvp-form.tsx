'use client'

import { useActionState, useEffect, useRef } from 'react'
import { addRsvp, type RsvpState } from '@/app/actions/rsvp'
import { Button } from '@/components/ui/button'

export function RsvpForm() {
  const [state, formAction, pending] = useActionState<RsvpState, FormData>(addRsvp, {})
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) formRef.current?.reset()
  }, [state])

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-2">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="rsvp-name" className="sr-only">
          Your name
        </label>
        <input
          id="rsvp-name"
          name="name"
          type="text"
          required
          maxLength={60}
          autoComplete="name"
          placeholder="Your name"
          aria-describedby="rsvp-status"
          className="h-12 flex-1 rounded-lg border border-input bg-background/60 px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button type="submit" disabled={pending} className="h-12 px-8 text-base font-semibold">
          {pending ? 'Saving...' : 'Coming'}
        </Button>
      </div>
      <p id="rsvp-status" aria-live="polite" className="min-h-5 text-sm">
        {state.error ? (
          <span className="text-destructive">{state.error}</span>
        ) : state.success ? (
          <span className="text-muted-foreground">{"You're on the list. See you Sunday!"}</span>
        ) : null}
      </p>
    </form>
  )
}
