'use server'

import { createHash, randomBytes } from 'node:crypto'
import { and, asc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import { rsvps } from '@/lib/db/schema'

export type RsvpState = { error?: string; success?: boolean }

const OWNER_COOKIE = 'rsvp_owner'
const TOKEN_PATTERN = /^[a-f0-9]{64}$/

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

async function readOwnerToken() {
  const token = (await cookies()).get(OWNER_COOKIE)?.value
  return token && TOKEN_PATTERN.test(token) ? token : null
}

async function getOrCreateOwnerToken() {
  const existing = await readOwnerToken()
  if (existing) return existing

  const token = randomBytes(32).toString('hex')
  const isDev = process.env.NODE_ENV === 'development'
  ;(await cookies()).set(OWNER_COOKIE, token, {
    httpOnly: true,
    secure: true,
    // The v0 preview renders in a cross-site iframe, which needs SameSite=None.
    sameSite: isDev ? 'none' : 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  })
  return token
}

export async function getRsvps() {
  const token = await readOwnerToken()
  const ownerHash = token ? hashToken(token) : null

  const rows = await db
    .select({ id: rsvps.id, name: rsvps.name, ownerTokenHash: rsvps.ownerTokenHash })
    .from(rsvps)
    .orderBy(asc(rsvps.createdAt))

  return rows.map(({ id, name, ownerTokenHash }) => ({
    id,
    name,
    mine: ownerHash !== null && ownerTokenHash === ownerHash,
  }))
}

export async function addRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  const raw = formData.get('name')
  const name = typeof raw === 'string' ? raw.trim().replace(/\s+/g, ' ') : ''

  if (!name) return { error: 'Please enter your name.' }
  if (name.length > 60) return { error: 'Name must be 60 characters or fewer.' }

  const token = await getOrCreateOwnerToken()
  await db.insert(rsvps).values({ name, ownerTokenHash: hashToken(token) })
  revalidatePath('/')
  return { success: true }
}

export async function removeRsvp(formData: FormData) {
  const id = Number(formData.get('id'))
  if (!Number.isSafeInteger(id) || id <= 0) return

  const token = await readOwnerToken()
  if (!token) return

  await db
    .delete(rsvps)
    .where(and(eq(rsvps.id, id), eq(rsvps.ownerTokenHash, hashToken(token))))
  revalidatePath('/')
}
