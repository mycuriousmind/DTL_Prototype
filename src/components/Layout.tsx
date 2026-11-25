import { HeartHandshake, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { FeedbackButton } from './FeedbackButton'
import { GuidedDemo } from './GuidedDemo'

const links=[['/matches','Matches'],['/interests','Interests'],['/team','Build team'],['/review','Peer review'],['/validation','Validation']]
export function Layout(){const [open,setOpen]=useState(false);const navigate=useNavigate();return <div className="min-h-screen pb-20 sm:pb-0">
  <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur"><div className="container-app flex h-16 items-center justify-between"><button onClick={()=>navigate('/')} className="flex items-center gap-2 text-xl font-bold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-lime"><HeartHandshake size={21}/></span>TeamUp</button><nav className="hidden items-center gap-1 lg:flex">{links.map(([to,label])=><NavLink key={to} to={to} className={({isActive})=>`rounded-full px-4 py-2 text-sm font-bold ${isActive?'bg-ink text-white':'hover:bg-mint'}`}>{label}</NavLink>)}</nav><div className="hidden sm:block"><GuidedDemo/></div><button onClick={()=>setOpen(!open)} className="rounded-full p-2 lg:hidden" aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>{open&&<nav className="container-app grid gap-1 border-t py-3 lg:hidden">{links.map(([to,label])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className="rounded-xl px-4 py-3 font-bold hover:bg-mint">{label}</NavLink>)}<GuidedDemo/></nav>}</header>
  <main><Outlet/></main><FeedbackButton/>
  <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-ink/10 bg-white p-2 sm:hidden">{links.slice(0,4).map(([to,label])=><NavLink key={to} to={to} className={({isActive})=>`rounded-xl px-1 py-2 text-center text-xs font-bold ${isActive?'bg-mint':'text-ink/60'}`}>{label}</NavLink>)}</nav>
  </div>}
