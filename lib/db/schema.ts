import { pgTable, serial, timestamp, varchar } from 'drizzle-orm/pg-core'

export const rsvps = pgTable('rsvps', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 60 }).notNull(),
  ownerTokenHash: varchar('owner_token_hash', { length: 64 }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
