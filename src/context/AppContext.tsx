import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import studentsJson from '../data/students.json'
import validationJson from '../data/validation.json'
import type { Interest, QuickFeedback, Student, ValidationRow } from '../types'

type AppState = {
  students: Student[]; profile: Student; interests: Interest[]; teamIds: string[]; reviewsDone: boolean
  validation: ValidationRow[]; feedback: QuickFeedback[]
}
type AppContextValue = AppState & {
  setProfile: (p: Student) => void; setInterest: (peerId: string, state: Interest['state']) => void
  setTeamIds: (ids: string[]) => void; setReviewsDone: (v: boolean) => void
  setValidation: (rows: ValidationRow[]) => void; addFeedback: (f: QuickFeedback) => void; updateReliability: (peerId: string, rating: number) => void; reset: () => void
}
const KEY = 'teamup-mvp-v1'
const students = studentsJson as Student[]
const initial: AppState = { students, profile: students[0], interests: [], teamIds: [], reviewsDone: false, validation: validationJson as ValidationRow[], feedback: [] }
const Context = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY) || '{}') } }
    catch { return initial }
  })
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state])
  const value = useMemo<AppContextValue>(() => ({ ...state,
    setProfile: (profile) => setState((s) => ({...s, profile})),
    setInterest: (peerId, next) => setState((s) => ({...s, interests:[...s.interests.filter((i) => i.peerId !== peerId), {peerId,state:next}]})),
    setTeamIds: (teamIds) => setState((s) => ({...s, teamIds})), setReviewsDone: (reviewsDone) => setState((s) => ({...s,reviewsDone})),
    setValidation: (validation) => setState((s) => ({...s,validation})), addFeedback: (item) => setState((s) => ({...s,feedback:[...s.feedback,item], validation:[...s.validation,{id:item.id,userId:`U${s.validation.length+1}`,category:'Potential user',feedback:`${item.rating}/5 quick feedback from ${item.page}`,issue:item.confusing||'No confusion reported',improvement:item.suggestion||'No suggestion provided'}]})),
    updateReliability: (peerId, rating) => setState((s) => ({...s,students:s.students.map(student=>student.id===peerId?{...student,rating:Math.round(((student.rating*student.projects+rating)/(student.projects+1))*10)/10,projects:student.projects+1}:student)})),
    reset: () => { localStorage.removeItem(KEY); setState(initial) },
  }), [state])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export const useApp = () => { const value = useContext(Context); if (!value) throw new Error('useApp must be inside AppProvider'); return value }
