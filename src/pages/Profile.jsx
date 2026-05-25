import { useNavigate } from 'react-router-dom'
import { Ghost, Star, Trophy, Clock, CheckCircle, LogOut, ChevronRight, Shield } from 'lucide-react'
import GhostLogo from '../components/GhostLogo'
import { useApp } from '../store'
import { BottomNav } from './StudentHome'

const badges = [
  { label: 'First Session', icon: CheckCircle, color: 'text-ghost-accent', earned: true },
  { label: 'Rising Star', icon: Star, color: 'text-amber-400', earned: false },
  { label: 'Top 10%', icon: Trophy, color: 'text-ghost-success', earned: false },
  { label: 'Trusted', icon: Shield, color: 'text-blue-400', earned: false },
]

export default function Profile() {
  const navigate = useNavigate()
  const { user, setUser } = useApp()
  const isStudent = user?.role === 'student'
  const role = user?.role

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh">
        {/* Header */}
        <div className="px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <GhostLogo size={24} />
              <span className="text-ghost-text font-semibold tracking-tight">GhostTutor</span>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-1 text-ghost-muted text-sm">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </div>

        <div className="flex-1 px-6 flex flex-col gap-5 overflow-y-auto">
          {/* Avatar + name */}
          <div className="flex flex-col items-center py-4">
            <div className="w-20 h-20 rounded-full bg-ghost-accent/20 border-2 border-ghost-accent/30 flex items-center justify-center mb-3 ghost-glow">
              <Ghost size={32} className="text-ghost-accent" />
            </div>
            <h2 className="text-ghost-text text-xl font-bold">{user?.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                role === 'teacher' ? 'bg-amber-400/10 text-amber-400' :
                role === 'tutor' ? 'bg-emerald-400/10 text-emerald-400' :
                'bg-ghost-accent/10 text-ghost-accent'
              }`}>
                {role === 'teacher' ? 'Teacher' : role === 'tutor' ? 'Student Tutor' : 'Student'}
              </span>
              <span className="text-ghost-muted text-xs">{user?.email}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {(isStudent ? [
              { label: 'Sessions', value: user?.sessions || 2 },
              { label: 'Hours saved', value: '3.5' },
              { label: 'Avg rating', value: '4.9' },
            ] : [
              { label: 'Sessions', value: user?.sessions || 0 },
              { label: 'Points', value: user?.points || 0 },
              { label: 'Reputation', value: user?.reputation || '—' },
            ]).map(s => (
              <div key={s.label} className="bg-ghost-card border border-ghost-border rounded-2xl p-4 text-center">
                <div className="text-ghost-text font-bold text-xl">{s.value}</div>
                <div className="text-ghost-muted text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Badges (tutors/teachers) */}
          {!isStudent && (
            <div>
              <h3 className="text-ghost-text font-semibold text-sm mb-3">Badges</h3>
              <div className="grid grid-cols-2 gap-2">
                {badges.map(b => {
                  const Icon = b.icon
                  return (
                    <div
                      key={b.label}
                      className={`flex items-center gap-3 p-3 rounded-xl border ${
                        b.earned ? 'border-ghost-accent/40 bg-ghost-accent/5' : 'border-ghost-border bg-ghost-card opacity-40'
                      }`}
                    >
                      <Icon size={16} className={b.earned ? b.color : 'text-ghost-muted'} />
                      <span className="text-xs font-medium text-ghost-text">{b.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Teacher subscription */}
          {role === 'teacher' && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-amber-400 font-semibold text-sm">Teacher Pro</span>
                <span className="text-amber-400/60 text-xs">$19/mo</span>
              </div>
              <p className="text-ghost-muted text-xs leading-relaxed">
                Unlock paid sessions, priority listing, and verified teacher badge.
              </p>
              <button className="mt-3 w-full py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold">
                Activate Subscription
              </button>
            </div>
          )}

          {/* Menu items */}
          <div className="bg-ghost-card border border-ghost-border rounded-2xl overflow-hidden">
            {[
              'Subjects I teach',
              'Payment settings',
              'Notification preferences',
              'Privacy & safety',
              'Help & support',
            ].filter((_, i) => isStudent ? i >= 3 : true).map((item, i, arr) => (
              <button
                key={item}
                className={`w-full flex items-center justify-between px-4 py-4 text-ghost-text-secondary text-sm hover:bg-ghost-border/30 transition-colors ${
                  i < arr.length - 1 ? 'border-b border-ghost-border' : ''
                }`}
              >
                {item}
                <ChevronRight size={15} className="text-ghost-muted" />
              </button>
            ))}
          </div>
        </div>

        <BottomNav active="profile" role={isStudent ? 'student' : 'tutor'} />
      </div>
    </div>
  )
}
