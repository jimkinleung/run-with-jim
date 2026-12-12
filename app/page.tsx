import { getRsvps } from '@/app/actions/rsvp'
import { AttendeeList } from '@/components/rsvp/attendee-list'
import { RsvpForm } from '@/components/rsvp/rsvp-form'
import { TrailBackground } from '@/components/store/trail-background'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const attendees = await getRsvps()

  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-x-hidden p-4">
      <TrailBackground />
      <div className="flex w-full max-w-2xl flex-col gap-6 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl backdrop-blur-md md:p-10">
        <header className="flex flex-col gap-4">
          <h1 className="text-balance text-5xl font-bold leading-none tracking-tight md:text-7xl">
            Howdy friends!
          </h1>
          <p className="text-pretty text-xl leading-snug md:text-2xl">
            Jim is going on a run <span className="text-primary">Saturday morning at 8am</span>. Meet at the{' '}
            <span className="text-primary">Tilden Park tot playground</span>.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            {"If you're coming, put your name and press the \u201cComing\u201d button below."}
          </p>
        </header>
        <RsvpForm />
        <AttendeeList attendees={attendees} />
      </div>
    </main>
  )
}
