import type { Student, WorkStyle } from '../types'
import { requireSupabase } from './supabase'

type ProfileRow = {
  id: string
  display_name: string
  tagline: string
  skills: Student['skills']
  target: number | null
  work_style: WorkStyle | null
  chat: string | null
  weekly_hours: number | null
  availability: string[]
  anonymous: boolean
  hide_schedule: boolean
}

export async function loadProfile(userId: string): Promise<Student | null> {
  const { data, error } = await requireSupabase()
    .from('profiles')
    .select('id, display_name, tagline, skills, target, work_style, chat, weekly_hours, availability, anonymous, hide_schedule')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  const row = data as ProfileRow
  return {
    id: row.id,
    name: row.display_name,
    tagline: row.tagline,
    skills: row.skills,
    target: Number(row.target ?? 7.5),
    style: row.work_style ?? 'Flexible',
    chat: row.chat ?? 'WhatsApp',
    hours: row.weekly_hours ?? 4,
    availability: row.availability ?? [],
    rating: 0,
    projects: 0,
    privacy: { anonymous: row.anonymous, hideSchedule: row.hide_schedule },
  }
}

export async function saveProfile(userId: string, profile: Student) {
  const { error } = await requireSupabase().from('profiles').upsert({
    id: userId,
    display_name: profile.name,
    tagline: profile.tagline,
    skills: profile.skills,
    target: profile.target,
    work_style: profile.style,
    chat: profile.chat,
    weekly_hours: profile.hours,
    availability: profile.availability,
    anonymous: profile.privacy.anonymous,
    hide_schedule: profile.privacy.hideSchedule,
    updated_at: new Date().toISOString(),
  })

  if (error) throw error
}
