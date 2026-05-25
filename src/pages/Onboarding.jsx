import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, BookOpen, School, ArrowRight, Eye, EyeOff } from 'lucide-react'
import GhostLogo from '../components/GhostLogo'
import { useApp } from '../store'

const roles = [
  {
    id: 'student',
    icon: BookOpen,
    label: 'I need help',
    sub: 'Post anonymous requests and get matched with a tutor',
    color: 'from-violet-500/20 to-violet-600/5',
    border: 'border-violet-500/40',
  },
  {
    id: 'tutor',
    icon: GraduationCap,
    label: 'I can tutor',
    sub: 'Browse requests and pick sessions in subjects you ace',
    color: 'from-emerald-500/20 to-emerald-600/5',
    border: 'border-emerald-500/40',
  },
  {
    id: 'teacher',
    icon: School,
    label: 'I\'m a teacher',
    sub: 'Professional educator — earn per session or by subscription',
    color: 'from-amber-500/20 to-amber-600/5',
    border: 'border-amber-500/40',
  },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const { setUser } = useApp()
  const [step, setStep] = useState(1)
  const [role, setRole] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  const handleContinue = () => {
    if (step === 1 && role) setStep(2)
    else if (step === 2) {
      setUser({ role, name: form.name, email: form.email, points: 0, reputation: 0, sessions: 0 })
      if (role === 'student') navigate('/student')
      else navigate('/tutor')
    }
  }

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh px-6 py-10">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <GhostLogo size={28} />
          <span className="text-ghost-text font-semibold text-lg tracking-tight">GhostTutor</span>
        </div>

        {step === 1 && (
          <div className="flex flex-col flex-1">
            <h1 className="text-ghost-text text-3xl font-bold tracking-tight mb-1">
              Who are you?
            </h1>
            <p className="text-ghost-text-secondary text-sm mb-8">
              Pick your role to get started. You can always switch later.
            </p>

            <div className="flex flex-col gap-3 flex-1">
              {roles.map((r) => {
                const Icon = r.icon
                const selected = role === r.id
                return (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`
                      relative flex items-start gap-4 p-5 rounded-2xl border text-left transition-all duration-200
                      bg-gradient-to-br ${r.color}
                      ${selected ? `${r.border} scale-[1.01] ghost-glow` : 'border-ghost-border'}
                    `}
                  >
                    <div className={`p-2.5 rounded-xl ${selected ? 'bg-ghost-accent/20' : 'bg-ghost-border/60'}`}>
                      <Icon size={20} className={selected ? 'text-ghost-accent' : 'text-ghost-muted'} />
                    </div>
                    <div>
                      <div className={`font-semibold text-base ${selected ? 'text-ghost-text' : 'text-ghost-text-secondary'}`}>
                        {r.label}
                      </div>
                      <div className="text-ghost-muted text-sm mt-0.5 leading-snug">{r.sub}</div>
                    </div>
                    {selected && (
                      <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-ghost-accent flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            <button
              onClick={handleContinue}
              disabled={!role}
              className={`
                mt-8 w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200
                ${role ? 'bg-ghost-accent text-white ghost-glow hover:bg-ghost-accent-light' : 'bg-ghost-border text-ghost-muted cursor-not-allowed'}
              `}
            >
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col flex-1">
            <button onClick={() => setStep(1)} className="text-ghost-muted text-sm mb-6 text-left">
              ← Back
            </button>
            <h1 className="text-ghost-text text-3xl font-bold tracking-tight mb-1">
              Create account
            </h1>
            <p className="text-ghost-text-secondary text-sm mb-8">
              Your identity stays private to students who post requests.
            </p>

            <div className="flex flex-col gap-4 flex-1">
              <div>
                <label className="text-ghost-text-secondary text-xs font-medium uppercase tracking-wider mb-2 block">
                  Display Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex or Mr. Johnson"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-ghost-card border border-ghost-border rounded-xl px-4 py-3.5 text-ghost-text placeholder-ghost-muted text-base focus:border-ghost-accent transition-colors"
                />
              </div>
              <div>
                <label className="text-ghost-text-secondary text-xs font-medium uppercase tracking-wider mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@school.edu"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-ghost-card border border-ghost-border rounded-xl px-4 py-3.5 text-ghost-text placeholder-ghost-muted text-base focus:border-ghost-accent transition-colors"
                />
              </div>
              <div>
                <label className="text-ghost-text-secondary text-xs font-medium uppercase tracking-wider mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    className="w-full bg-ghost-card border border-ghost-border rounded-xl px-4 py-3.5 text-ghost-text placeholder-ghost-muted text-base focus:border-ghost-accent transition-colors pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(s => !s)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-ghost-muted"
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {role === 'teacher' && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mt-1">
                  <p className="text-amber-400 text-sm font-medium">Teacher verification</p>
                  <p className="text-ghost-muted text-xs mt-1">
                    After signup, upload your school ID or credentials to unlock paid sessions. Free to browse in the meantime.
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={handleContinue}
              disabled={!form.name || !form.email || !form.password}
              className={`
                mt-8 w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200
                ${form.name && form.email && form.password
                  ? 'bg-ghost-accent text-white ghost-glow hover:bg-ghost-accent-light'
                  : 'bg-ghost-border text-ghost-muted cursor-not-allowed'}
              `}
            >
              Create Account <ArrowRight size={18} />
            </button>

            <p className="text-ghost-muted text-xs text-center mt-4">
              By continuing you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
