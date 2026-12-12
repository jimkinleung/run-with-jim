import { RemoveRsvpButton } from '@/components/rsvp/remove-rsvp-button'

type Attendee = { id: number; name: string; mine: boolean }

export function AttendeeList({ attendees }: { attendees: Attendee[] }) {
  return (
    <section aria-labelledby="attendees-heading" className="flex flex-col gap-3 border-t border-border pt-4">
      <h2 id="attendees-heading" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {attendees.length === 0
          ? 'No one yet - be the first'
          : `${attendees.length} coming`}
      </h2>
      {attendees.length > 0 && (
        <ul className="flex max-h-24 flex-wrap gap-2 overflow-y-auto">
          {attendees.map((a) => (
            <li
              key={a.id}
              className={
                a.mine
                  ? 'flex items-center gap-1 rounded-full bg-primary py-1 pl-3 pr-1 text-sm text-primary-foreground'
                  : 'rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground'
              }
            >
              {a.name}
              {a.mine && <RemoveRsvpButton id={a.id} name={a.name} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
