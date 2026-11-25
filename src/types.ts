export const SKILLS = ['Frontend', 'Backend', 'ML/AI', 'Embedded/Hardware', 'UI/UX', 'Data', 'Documentation/Presenting'] as const
export type Skill = typeof SKILLS[number]
export type WorkStyle = 'Planner' | 'Flexible' | 'Last-minute'
export type Student = {
  id: string; name: string; tagline: string; introvert?: boolean; skills: Record<Skill, number>
  target: number; style: WorkStyle; chat: string; hours: number; availability: string[]
  rating: number; projects: number; privacy: { anonymous: boolean; hideSchedule: boolean }
}
export type PairBreakdown = { skills: number; ambition: number; schedule: number; workStyleReliability: number }
export type PairResult = PairBreakdown & { score: number; sharedSlots: number; explanation: string }
export type Interest = { peerId: string; state: 'sent' | 'mutual' | 'not-now' }
export type ValidationRow = { id: string; userId: string; category: 'Student' | 'Faculty-Staff' | 'Potential user'; feedback: string; issue: string; improvement: string }
export type QuickFeedback = { id: string; rating: number; confusing: string; suggestion: string; page: string }
