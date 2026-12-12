import { useId, type ComponentProps } from 'react'

type PaymentFieldProps = ComponentProps<'input'> & { label: string }

export function PaymentField({ label, ...props }: PaymentFieldProps) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        required
        {...props}
        className="h-10 rounded-md border border-input bg-background/60 px-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/40"
      />
    </div>
  )
}
