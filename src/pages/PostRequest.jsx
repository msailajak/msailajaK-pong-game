import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronDown, DollarSign, Clock, CheckCircle } from 'lucide-react'
import { useApp, SUBJECTS, STATES, GRADES } from '../store'

const urgencies = ['Today', 'Tomorrow', 'This week']
const rewards = [
  { id: 'payment', label: 'Pay for session', icon: DollarSign, sub: 'Set your own amount', color: 'text-ghost-success' },
  { id: 'hours', label: 'Service hours', icon: Clock, sub: 'Tutor earns volunteer credit', color: 'text-amber-400' },
]

export default function PostRequest() {
  const navigate = useNavigate()
  const { addRequest } = useApp()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    subject: '', topic: '', grade: '', state: '', district: '',
    urgency: 'Today', reward: '', amount: '', description: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const canStep1 = form.subject && form.topic && form.grade
  const canStep2 = form.state && form.district && form.urgency
  const canStep3 = form.reward && (form.reward === 'hours' || form.amount)

  const handleSubmit = () => {
    addRequest({
      ...form,
      amount: form.reward === 'payment' ? Number(form.amount) : null,
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mobile-container bg-ghost-bg flex flex-col items-center justify-center min-h-svh px-6">
        <div className="w-20 h-20 rounded-full bg-ghost-accent/20 flex items-center justify-center mb-6 ghost-glow">
          <CheckCircle size={36} className="text-ghost-accent" />
        </div>
        <h2 className="text-ghost-text text-2xl font-bold text-center mb-2">Request posted!</h2>
        <p className="text-ghost-text-secondary text-sm text-center mb-8 leading-relaxed">
          Your request is anonymous. A tutor will pick it up — you'll get notified when they do.
        </p>
        <button
          onClick={() => navigate('/student')}
          className="w-full bg-ghost-accent text-white py-4 rounded-2xl font-semibold ghost-glow"
        >
          Back to Home
        </button>
      </div>
    )
  }

  return (
    <div className="mobile-container bg-ghost-bg">
      <div className="flex flex-col min-h-svh px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => step > 1 ? setStep(s => s - 1) : navigate('/student')}
            className="text-ghost-muted text-sm">← Back</button>
          <div className="flex-1 flex gap-1.5">
            {[1, 2, 3].map(i => (
              <div key={i} className={`flex-1 h-1 rounded-full transition-colors ${i <= step ? 'bg-ghost-accent' : 'bg-ghost-border'}`} />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="flex flex-col flex-1">
            <h1 className="text-ghost-text text-2xl font-bold tracking-tight mb-1">What do you need help with?</h1>
            <p className="text-ghost-text-secondary text-sm mb-7">Be specific — better matches, faster help.</p>

            <div className="flex flex-col gap-4 flex-1">
              <SelectField label="Subject" value={form.subject} onChange={v => set('subject', v)} options={SUBJECTS} placeholder="Pick a subject" />
              <div>
                <label className="label-style">Topic</label>
                <input
                  type="text"
                  placeholder="e.g. Stoichiometry, Related Rates..."
                  value={form.topic}
                  onChange={e => set('topic', e.target.value)}
                  className="input-style"
                />
              </div>
              <SelectField label="Your Grade" value={form.grade} onChange={v => set('grade', v)} options={GRADES} placeholder="Select grade" />
              <div>
                <label className="label-style">Describe what you need</label>
                <textarea
                  rows={3}
                  placeholder="More detail = better tutor match. What specifically is confusing you?"
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  className="input-style resize-none"
                />
              </div>
            </div>

            <button onClick={() => setStep(2)} disabled={!canStep1} className={`mt-6 cta-btn ${canStep1 ? 'cta-active' : 'cta-disabled'}`}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col flex-1">
            <h1 className="text-ghost-text text-2xl font-bold tracking-tight mb-1">Where are you located?</h1>
            <p className="text-ghost-text-secondary text-sm mb-7">Tutors in your district know your curriculum.</p>

            <div className="flex flex-col gap-4 flex-1">
              <SelectField label="State" value={form.state} onChange={v => set('state', v)} options={STATES} placeholder="Select state" />
              <div>
                <label className="label-style">School District</label>
                <input
                  type="text"
                  placeholder="e.g. Austin ISD, Dallas ISD..."
                  value={form.district}
                  onChange={e => set('district', e.target.value)}
                  className="input-style"
                />
              </div>
              <div>
                <label className="label-style">When do you need help?</label>
                <div className="flex gap-2 mt-1">
                  {urgencies.map(u => (
                    <button
                      key={u}
                      onClick={() => set('urgency', u)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                        form.urgency === u
                          ? 'bg-ghost-accent/20 border-ghost-accent/50 text-ghost-accent'
                          : 'bg-ghost-card border-ghost-border text-ghost-muted'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button onClick={() => setStep(3)} disabled={!canStep2} className={`mt-6 cta-btn ${canStep2 ? 'cta-active' : 'cta-disabled'}`}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col flex-1">
            <h1 className="text-ghost-text text-2xl font-bold tracking-tight mb-1">How do you want to reward?</h1>
            <p className="text-ghost-text-secondary text-sm mb-7">Tutors earn reputation points either way.</p>

            <div className="flex flex-col gap-3 flex-1">
              {rewards.map(r => {
                const Icon = r.icon
                const sel = form.reward === r.id
                return (
                  <button
                    key={r.id}
                    onClick={() => set('reward', r.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all ${
                      sel ? 'border-ghost-accent bg-ghost-accent/10' : 'border-ghost-border bg-ghost-card'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${sel ? 'bg-ghost-accent/20' : 'bg-ghost-border/60'}`}>
                      <Icon size={20} className={sel ? r.color : 'text-ghost-muted'} />
                    </div>
                    <div>
                      <div className={`font-semibold text-sm ${sel ? 'text-ghost-text' : 'text-ghost-text-secondary'}`}>{r.label}</div>
                      <div className="text-ghost-muted text-xs mt-0.5">{r.sub}</div>
                    </div>
                    {sel && <div className="ml-auto w-5 h-5 rounded-full bg-ghost-accent flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-white" /></div>}
                  </button>
                )
              })}

              {form.reward === 'payment' && (
                <div className="mt-1">
                  <label className="label-style">Session amount (USD)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ghost-muted">$</span>
                    <input
                      type="number"
                      placeholder="e.g. 15"
                      value={form.amount}
                      onChange={e => set('amount', e.target.value)}
                      className="input-style pl-8"
                      min="5"
                      max="200"
                    />
                  </div>
                  <p className="text-ghost-muted text-xs mt-1.5">GhostTutor takes 15%. You pay ${form.amount ? (form.amount * 1.15).toFixed(2) : '—'} total.</p>
                </div>
              )}

              <div className="bg-ghost-card border border-ghost-border rounded-2xl p-4 mt-2">
                <p className="text-ghost-text-secondary text-xs font-medium mb-2">Your request summary</p>
                <div className="grid grid-cols-2 gap-y-1.5">
                  {[
                    ['Subject', form.subject || '—'],
                    ['Topic', form.topic || '—'],
                    ['Grade', form.grade || '—'],
                    ['Location', form.district ? `${form.district}, ${form.state}` : '—'],
                    ['When', form.urgency],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div className="text-ghost-muted text-xs">{k}</div>
                      <div className="text-ghost-text text-xs font-medium">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button onClick={handleSubmit} disabled={!canStep3} className={`mt-6 cta-btn ${canStep3 ? 'cta-active' : 'cta-disabled'}`}>
              Post Request <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function SelectField({ label, value, onChange, options, placeholder }) {
  return (
    <div>
      <label className="label-style">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="input-style appearance-none pr-10 cursor-pointer"
        >
          <option value="">{placeholder}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-ghost-muted pointer-events-none" />
      </div>
    </div>
  )
}
