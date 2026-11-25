import { useState } from 'react'
import { Info } from 'lucide-react'
import { Modal } from './Modal'

export function AboutScore() {
  const [open,setOpen] = useState(false)
  return <><button className="inline-flex items-center gap-2 text-sm font-bold underline decoration-ink/30 underline-offset-4" onClick={() => setOpen(true)}><Info size={17}/>About the score</button>
  <Modal open={open} onClose={() => setOpen(false)} title="A transparent compatibility score">
    <p className="mb-5 text-ink/70">It is a conversation starter, not a judgement. Your identity, gender and popularity are never part of the calculation.</p>
    <div className="space-y-3">{[['Skills','30%','Coverage plus complementary strengths'],['Ambition','25%','Closeness of target SGPA'],['Schedule','25%','Shared free slots as a proportion of availability'],['Work style + reliability','20%','Style fit and past peer ratings']].map(([a,b,c]) => <div key={a} className="rounded-2xl bg-paper p-4"><div className="flex justify-between font-bold"><span>{a}</span><span>{b}</span></div><p className="mt-1 text-sm text-ink/65">{c}</p></div>)}</div>
    <p className="mt-5 rounded-2xl bg-mint p-4 text-sm"><strong>Team score:</strong> mean of every pair score, minus 5 points for each flagged grade or schedule risk.</p>
  </Modal></>
}
