import { useNavigate } from 'react-router-dom'
import { Ghost, ArrowRight, ShieldCheck, Star, Zap } from 'lucide-react'
import GhostLogo from '../components/GhostLogo'

const features = [
  { icon: Ghost, label: 'Stay anonymous', sub: 'No one knows who asked. No embarrassment.', color: 'bg-purple-50 text-purple-500' },
  { icon: ShieldCheck, label: 'Safe & verified', sub: 'Tutors are real students or credentialed teachers.', color: 'bg-blue-50 text-blue-500' },
  { icon: Zap, label: 'Instant pickup', sub: 'Post a request, tutors pick it up instantly.', color: 'bg-amber-50 text-amber-500' },
  { icon: Star, label: 'Earn rewards', sub: 'Tutors build reputation with every session.', color: 'bg-green-50 text-green-500' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh px-6">
        {/* Nav */}
        <div className="flex items-center justify-between pt-12 pb-8">
          <div className="flex items-center gap-2">
            <GhostLogo size={28} />
            <span className="text-ghost-text font-bold text-lg tracking-tight">GhostTutor</span>
          </div>
          <button
            onClick={() => navigate('/onboarding')}
            className="text-ghost-accent text-sm font-semibold bg-ghost-accent/10 px-4 py-1.5 rounded-full"
          >
            Sign in
          </button>
        </div>

        {/* Hero */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-8 text-center">
            <div className="relative w-28 h-28 mx-auto mb-6">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-400/30 to-indigo-400/20 blur-xl" />
              <div className="relative w-28 h-28 rounded-3xl bg-white border-2 border-ghost-border flex items-center justify-center card-shadow">
                <GhostLogo size={56} />
              </div>
            </div>
            <h1 className="text-ghost-text text-4xl font-bold tracking-tight leading-tight mb-3">
              Get help without<br />
              <span className="text-ghost-accent">the awkward part.</span>
            </h1>
            <p className="text-ghost-text-secondary text-base leading-relaxed max-w-xs mx-auto">
              Post anonymously, get matched with a tutor from your school district — no one needs to know.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {features.map(f => {
              const Icon = f.icon
              return (
                <div key={f.label} className="bg-white border border-ghost-border rounded-2xl p-4 card-shadow">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2.5 ${f.color}`}>
                    <Icon size={16} />
                  </div>
                  <div className="text-ghost-text font-semibold text-sm mb-0.5">{f.label}</div>
                  <div className="text-ghost-muted text-xs leading-snug">{f.sub}</div>
                </div>
              )
            })}
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="flex -space-x-2">
              {['bg-purple-400', 'bg-blue-400', 'bg-green-400', 'bg-amber-400'].map((c, i) => (
                <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                  {['A', 'J', 'M', 'S'][i]}
                </div>
              ))}
            </div>
            <p className="text-ghost-text-secondary text-xs"><span className="font-semibold text-ghost-text">240+ students</span> got help this week</p>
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
