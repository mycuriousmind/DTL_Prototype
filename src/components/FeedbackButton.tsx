import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Modal } from './Modal'

export function FeedbackButton() {
  const [open,setOpen]=useState(false), [rating,setRating]=useState(5), [confusing,setConfusing]=useState(''), [suggestion,setSuggestion]=useState(''), [saved,setSaved]=useState(false)
  const {addFeedback}=useApp(); const location=useLocation()
  const submit=(e:React.FormEvent)=>{e.preventDefault(); addFeedback({id:crypto.randomUUID(),rating,confusing,suggestion,page:location.pathname});setSaved(true);setTimeout(()=>{setOpen(false);setSaved(false);setConfusing('');setSuggestion('')},900)}
  return <><button onClick={()=>setOpen(true)} className="feedback-fab fixed bottom-20 right-4 z-30 flex min-h-12 items-center gap-2 rounded-full bg-coral px-4 py-3 font-bold text-ink shadow-xl sm:bottom-6" aria-label="Give feedback"><MessageCircle size={20}/><span className="hidden sm:inline">Give feedback</span></button>
  <Modal open={open} onClose={()=>setOpen(false)} title="Help us improve TeamUp">{saved?<div className="rounded-2xl bg-mint p-6 text-center font-bold">Thank you — your feedback is saved.</div>:<form onSubmit={submit} className="space-y-4"><fieldset><legend className="label">Overall rating</legend><div className="flex gap-2">{[1,2,3,4,5].map(n=><button type="button" key={n} onClick={()=>setRating(n)} className={`h-11 w-11 rounded-full border font-bold ${rating===n?'bg-ink text-white':'bg-white'}`} aria-label={`${n} out of 5`}>{n}</button>)}</div></fieldset><label className="label">What was confusing?<textarea className="field mt-2 min-h-20" value={confusing} onChange={e=>setConfusing(e.target.value)} placeholder="Optional"/></label><label className="label">What would you suggest?<textarea className="field mt-2 min-h-20" value={suggestion} onChange={e=>setSuggestion(e.target.value)} placeholder="One thing we could improve"/></label><button className="btn-primary w-full">Save feedback</button></form>}</Modal></>
}
