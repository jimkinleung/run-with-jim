'use client'

import { X } from 'lucide-react'
import { useFormStatus } from 'react-dom'
import { removeRsvp } from '@/app/actions/rsvp'

function SubmitButton({ name }: { name: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={`Remove ${name} from the list`}
      className="flex size-5 items-center justify-center rounded-full transition-colors hover:bg-primary-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-foreground disabled:opacity-50"
    >
      <X className="size-3.5" aria-hidden="true" />
    </button>
  )
}

export function RemoveRsvpButton({ id, name }: { id: number; name: string }) {
  return (
    <form action={removeRsvp}>
      <input type="hidden" name="id" value={id} />
      <SubmitButton name={name} />
    </form>
  )
}
