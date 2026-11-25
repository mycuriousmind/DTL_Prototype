import { describe, expect, it } from 'vitest'
import { scorePair, scoreTeam } from './score'
import type { Student } from '../types'

const base: Student = { id:'a', name:'A', tagline:'', skills:{Frontend:4,Backend:2,'ML/AI':1,'Embedded/Hardware':1,'UI/UX':3,Data:2,'Documentation/Presenting':2}, target:9, style:'Planner', chat:'WhatsApp', hours:8, availability:['Mon-10','Tue-11'], rating:4, projects:2, privacy:{anonymous:true,hideSchedule:false} }
const peer: Student = { ...base, id:'b', name:'B', skills:{...base.skills, Frontend:1, Backend:4, Data:4}, availability:['Mon-10','Wed-12'] }

describe('scorePair', () => {
  it('returns a bounded weighted score and breakdown', () => {
    const result = scorePair(base, peer)
    expect(result.score).toBeGreaterThan(0)
    expect(result.score).toBeLessThanOrEqual(100)
    expect(result.schedule).toBe(.5)
    expect(result.explanation).toContain('Backend')
  })
  it('handles empty schedules', () => expect(scorePair({...base,availability:[]}, peer).schedule).toBe(0))
  it('penalises team risk flags by five points each', () => {
    const risky = {...peer, id:'c', target:6, availability:['Sat-17']}
    const team = scoreTeam([base, peer, risky])
    expect(team.flags).toHaveLength(2)
    expect(team.score).toBe(Math.max(0, Math.round(team.pairMean - 10)))
  })
})
