import { SCORE_WEIGHTS, TEAM_RISK_PENALTY } from '../config/weights'
import { SKILLS, type PairResult, type Student } from '../types'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

export function scorePair(a: Student, b: Student): PairResult {
  const strongA = new Set(SKILLS.filter((skill) => a.skills[skill] >= 3))
  const strongB = new Set(SKILLS.filter((skill) => b.skills[skill] >= 3))
  const union = new Set([...strongA, ...strongB])
  const intersection = [...strongA].filter((skill) => strongB.has(skill)).length
  const coverage = union.size / SKILLS.length
  const overlap = union.size ? intersection / union.size : 0
  const skills = 0.5 * coverage + 0.5 * (1 - overlap)
  const ambition = 1 - Math.min(Math.abs(a.target - b.target) / 4, 1)
  const sharedSlots = a.availability.filter((slot) => b.availability.includes(slot)).length
  const schedule = !a.availability.length || !b.availability.length ? 0 : clamp(sharedSlots / Math.min(a.availability.length, b.availability.length))
  const styleMatch = a.style === b.style ? 1 : a.style === 'Flexible' || b.style === 'Flexible' ? 0.7 : 0.2
  const workStyleReliability = 0.5 * styleMatch + 0.5 * ((a.rating + b.rating) / 2 / 5)
  const score = Math.round(100 * (
    SCORE_WEIGHTS.skills * skills + SCORE_WEIGHTS.ambition * ambition +
    SCORE_WEIGHTS.schedule * schedule + SCORE_WEIGHTS.workStyleReliability * workStyleReliability
  ))
  const complements = SKILLS.filter((skill) => b.skills[skill] >= 4 && a.skills[skill] < 3).slice(0, 2)
  const explanation = `${complements.length ? `They add ${complements.join(' and ')}` : 'You share a balanced skill base'}, your grade goals are ${Math.abs(a.target - b.target) <= .5 ? 'closely aligned' : 'workably close'}, and you share ${sharedSlots} free hour${sharedSlots === 1 ? '' : 's'} each week.`
  return { score, skills, ambition, schedule, workStyleReliability, sharedSlots, explanation }
}

export function teamRisks(team: Student[]) {
  const targets = team.map((s) => s.target)
  const common = team.length ? team[0].availability.filter((slot) => team.every((s) => s.availability.includes(slot))) : []
  return {
    flags: [
      ...(targets.length && Math.max(...targets) - Math.min(...targets) > 1.5 ? ['Target-grade gap is over 1.5 SGPA'] : []),
      ...(team.length > 1 && common.length < 4 ? ['Common free time is under 4 hours/week'] : []),
    ],
    common,
  }
}

export function scoreTeam(team: Student[]) {
  if (team.length < 2) return { score: 0, pairMean: 0, ...teamRisks(team) }
  const pairs: number[] = []
  for (let i = 0; i < team.length; i++) for (let j = i + 1; j < team.length; j++) pairs.push(scorePair(team[i], team[j]).score)
  const pairMean = pairs.reduce((sum, n) => sum + n, 0) / pairs.length
  const risks = teamRisks(team)
  return { score: Math.max(0, Math.round(pairMean - risks.flags.length * TEAM_RISK_PENALTY)), pairMean, ...risks }
}
