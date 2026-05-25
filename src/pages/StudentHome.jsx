import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Ghost, Star, Clock, CheckCircle } from 'lucide-react'
import GhostLogo from '../components/GhostLogo'
import { useApp } from '../store'

const statusColor = {
  pending: 'text-amber-400 bg-amber-400/10',
  matched: 'text-ghost-accent bg-ghost-accent/10',
  completed: 'text-ghost-success bg-ghost-success/10',
}

const myRequests = [
  {
    id: 'r1',
    subject: 'Chemistry',
    topic: 'Stoichiometry & Mole Concept',
    status: 'matched',
    tutor: 'Ghost #2847',
    time: '3:00 PM today',
  },
  {
    id: 'r2',
    subject: 'Mathematics',
    topic: 'Quadratic Equations',
    status: 'completed',
    tutor: 'Ghost #1193',
    time: 'Yesterday',
  },
]

export default function StudentHome() {
  const navigate = useNavigate()
  const { user } = useApp()
  const [tab, setTab] = useState('active')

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
            <div className="w-9 h-9 rounded-full bg-ghost-accent/20 border border-ghost-accent/30 flex items-center justify-center">
              <Ghost size={16} className="text-ghost-accent" />
            </div>
          </div>

          <h2 className="text-ghost-text-secondary text-sm">Welcome back,</h2>
          <h1 className="text-ghost-text text-2xl font-bold tracking-tight">
            {user?.name || 'Student'}
          </h1>
        </div>

        {/* Stats row */}
        <div className="px-6 mb-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Sessions', value: '2', icon: CheckCircle, color: 'text-ghost-success' },
              { label: 'Avg Rating', value: '4.9', icon: Star, color: 'text-amber-400' },
              { label: 'Hours Saved', value: '3.5', icon: Clock, color: 'text-ghost-accent' },
            ].map(s => (
              <div key={s.label} className="bg-ghost-card border border-ghost-border rounded-2xl p-3.5 text-center">
                <s.icon size={16} className={`${s.color} mx-auto mb-1.5`} />
                <div className="text-ghost-text font-bold text-lg leading-none">{s.value}</div>
                <div className="text-ghost-muted text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Post new request CTA */}
        <div className="px-6 mb-6">
          <button
            onClick={() => navigate('/student/post')}
            className="w-full bg-ghost-accent ghost-glow rounded-2xl p-5 flex items-center justify-between group hover:bg-ghost-accent-light transition-colors"
          >
            <div className="text-left">
              <div className="text-white font-semibold text-base">Need help with something?</div>
              <div className="text-white/70 text-sm mt-0.5">Post anonymously — tutors pick it up</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Plus size={20} className="text-white" />
            </div>
          </button>
        </div>

        {/* My Requests */}
        <div className="px-6 flex-1">
          <div className="flex items-center gap-4 mb-4">
            {['active', 'completed'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`text-sm font-medium pb-1 border-b-2 transition-colors capitalize ${
                  tab === t
                    ? 'text-ghost-text border-ghost-accent'
                    : 'text-ghost-muted border-transparent'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {myRequests
              .filter(r => tab === 'active' ? r.status !== 'completed' : r.status === 'completed')
              .map(r => (
                <div key={r.id} className="bg-ghost-card border border-ghost-border rounded-2xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-ghost-text font-medium text-sm">{r.topic}</div>
                      <div className="text-ghost-muted text-xs mt-0.5">{r.subject}</div>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusColor[r.status]}`}>
                      {r.status}
                    </span>
                  </div>
                  {r.status !== 'pending' && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-ghost-border">
                      <div className="w-6 h-6 rounded-full bg-ghost-accent/20 flex items-center justify-center">
                        <Ghost size={12} className="text-ghost-accent" />
                      </div>
                      <div className="text-ghost-text-secondary text-xs">{r.tutor}</div>
                      <div className="text-ghost-muted text-xs ml-auto">{r.time}</div>
                    </div>
                  )}
                </div>
              ))}

            {myRequests.filter(r => tab === 'active' ? r.status !== 'completed' : r.status === 'completed').length === 0 && (
              <div className="text-center py-12">
                <GhostLogo size={40} className="mx-auto mb-3 opacity-30" />
                <p className="text-ghost-muted text-sm">No {tab} requests</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom nav */}
        <BottomNav active="home" role="student" />
      </div>
    </div>
  )
}

export function BottomNav({ active, role }) {
  const navigate = useNavigate()
  const base = role === 'student' ? '/student' : '/tutor'
  const tabs = role === 'student'
    ? [
        { id: 'home', label: 'Home', path: base },
        { id: 'post', label: 'Post', path: `${base}/post` },
        { id: 'profile', label: 'Profile', path: `${base}/profile` },
      ]
    : [
        { id: 'home', label: 'Board', path: base },
        { id: 'profile', label: 'Profile', path: `${base}/profile` },
      ]

  return (
    <div className="px-6 pb-8 pt-4 border-t border-ghost-border bg-ghost-bg mt-4">
      <div className="flex justify-around">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => navigate(t.path)}
            className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
              active === t.id ? 'text-ghost-accent' : 'text-ghost-muted'
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${active === t.id ? 'bg-ghost-accent' : 'bg-transparent'}`} />
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}
