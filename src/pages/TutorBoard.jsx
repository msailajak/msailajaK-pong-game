import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ghost, DollarSign, Clock, MapPin, Filter, Star, ChevronRight } from 'lucide-react'
import GhostLogo from '../components/GhostLogo'
import { useApp, SUBJECTS } from '../store'
import { BottomNav } from './StudentHome'

const subjectColors = {
  Chemistry: 'text-emerald-400 bg-emerald-400/10',
  Mathematics: 'text-blue-400 bg-blue-400/10',
  Physics: 'text-purple-400 bg-purple-400/10',
  Biology: 'text-green-400 bg-green-400/10',
  English: 'text-rose-400 bg-rose-400/10',
  default: 'text-ghost-accent bg-ghost-accent/10',
}

export default function TutorBoard() {
  const navigate = useNavigate()
  const { user, requests } = useApp()
  const [filter, setFilter] = useState('All')
  const [showFilter, setShowFilter] = useState(false)

  const filtered = filter === 'All' ? requests : requests.filter(r => r.subject === filter)

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh">
        {/* Header */}
        <div className="px-6 pt-12 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <GhostLogo size={24} />
              <span className="text-ghost-text font-semibold tracking-tight">GhostTutor</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilter(s => !s)}
                className={`p-2.5 rounded-xl border transition-colors ${showFilter ? 'border-ghost-accent bg-ghost-accent/10' : 'border-ghost-border bg-ghost-card'}`}
              >
                <Filter size={16} className={showFilter ? 'text-ghost-accent' : 'text-ghost-muted'} />
              </button>
              <div className="w-9 h-9 rounded-full bg-ghost-accent/20 border border-ghost-accent/30 flex items-center justify-center">
                <Ghost size={16} className="text-ghost-accent" />
              </div>
            </div>
          </div>

          <h1 className="text-ghost-text text-2xl font-bold tracking-tight mb-0.5">Open Requests</h1>
          <p className="text-ghost-text-secondary text-sm">{filtered.length} students need help right now</p>
        </div>

        {/* Subject filter pills */}
        {showFilter && (
          <div className="px-6 pb-4">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {['All', ...SUBJECTS.slice(0, 8)].map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    filter === s
                      ? 'bg-ghost-accent border-ghost-accent text-white'
                      : 'bg-ghost-card border-ghost-border text-ghost-muted'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tutor stats strip */}
        <div className="px-6 mb-4">
          <div className="flex gap-3">
            {[
              { label: 'Sessions', value: user?.sessions || 0 },
              { label: 'Points', value: user?.points || 0 },
              { label: 'Rating', value: '—' },
            ].map(s => (
              <div key={s.label} className="flex-1 bg-ghost-card border border-ghost-border rounded-xl p-3 text-center">
                <div className="text-ghost-text font-bold text-base">{s.value}</div>
                <div className="text-ghost-muted text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Request cards */}
        <div className="flex-1 px-6 pb-4 flex flex-col gap-3 overflow-y-auto">
          {filtered.map(req => {
            const colorClass = subjectColors[req.subject] || subjectColors.default
            return (
              <button
                key={req.id}
                onClick={() => navigate(`/tutor/request/${req.id}`)}
                className="w-full bg-ghost-card border border-ghost-border rounded-2xl p-4 text-left hover:border-ghost-accent/40 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colorClass}`}>
                      {req.subject}
                    </span>
                    <span className="text-ghost-muted text-xs">{req.grade}</span>
                  </div>
                  <ChevronRight size={16} className="text-ghost-muted group-hover:text-ghost-accent transition-colors mt-0.5" />
                </div>

                <div className="text-ghost-text font-semibold text-sm mb-1">{req.topic}</div>
                <div className="text-ghost-text-secondary text-xs leading-relaxed line-clamp-2 mb-3">
                  {req.description}
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1 text-ghost-muted text-xs">
                    <MapPin size={11} />
                    {req.district}
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    {req.reward === 'payment' ? (
                      <>
                        <DollarSign size={11} className="text-ghost-success" />
                        <span className="text-ghost-success font-medium">${req.amount}</span>
                      </>
                    ) : (
                      <>
                        <Clock size={11} className="text-amber-400" />
                        <span className="text-amber-400 font-medium">Service hours</span>
                      </>
                    )}
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-ghost-muted text-xs">
                    <Clock size={11} />
                    {req.postedAt}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <BottomNav active="home" role="tutor" />
      </div>
    </div>
  )
}
