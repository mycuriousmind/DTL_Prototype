import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from './Modal'

const steps=[
  {path:'/',title:'Start with a persona',text:'Pick Meera or Arjun to begin without entering personal details.'},
  {path:'/profile',title:'Describe how you work',text:'Skills, ambition and availability power the compatibility engine.'},
  {path:'/matches',title:'Compare anonymous matches',text:'Use the score breakdown, then show interest without a cold message.'},
  {path:'/interests',title:'Wait for mutual interest',text:'Names are revealed only when both people opt in.'},
  {path:'/team',title:'Build a balanced team',text:'Check coverage, risks and the auto-generated charter.'},
  {path:'/review',title:'Close the feedback loop',text:'Private peer reviews update reliability for future matching.'},
]
export function GuidedDemo(){const [step,setStep]=useState<number|null>(null);const nav=useNavigate();const start=()=>{setStep(0);nav(steps[0].path)};const next=()=>{if(step===null)return;if(step===steps.length-1){setStep(null);return}const n=step+1;setStep(n);nav(steps[n].path)};return <><button onClick={start} className="btn-secondary !min-h-10 !px-4 !py-2 text-sm"><Sparkles size={16}/>Guided demo</button><Modal open={step!==null} onClose={()=>setStep(null)} title={step!==null?steps[step].title:''}><p className="text-lg text-ink/70">{step!==null&&steps[step].text}</p><div className="mt-6 flex items-center justify-between"><span className="text-sm font-bold">{step!==null?step+1:0} of {steps.length}</span><button onClick={next} className="btn-primary">{step===steps.length-1?'Finish demo':'Next step'}</button></div></Modal></>}
