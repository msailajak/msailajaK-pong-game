import { useNavigate } from 'react-router-dom'
import { Ghost, ArrowRight, ShieldCheck, Star, Zap } from 'lucide-react'
import GhostLogo from '../components/GhostLogo'

const features = [
  { icon: Ghost, label: 'Stay anonymous', sub: 'No one knows who asked. No embarrassment.' },
  { icon: ShieldCheck, label: 'Safe & verified', sub: 'Tutors are real students or credentialed teachers.' },
  { icon: Zap, label: 'Uber-style pickup', sub: 'Post a request, tutors pick it up instantly.' },
  { icon: Star, label: 'Earn reputation', sub: 'Tutors build a track record with every session.' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh px-6">
        {/* Nav */}
        <div className="flex items-center justify-between pt-12 pb-10">
          <div className="flex items-center gap-2">
            <GhostLogo size={28} />
            <span className="text-ghost-text font-semibold text-lg tracking-tight">GhostTutor</span>
          </div>
          <button
            onClick={() => navigate('/onboarding')}
            className="text-ghost-accent text-sm font-medium"
          >
            Sign in
          </button>
        </div>

        {/* Hero */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-10 text-center">
            <div className="w-24 h-24 rounded-3xl bg-ghost-accent/15 border border-ghost-accent/30 flex items-center justify-center mx-auto mb-6 ghost-glow">
              <GhostLogo size={52} />
            </div>
            <h1 className="text-ghost-text text-4xl font-bold tracking-tight leading-tight mb-3">
              Ask for help.<br />
              <span className="text-ghost-accent ghost-text-glow">Invisibly.</span>
            </h1>
            <p className="text-ghost-text-secondary text-base leading-relaxed max-w-xs mx-auto">
              Peer tutoring without the awkward part. Post a request, stay anonymous, get matched.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 mb-10">
            {features.map(f => {
              const Icon = f.icon
              return (
                <div key={f.label} className="bg-ghost-card border border-ghost-border rounded-2xl p-4">
                  <Icon size={18} className="text-ghost-accent mb-2" />
                  <div className="text-ghost-text font-semibold text-sm mb-1">{f.label}</div>
                  <div className="text-ghost-muted text-xs leading-snug">{f.sub}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="pb-12">
          <button
            onClick={() => navigate('/onboarding')}
            className="w-full bg-ghost-accent text-white py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 ghost-glow hover:bg-ghost-accent-light transition-colors mb-3"
          >
            Get Started Free <ArrowRight size={18} />
          </button>
          <p className="text-ghost-muted text-xs text-center">
            For students, tutors & teachers · Grades 6–12
          </p>
        </div>
      </div>
    </div>
  )
}
