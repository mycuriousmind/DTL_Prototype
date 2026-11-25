import { Link } from 'react-router-dom'
export function NotFound(){return <div className="container-app py-24 text-center"><p className="text-7xl font-bold text-coral">404</p><h1 className="mt-4 text-4xl font-bold">That page isn’t on the team</h1><p className="mt-3 text-ink/60">The demo data is safe. Head back to the start.</p><Link to="/" className="btn-primary mt-6">Return home</Link></div>}
