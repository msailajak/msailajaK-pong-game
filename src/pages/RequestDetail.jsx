import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Clock, DollarSign, CheckCircle, Ghost } from 'lucide-react'
import { useApp } from '../store'

const rewardOptions = [
  { id: 'payment', label: 'Accept payment', sub: 'Earn cash for this session (15% platform fee)', icon: DollarSign, color: 'text-ghost-success' },
  { id: 'hours', label: 'Service hours only', sub: 'Log volunteer credit — always earn reputation points', icon: Clock, color: 'text-amber-400' },
]

export default function RequestDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { requests, setUser, user } = useApp()
  const req = requests.find(r => r.id === id)
  const [picked, setPicked] = useState(false)
  const [rewardChoice, setRewardChoice] = useState(req?.reward || 'payment')

  if (!req) return (
    <div className="mobile-container bg-ghost-bg flex items-center justify-center min-h-svh">
      <p className="text-ghost-muted">Request not found.</p>
    </div>
  )

  const handleAccept = () => {
    setUser(u => ({
      ...u,
      sessions: (u.sessions || 0) + 1,
      points: (u.points || 0) + 50,
    }))
    setPicked(true)
  }

  if (picked) {
    return (
      <div className="mobile-container bg-ghost-bg flex flex-col items-center justify-center min-h-svh px-6">
        <div className="w-20 h-20 rounded-full bg-ghost-accent/20 flex items-center justify-center mb-6 ghost-glow">
          <CheckCircle size={36} className="text-ghost-accent" />
        </div>
        <h2 className="text-ghost-text text-2xl font-bold text-center mb-2">Session picked!</h2>
        <p className="text-ghost-text-secondary text-sm text-center mb-2 leading-relaxed">
          You've been matched with the student. They'll receive an anonymous notification.
        </p>
        <p className="text-ghost-accent text-sm font-medium mb-8">+50 points earned</p>

        <div className="w-full bg-ghost-card border border-ghost-border rounded-2xl p-4 mb-6">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Subject', req.subject],
              ['Topic', req.topic],
              ['Reward', rewardChoice === 'payment' ? `$${req.amount}` : 'Service hours'],
              ['When', req.urgency],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="text-ghost-muted text-xs">{k}</div>
                <div className="text-ghost-text text-sm font-medium mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate('/tutor')}
          className="w-full bg-ghost-accent text-white py-4 rounded-2xl font-semibold ghost-glow"
        >
          Back to Board
        </button>
      </div>
    )
  }

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh">
        {/* Header */}
        <div className="px-6 pt-12 pb-6">
          <button onClick={() => navigate('/tutor')} className="flex items-center gap-2 text-ghost-muted mb-6">
            <ArrowLeft size={16} /> Back to board
          </button>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-ghost-accent/10 text-ghost-accent">
              {req.subject}
            </span>
            <span className="text-ghost-muted text-xs">{req.grade}</span>
            <span className="ml-auto text-ghost-muted text-xs flex items-center gap-1">
              <Clock size={11} /> {req.postedAt}
            </span>
          </div>

          <h1 className="text-ghost-text text-2xl font-bold tracking-tight mb-2">{req.topic}</h1>

          <div className="flex items-center gap-1 text-ghost-muted text-sm">
            <MapPin size={13} /> {req.district}, {req.state}
          </div>
        </div>

        <div className="flex-1 px-6 flex flex-col gap-4 overflow-y-auto">
          {/* Description */}
          <div className="bg-ghost-card border border-ghost-border rounded-2xl p-4">
            <p className="text-ghost-text-secondary text-xs font-medium uppercase tracking-wider mb-2">What they need</p>
            <p className="text-ghost-text text-sm leading-relaxed">{req.description}</p>
          </div>

          {/* Student offered reward */}
          <div className="bg-ghost-card border border-ghost-border rounded-2xl p-4">
            <p className="text-ghost-text-secondary text-xs font-medium uppercase tracking-wider mb-3">Student offered</p>
            <div className="flex items-center gap-3">
              {req.reward === 'payment' ? (
                <>
                  <div className="p-2.5 rounded-xl bg-ghost-success/10">
                    <DollarSign size={18} className="text-ghost-success" />
                  </div>
                  <div>
                    <div className="text-ghost-text font-semibold">${req.amount} payment</div>
                    <div className="text-ghost-muted text-xs mt-0.5">You receive ${(req.amount * 0.85).toFixed(2)} after platform fee</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-2.5 rounded-xl bg-amber-400/10">
                    <Clock size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-ghost-text font-semibold">Service hours</div>
                    <div className="text-ghost-muted text-xs mt-0.5">You earn volunteer credit + reputation points</div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Your reward choice */}
          <div>
            <p className="text-ghost-text-secondary text-xs font-medium uppercase tracking-wider mb-3">How you want to be rewarded</p>
            <div className="flex flex-col gap-2">
              {rewardOptions
                .filter(r => req.reward === 'payment' ? true : r.id === 'hours')
                .map(r => {
                  const Icon = r.icon
                  const sel = rewardChoice === r.id
                  return (
                    <button
                      key={r.id}
                      onClick={() => setRewardChoice(r.id)}
                      className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all ${
                        sel ? 'border-ghost-accent bg-ghost-accent/10' : 'border-ghost-border bg-ghost-card'
                      }`}
                    >
                      <div className={`p-2 rounded-xl ${sel ? 'bg-ghost-accent/20' : 'bg-ghost-border/60'}`}>
                        <Icon size={16} className={sel ? r.color : 'text-ghost-muted'} />
                      </div>
                      <div>
                        <div className={`font-semibold text-sm ${sel ? 'text-ghost-text' : 'text-ghost-text-secondary'}`}>{r.label}</div>
                        <div className="text-ghost-muted text-xs mt-0.5">{r.sub}</div>
                      </div>
                      {sel && <div className="ml-auto w-4 h-4 rounded-full bg-ghost-accent flex items-center justify-center"><div className="w-1.5 h-1.5 rounded-full bg-white" /></div>}
                    </button>
                  )
                })}
            </div>
          </div>

          {/* Points notice */}
          <div className="flex items-center gap-3 bg-ghost-accent/5 border border-ghost-accent/20 rounded-2xl p-4">
            <Ghost size={18} className="text-ghost-accent flex-shrink-0" />
            <p className="text-ghost-text-secondary text-xs leading-relaxed">
              You'll earn <span className="text-ghost-accent font-semibold">+50 reputation points</span> for accepting this session, regardless of reward type.
            </p>
          </div>
        </div>

        {/* Accept button */}
        <div className="px-6 py-6">
          <button
            onClick={handleAccept}
            className="w-full bg-ghost-accent text-white py-4 rounded-2xl font-semibold text-base ghost-glow hover:bg-ghost-accent-light transition-colors flex items-center justify-center gap-2"
          >
            Accept Session
          </button>
        </div>
      </div>
    </div>
  )
}
