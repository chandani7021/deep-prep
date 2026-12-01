import { useState } from 'react'
import { TRACKS } from '../data/content.js'
import { AREAS, CURRICULUM, ROLES, areaHours, modulesFor, orderTracks, planLoad } from '../data/curriculum.js'
import { PATTERNS } from '../data/problems.js'
import { celebrate, dayKey, useStore } from '../store.jsx'

const HOURS = [
  [5, '~45 min a day', 'Lightest. Fine for a slow, steady start.'],
  [8, '~1 h a day', 'Alongside a busy job.'],
  [12, '~1.5 h a day', 'A good default with a job.'],
  [16, '~2 h a day', 'Serious, still sustainable.'],
  [22, '~3 h weekdays + weekends', 'Intense.'],
  [30, 'Full-time prep', 'If you are between jobs.'],
]

const UNSURE = { id: 'unsure', name: 'I’m not sure yet', path: ['dsa', 'fund', 'career'], language: 'python', note: 'Start with coding problems: almost every software interview has them. Add more later.' }

/**
 * Guided start: four plain questions, one per screen, then a summary with the very first step.
 * Built for people who feel overwhelmed: the defaults are one area at a time, own pace, calm view.
 */
export default function Start({ go }) {
  const { state, act } = useStore()
  const p = state.profile
  const [step, setStep] = useState(0)
  const [roleId, setRoleId] = useState(p.role || '')
  const role = roleId === 'unsure' ? UNSURE : ROLES.find((r) => r.id === roleId)
  const [scope, setScope] = useState('one') // one | few | all-seq | all-mixed
  const [picked, setPicked] = useState([])
  const [pace, setPace] = useState('self')
  const [days, setDays] = useState(90)
  const [hours, setHours] = useState(p.weeklyHours && p.weeklyHours <= 30 ? p.weeklyHours : 12)
  const [calm, setCalm] = useState(true)
  const [focus, setFocus] = useState(1)

  const rolePath = role ? role.path : ['dsa']
  const tracks = scope === 'one' ? (picked.length ? picked.slice(0, 1) : rolePath.slice(0, 1))
    : scope === 'few' ? (picked.length ? orderTracks(picked).slice(0, 3) : rolePath.slice(0, 3))
    : rolePath
  const sequence = scope !== 'all-mixed'
  const k = scope === 'one' ? 1 : Math.min(focus, tracks.length)
  const load = planLoad({ tracks, weeklyHours: hours, order: sequence ? 'sequence' : 'mixed', planDays: days, focus: k })
  const weeksFor = (t) => Math.max(1, Math.round(areaHours(t) / Math.max(1, hours / (sequence ? k : tracks.length))))

  const finish = () => {
    act((s) => {
      Object.assign(s.profile, {
        role: role && role.id !== 'unsure' ? role.id : '',
        language: role?.language || s.profile.language,
        tracks: [...tracks],
        order: sequence ? 'sequence' : 'mixed',
        focus: k,
        pace,
        planDays: pace === 'self' ? load.recommendedDays : days,
        weeklyHours: hours,
        calm,
        planSet: true,
        startDate: dayKey(),
      })
    })
    celebrate(true)
    go('today')
  }

  const first = tracks[0]
  const firstModule = modulesFor(first)[0]
  const firstProblem = first === 'dsa' ? PATTERNS.find((pt) => pt.id === firstModule.patterns?.[0])?.problems[0]?.[1] : null

  const togglePick = (id, max) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : max === 1 ? [id] : cur.length >= max ? cur : [...cur, id]))
  const next = () => setStep((s) => s + 1)
  const back = () => setStep((s) => Math.max(0, s - 1))

  return (
    <div className="page" style={{ maxWidth: 820 }}>
      <div>
        <p className="small dim">Guided start · step {Math.min(step + 1, 5)} of 5</p>
        <div className="day-bar" aria-hidden="true"><span style={{ width: `${((step + 1) / 5) * 100}%` }} /></div>
      </div>

      {step === 0 && (
        <section className="panel wizard">
          <h1>What are you preparing for?</h1>
          <p className="muted">Pick the closest. You can change it any time.</p>
          <div className="area-grid">
            {[...ROLES, UNSURE].map((r) => (
              <button key={r.id} type="button" className={`role-card ${roleId === r.id ? 'on' : ''}`} aria-pressed={roleId === r.id} onClick={() => { setRoleId(r.id); setPicked([]) }}>
                <strong>{r.name}</strong>
                <span className="small dim">{r.note}</span>
              </button>
            ))}
          </div>
          <div className="row"><button className="btn primary" disabled={!roleId} onClick={next}>Next</button></div>
        </section>
      )}

      {step === 1 && (
        <section className="panel wizard">
          <h1>How much do you want to take on?</h1>
          <p className="muted">Less is more. Starting with one area and finishing it feels much better than juggling five.</p>
          <div className="choice-list">
            {[
              ['one', 'Just one area', 'Focus on a single thing. Recommended if you feel overwhelmed or are unsure.'],
              ['few', '2–3 areas', 'A short path. Next, choose whether to do them one after another or at the same time.'],
              ['all-seq', `Everything for ${role?.name || 'my role'}, as a path`, rolePath.map((t) => TRACKS[t].name).join(' → ')],
              ['all-mixed', 'Everything, mixed each week', 'Several areas every week. Best if you are experienced and have a fixed interview date.'],
            ].map(([id, title, sub]) => (
              <button key={id} type="button" className={`choice ${scope === id ? 'on' : ''}`} aria-pressed={scope === id} onClick={() => { setScope(id); setPicked([]) }}>
                <strong>{title}</strong><span className="small muted">{sub}</span>
              </button>
            ))}
          </div>
          {(scope === 'one' || scope === 'few') && (
            <div>
              <span className="label">{scope === 'one' ? 'Which area?' : 'Which areas? (up to 3)'} <span className="dim">Suggested for you is marked ★</span></span>
              <div className="area-grid">
                {AREAS.map((a) => {
                  const on = (picked.length ? picked : scope === 'one' ? rolePath.slice(0, 1) : rolePath.slice(0, 3)).includes(a.id)
                  return (
                    <button key={a.id} type="button" className={`choice small-choice ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => togglePick(a.id, scope === 'one' ? 1 : 3)}>
                      <strong style={{ color: TRACKS[a.id].color }}>{rolePath.includes(a.id) ? '★ ' : ''}{a.name}</strong>
                      <span className="small muted">{a.blurb}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
          {(scope === 'few' || scope === 'all-seq') && (
            <div>
              <span className="label">How many at the same time?</span>
              <div className="seg" role="group" aria-label="Areas at a time">
                {[1, 2, 3].map((n) => <button key={n} aria-pressed={focus === n} onClick={() => setFocus(n)}>{n === 1 ? 'One after another' : `${n} at a time`}</button>)}
              </div>
              <p className="small dim" style={{ marginTop: 6 }}>One after another is the calmest. 2 at a time is a good balance, for example DSA alongside your language. You can change this later without losing progress.</p>
            </div>
          )}
          <div className="row"><button className="btn" onClick={back}>Back</button><button className="btn primary" onClick={next}>Next</button></div>
        </section>
      )}

      {step === 2 && (
        <section className="panel wizard">
          <h1>Do you have a deadline?</h1>
          <div className="choice-list">
            <button type="button" className={`choice ${pace === 'self' ? 'on' : ''}`} aria-pressed={pace === 'self'} onClick={() => setPace('self')}>
              <strong>No, I’ll go at my own pace</strong>
              <span className="small muted">You move to the next topic only when you say you are ready. If something is hard, stay on it as long as you need. Recommended for most people.</span>
            </button>
            <button type="button" className={`choice ${pace === 'calendar' ? 'on' : ''}`} aria-pressed={pace === 'calendar'} onClick={() => setPace('calendar')}>
              <strong>Yes, I have an interview date</strong>
              <span className="small muted">The plan fits into a fixed number of days, and tells you if it is too much.</span>
            </button>
          </div>
          {pace === 'calendar' && (
            <label className="row" style={{ gap: 8 }}>
              <span>Days until the interview</span>
              <input className="input" type="number" min="14" max="365" style={{ width: 100 }} value={days} onChange={(e) => setDays(Number(e.target.value) || 90)} />
            </label>
          )}
          <div className="row"><button className="btn" onClick={back}>Back</button><button className="btn primary" onClick={next}>Next</button></div>
        </section>
      )}

      {step === 3 && (
        <section className="panel wizard">
          <h1>How much time can you give it?</h1>
          <p className="muted">Be honest; a plan you can keep beats an ambitious one you drop. You can change this later.</p>
          <div className="choice-list">
            {HOURS.map(([h, title, sub]) => (
              <button key={h} type="button" className={`choice ${hours === h ? 'on' : ''}`} aria-pressed={hours === h} onClick={() => setHours(h)}>
                <strong>{title} <span className="dim small">({h} h/week)</span></strong><span className="small muted">{sub}</span>
              </button>
            ))}
          </div>
          <div className="row"><button className="btn" onClick={back}>Back</button><button className="btn primary" onClick={next}>See my plan</button></div>
        </section>
      )}

      {step === 4 && (
        <section className="panel wizard">
          <h1>Your plan</h1>
          <ol className="path-order">
            {tracks.map((t, i) => (
              <li key={t}>
                <span style={{ color: TRACKS[t].color, fontWeight: 700, flex: 1 }}>{sequence ? `${i + 1}. ` : ''}{TRACKS[t].name}</span>
                <span className="small dim">{modulesFor(t).length} modules · about {weeksFor(t)} week{weeksFor(t) === 1 ? '' : 's'}</span>
              </li>
            ))}
          </ol>
          <p className="small">
            {!sequence ? 'All areas each week. ' : k > 1 ? `${k} areas at a time, in this order. ` : 'One area at a time, in this order. '}
            {pace === 'self'
              ? `At ${hours} h/week this takes about ${Math.ceil(load.neededDays / 7)} weeks, but there is no deadline: take longer on anything that is hard.`
              : load.status === 'fits' ? `It fits in your ${days} days at ${hours} h/week.` : `Heads up: at ${hours} h/week this needs about ${load.neededDays} days, more than your ${days}. Consider fewer areas or more time.`}
          </p>
          <div className="first-step">
            <span className="small dim">Your very first step</span>
            <strong>{firstModule.title}</strong>
            <span className="small">{first === 'dsa' ? `Learn the idea of hash maps and two pointers (20 minutes), then solve “${firstProblem}”. That’s it for day one.` : `${Array.isArray(firstModule.topics[0]) ? firstModule.topics[0][1] : firstModule.topics[0]}. Spend 45 minutes on just this.`}</span>
          </div>
          <label className="row small" style={{ gap: 8 }}>
            <input type="checkbox" checked={calm} onChange={(e) => setCalm(e.target.checked)} /> Calm view: show only what I need today (recommended)
          </label>
          <p className="small dim">Your existing progress (solved problems, notes, XP) is kept.</p>
          <div className="row"><button className="btn" onClick={back}>Back</button><button className="btn primary" onClick={finish}>Start my plan</button></div>
        </section>
      )}
    </div>
  )
}
