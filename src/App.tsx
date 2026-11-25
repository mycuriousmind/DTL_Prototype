import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AppProvider } from './context/AppContext'
import { Interests } from './pages/Interests'
import { Landing } from './pages/Landing'
import { Matches } from './pages/Matches'
import { NotFound } from './pages/NotFound'
import { PeerReview } from './pages/PeerReview'
import { ProfileBuilder } from './pages/ProfileBuilder'
import { TeamBuilder } from './pages/TeamBuilder'
import { Validation } from './pages/Validation'

export default function App(){return <BrowserRouter><AppProvider><Routes><Route element={<Layout/>}><Route path="/" element={<Landing/>}/><Route path="/profile" element={<ProfileBuilder/>}/><Route path="/matches" element={<Matches/>}/><Route path="/interests" element={<Interests/>}/><Route path="/team" element={<TeamBuilder/>}/><Route path="/review" element={<PeerReview/>}/><Route path="/validation" element={<Validation/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></AppProvider></BrowserRouter>}
