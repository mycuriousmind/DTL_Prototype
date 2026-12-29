import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { signIn, signUp } from '../lib/auth'

export function Auth() {
  const { configured, error: sessionError } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'signin' | 'signup'>('signup')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')

    try {
      if (mode === 'signup') {
        const { data, error: signUpError } = await signUp(email, password, displayName.trim())
        if (signUpError) throw signUpError
        if (data.session) navigate('/profile')
        else setMessage('Account created. Check your email to confirm it, then sign in.')
      } else {
        const { error: signInError } = await signIn(email, password)
        if (signInError) throw signInError
        navigate('/profile')
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Could not complete authentication.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="container-app py-12">
      <div className="card mx-auto max-w-lg">
        <p className="font-bold text-coral">TeamUp account</p>
        <h1 className="mt-2 text-3xl font-bold">
          {mode === 'signup' ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-2 text-ink/65">
          Your login is managed securely by Supabase. Your profile is saved to your account.
        </p>

        {!configured && (
          <p role="alert" className="mt-5 rounded-2xl bg-coral/15 p-4 text-sm">
            Supabase isn’t configured yet. Locally, add `VITE_SUPABASE_URL` and
            `VITE_SUPABASE_PUBLISHABLE_KEY` to `.env.local` and restart the dev server.
            On Vercel, add both in Project Settings → Environment Variables and redeploy.
          </p>
        )}
        {sessionError && <p role="alert" className="mt-5 text-sm text-red-700">{sessionError}</p>}
        {error && <p role="alert" className="mt-5 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="mt-5 rounded-2xl bg-mint p-4 text-sm">{message}</p>}

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <label className="label">
              Name
              <input
                autoComplete="name"
                className="field mt-2"
                required
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
              />
            </label>
          )}
          <label className="label">
            Email
            <input
              autoComplete="email"
              className="field mt-2"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="label">
            Password
            <input
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              className="field mt-2"
              type="password"
              minLength={6}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {mode === 'signup' && <span className="mt-1 block font-normal text-ink/55">At least 6 characters.</span>}
          </label>
          <button className="btn-primary w-full" disabled={!configured || busy}>
            {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-ink/65">
          {mode === 'signup' ? 'Already registered?' : 'Need an account?'}{' '}
          <button
            className="font-bold text-ink underline"
            onClick={() => {
              setMode(mode === 'signup' ? 'signin' : 'signup')
              setError('')
              setMessage('')
            }}
          >
            {mode === 'signup' ? 'Sign in' : 'Create one'}
          </button>
        </p>
        <p className="mt-4 text-center text-sm"><Link className="underline" to="/">Back to demo</Link></p>
      </div>
    </section>
  )
}
