import { useState } from 'react'
import { TRACKS } from '../data/content.js'
import { AREAS, CURRICULUM, MAX_DAYS, MIN_DAYS, PLAN_PRESETS, ROLES, WEEKLY_HOURS_OPTIONS, RECOMMENDED_ORDER, areaHours, clampDays, isModuleDone, modulesFor, orderTracks, planLoad, whenLabel } from '../data/curriculum.js'
import { LANGUAGES } from '../data/areas-extra.js'
import PlanLoad from '../components/PlanLoad.jsx'
import { addDays, celebrate, planPosition, prettyDate, useStore } from '../store.jsx'
import { Check, Ring } from '../components/ui.jsx'
import { ModuleBody, ModuleDoneButton, TopicCount } from '../components/Modules.jsx'

export default function Roadmap({ go }) {
  const { state } = useStore()
  const pos = planPosition(state.profile, state)
  if (pos.pace === 'self') {
    return (
      <div className="page">
        <div className="row">
          <div style={{ flex: 1, minWidth: 240 }}>
            <h1>Your path, at your own pace</h1>
            <p className="muted">No deadline. Work through one module at a time and mark it done when you are comfortable; the next one then becomes current. If something is hard, stay on it as long as you need.</p>
          </div>
          <Ring value={pos.done / Math.max(1, pos.total)} size={76} label={`${pos.done}/${pos.total}`} />
        </div>
        <PlanSetup go={go} />
        <PathView pos={pos} />
      </div>
    )
  }
  return <CalendarRoadmap pos={pos} go={go} />
}

/**
 * "How many areas at a time": 1, 2, 3 (a path, done in that many lanes) or All (every area each week).
 * Changes apply to the running plan: progress, done modules and the start date are kept.
 */
export function FocusControl() {
  const { state, act, toast } = useStore()
  const p = state.profile
  const value = p.order === 'sequence' ? Math.max(1, Math.min(3, Number(p.focus) || 1)) : 'all'
  const set = (v) => {
    act((s) => {
      if (v === 'all') { s.profile.order = 'mixed'; return }
      if (s.profile.order !== 'sequence') s.profile.tracks = orderTracks(s.profile.tracks)
      s.profile.order = 'sequence'
      s.profile.focus = v
    })
    toast(v === 'all' ? 'Now working on every area each week' : `Now working on ${v} area${v === 1 ? '' : 's'} at a time. Your progress is kept.`)
  }
  return (
    <div className="seg" role="group" aria-label="Areas at a time">
      {[1, 2, 3].map((n) => <button key={n} aria-pressed={value === n} onClick={() => set(n)} disabled={n > p.tracks.length}>{n} at a time</button>)}
      <button aria-pressed={value === 'all'} onClick={() => set('all')}>All</button>
    </div>
  )
}

/** Areas in order, each with its modules: done, current, or up next. */
function PathView({ pos }) {
  const { state, act, toast } = useStore()
  // Start an upcoming area now: it moves up to sit right after the areas you are on,
  // and you work on one more area at a time (up to 3; at 3 it takes the last slot).
  const startNow = (t) => act((s) => {
    const order = s.profile.tracks.filter((x) => x !== t)
    const lastActive = Math.max(...pos.active.map((a) => order.indexOf(a)), -1)
    const focus = Math.max(1, Math.min(3, Number(s.profile.focus) || 1))
    const at = focus < 3 ? lastActive + 1 : Math.max(0, order.indexOf(pos.active[pos.active.length - 1]))
    s.profile.tracks = [...order.slice(0, at), t, ...order.slice(at)]
    if (focus < 3) s.profile.focus = focus + 1
    s.profile.order = 'sequence'
  })
  // Pause an active area: it moves to just after the other active areas, and you work on one fewer.
  const pause = (t) => act((s) => {
    const others = pos.active.filter((a) => a !== t)
    const order = s.profile.tracks.filter((x) => x !== t)
    const lastOther = Math.max(...others.map((a) => order.indexOf(a)), -1)
    s.profile.tracks = [...order.slice(0, lastOther + 1), t, ...order.slice(lastOther + 1)]
    s.profile.focus = Math.max(1, (Number(s.profile.focus) || 1) - 1)
  })
  const weekly = state.profile.weeklyHours || 22
  const stretch = !!state.profile.dsaStretch
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>{!pos.sequence ? 'Your areas' : pos.focus > 1 ? `Your path, ${pos.focus} areas at a time` : 'Your path, one area at a time'}</h2>
          <p className="muted small">{pos.sequence ? `You work on the area${pos.active.length > 1 ? 's' : ''} marked “Now”. When one is done, the next in line starts. Change how many you take on at once any time; your progress is kept.` : 'You work on every area in parallel, one module each.'}</p>
        </div>
        <FocusControl />
      </div>
      <ol className="path">
        {pos.tracks.map((t, i) => {
          const mods = modulesFor(t, stretch)
          const doneN = mods.filter((m) => isModuleDone(state, t, m)).length
          const now = pos.active.includes(t)
          const finished = doneN === mods.length
          const weeks = Math.max(1, Math.round(areaHours(t, stretch) / Math.max(1, weekly / (pos.sequence ? Math.min(pos.focus || 1, pos.tracks.length) : pos.tracks.length))))
          return (
            <li key={t} className={`stage ${now ? 'now' : ''} ${finished ? 'finished' : ''}`}>
              <details open={now}>
                <summary>
                  <span className="stage-n">{finished ? '✓' : i + 1}</span>
                  <span style={{ flex: 1 }}>
                    <strong style={{ color: TRACKS[t].color }}>{TRACKS[t].name}</strong>
                    <span className="small dim"> · {doneN}/{mods.length} modules · about {weeks} week{weeks === 1 ? '' : 's'} at {weekly} h/week</span>
                  </span>
                  {now && <span className="chip must">Now</span>}
                  {finished && <span className="chip easy">Done</span>}
                  {pos.sequence && !now && !finished && <button type="button" className="btn sm" onClick={(e) => { e.preventDefault(); startNow(t); toast(`Started ${TRACKS[t].name} now`) }}>Work on this now</button>}
                  {pos.sequence && now && pos.active.length > 1 && <button type="button" className="btn sm ghost" onClick={(e) => { e.preventDefault(); pause(t); toast(`Paused ${TRACKS[t].name}; it is next in line`) }}>Pause</button>}
                </summary>
                <div className="stage-mods">
                  {mods.map((m) => {
                    const st = whenLabel(pos, t, m.id)
                    return (
                      <details key={m.id} className={`module ${st === 'Current' ? 'current' : ''}`} open={st === 'Current'}>
                        <summary>
                          <span className="module-n">{isModuleDone(state, t, m) ? '✓' : '·'}</span>
                          <span className="module-title">{m.title}</span>
                          <TopicCount module={m} track={t} />
                          <span className="small dim">{st} · ~{m.hours} h</span>
                        </summary>
                        <ModuleBody m={m} track={t} />
                        <div className="row" style={{ paddingLeft: 38, marginTop: 6 }}><ModuleDoneButton module={m} track={t} /></div>
                      </details>
                    )
                  })}
                </div>
              </details>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function CalendarRoadmap({ pos, go }) {
  const { state, act } = useStore()
  const { plan } = pos
  // Areas that have work in a given week (all of them when mixed; one block at a time in a path).
  const keysOf = (n) => plan.tracks.filter((k) => (plan.weeks[n - 1]?.items[k] || []).length)
  const weekDone = (n) => keysOf(n).filter((k) => state.weeks[n]?.goals?.[k]).length
  const total = plan.weeks.reduce((a, w) => a + weekDone(w.n), 0)
  const slots = plan.weeks.reduce((a, w) => a + keysOf(w.n).length, 0)

  const toggle = (n, k) => {
    const was = !!state.weeks[n]?.goals?.[k]
    const allAfter = !was && keysOf(n).every((x) => x === k || state.weeks[n]?.goals?.[x])
    act((s) => {
      const w = (s.weeks[n] ||= { goals: {}, reflection: '' })
      w.goals[k] = !was
    }, { xp: (was ? -25 : 25) + (allAfter ? 75 : 0), reason: was ? '' : allAfter ? `Week ${n} complete` : `Week ${n} goal` })
    if (!was) celebrate(allAfter)
  }

  return (
    <div className="page">
      <div className="row">
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1>Your {plan.days}-day roadmap</h1>
          <p className="muted">{plan.totalWeeks} weeks · {prettyDate(state.profile.startDate)} → {prettyDate(addDays(state.profile.startDate, plan.days - 1), { month: 'short', day: 'numeric', year: 'numeric' })}. Open a week’s area for topics, practice and resources; tick it when the week’s goal is done. Finishing every area in a week earns a bonus.</p>
        </div>
        <Ring value={total / Math.max(1, slots)} size={76} />
      </div>

      <PlanSetup go={go} />

      {pos.sequence && <PathView pos={pos} />}

      <div className="month-tabs">
        {plan.phases.map((ph) => (
          <section key={ph.n} className={`month ${pos.phase === ph.n ? 'current' : ''}`}>
            <div className="row"><h3 style={{ flex: 1 }}>{plan.phases.length > 1 ? `Phase ${ph.n}: ` : ''}{ph.name}</h3><span className="small dim">Days {ph.fromDay}–{ph.toDay}</span></div>
            <ul>
              {ph.goals.map((g) => (
                <li key={g.track}><span style={{ color: TRACKS[g.track].color, fontWeight: 600 }}>{TRACKS[g.track].name}:</span> {g.count === 1 ? g.from : `${g.from} → ${g.to}`}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="panel flush">
        {plan.weeks.map((w) => {
          const start = addDays(state.profile.startDate, (w.n - 1) * 7)
          const isCur = w.n === pos.week
          return (
            <div key={w.n} className={`week ${isCur ? 'current' : ''} ${w.n < pos.week ? 'past' : ''}`} id={`week-${w.n}`}>
              <div>
                <div className="week-n">{w.n}</div>
                <div className="small dim">{prettyDate(start)}</div>
                <div className="small muted" style={{ marginTop: 4 }}>{weekDone(w.n)}/{keysOf(w.n).length}</div>
                {w.review && <div className="small" style={{ color: 'var(--glow)', marginTop: 4 }}>Review</div>}
              </div>
              <div>
                <div className="week-goals">
                  {keysOf(w.n).map((k) => {
                    const on = !!state.weeks[w.n]?.goals?.[k]
                    const items = w.items[k] || []
                    return (
                      <details key={k} className={`week-track ${on ? 'on' : ''}`} open={isCur && !on}>
                        <summary>
                          <span role="checkbox" aria-checked={on} tabIndex={0} aria-label={`Mark week ${w.n} ${TRACKS[k].name} done`}
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(w.n, k) }}
                            onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); toggle(w.n, k) } }}>
                            <Check on={on} small />
                          </span>
                          <div style={{ flex: 1 }}>
                            <div className="small" style={{ color: TRACKS[k].color, fontWeight: 600 }}>{TRACKS[k].name}</div>
                            <div className="ci-text">
                              {items.map((x) => `${x.module.title}${x.parts > 1 ? ` (part ${x.part} of ${x.parts})` : ''}`).join(' + ')}
                            </div>
                          </div>
                          <span className="small dim">details</span>
                        </summary>
                        {items.map((x) => (
                          <div key={x.module.id}>
                            {items.length > 1 && <p className="small" style={{ fontWeight: 600, padding: '10px 0 0 32px' }}>{x.module.title}</p>}
                            {x.parts > 1 && <p className="small muted" style={{ padding: '8px 0 0 32px' }}>{x.part === 1 ? 'Start this module; it continues next week.' : x.part === x.parts ? 'Finish this module and do the practice.' : 'Keep going: more problems and depth.'}</p>}
                            <ModuleBody m={x.module} track={x.module.id.endsWith('-review') ? undefined : k} />
                          </div>
                        ))}
                      </details>
                    )
                  })}
                </div>
                {(isCur || w.n < pos.week || state.weeks[w.n]?.reflection) && (
                  <textarea className="textarea" style={{ marginTop: 10, minHeight: 56 }} key={`r-${w.n}`}
                    placeholder="Weekly review: what went well, what’s weak, what changes next week?"
                    defaultValue={state.weeks[w.n]?.reflection || ''} aria-label={`Week ${w.n} review`}
                    onBlur={(e) => act((s) => { (s.weeks[w.n] ||= { goals: {}, reflection: '' }).reflection = e.target.value })} />
                )}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}

function PlanSetup({ go }) {
  const { state, act, toast } = useStore()
  const p = state.profile
  const [custom, setCustom] = useState(String(p.planDays))
  const setDays = (n) => {
    const d = clampDays(n)
    setCustom(String(d))
    if (d !== p.planDays) act((s) => { s.profile.planDays = d })
  }
  const toggleArea = (id) => {
    const on = p.tracks.includes(id)
    if (on && p.tracks.length === 1) { toast('Keep at least one area in your plan'); return }
    act((s) => {
      if (on) { s.profile.tracks = s.profile.tracks.filter((t) => t !== id); return }
      // In a path, a new area goes where the recommended order puts it; your own order is kept otherwise.
      const rank = (t) => RECOMMENDED_ORDER.indexOf(t)
      const at = s.profile.tracks.findIndex((t) => rank(t) > rank(id))
      s.profile.tracks = s.profile.order === 'sequence' && at >= 0 ? [...s.profile.tracks.slice(0, at), id, ...s.profile.tracks.slice(at)] : [...s.profile.tracks, id]
    })
  }
  const move = (i, dir) => act((s) => {
    const t = [...s.profile.tracks]
    const j = i + dir
    if (j < 0 || j >= t.length) return
    ;[t[i], t[j]] = [t[j], t[i]]
    s.profile.tracks = t
  })
  const sequence = p.order === 'sequence'
  const self = p.pace === 'self'
  const pickRole = (r) => {
    const tracks = sequence ? [...r.path] : [...r.tracks]
    const days = planLoad({ ...p, tracks }).recommendedDays
    act((s) => { s.profile.role = r.id; s.profile.tracks = tracks; s.profile.language = r.language; s.profile.planDays = days })
    setCustom(String(days))
    toast(`${r.name} plan: ${days} days at ${p.weeklyHours || 22} h/week`)
  }
  const role = ROLES.find((r) => r.id === p.role)

  return (
    <details className="panel" open={!p.planSet}>
      <summary style={{ cursor: 'pointer' }}>
        <h2 style={{ display: 'inline' }}>Plan setup</h2>
        <span className="muted small"> · {role ? `${role.name} · ` : ''}{self ? 'own pace' : `${p.planDays} days`} · {sequence ? `${Math.min(3, p.focus || 1)} area${(p.focus || 1) > 1 ? 's' : ''} at a time` : `all ${p.tracks.length} areas each week`} · {p.weeklyHours || 22} h/week</span>
      </summary>
      <div className="plan-setup" style={{ marginTop: 14 }}>
        <div className="banner" style={{ margin: 0 }}>
          <span style={{ fontSize: 20 }} aria-hidden="true">🧭</span>
          <span style={{ flex: 1 }} className="small">Not sure what to pick, or feeling overwhelmed? The guided start asks four simple questions and sets everything up.</span>
          <button className="btn sm primary" onClick={() => go('start')}>Guided start</button>
        </div>

        <div className="row" style={{ gap: 20, alignItems: 'flex-start' }}>
          <div>
            <span className="label">How many areas at a time?</span>
            <FocusControl />
          </div>
          <div>
            <span className="label">Deadline?</span>
            <div className="seg" role="group" aria-label="Pace">
              <button aria-pressed={self} onClick={() => act((s) => { s.profile.pace = 'self' })}>My own pace</button>
              <button aria-pressed={!self} onClick={() => act((s) => { s.profile.pace = 'calendar' })}>Fixed number of days</button>
            </div>
          </div>
          <div>
            <span className="label">View</span>
            <div className="seg" role="group" aria-label="View">
              <button aria-pressed={!!p.calm} onClick={() => act((s) => { s.profile.calm = true })}>Calm</button>
              <button aria-pressed={!p.calm} onClick={() => act((s) => { s.profile.calm = false })}>Full</button>
            </div>
          </div>
        </div>
        <p className="small dim" style={{ marginTop: -6 }}>1 at a time + own pace is the least overwhelming: you only ever see one thing to work on. 2–3 at a time splits your path into that many lanes that run side by side (for example DSA alongside Language → LLD → SQL). All = every area each week. Changing this updates your current plan; nothing is reset.</p>

        {sequence && (
          <div>
            <span className="label">Your path (top first){(p.focus || 1) > 1 ? `; the first ${p.focus} unfinished areas run at the same time` : ''}. Reorder if you like.</span>
            <ol className="path-order">
              {p.tracks.map((t, i) => (
                <li key={t}>
                  <span style={{ color: TRACKS[t].color, fontWeight: 600, flex: 1 }}>{i + 1}. {TRACKS[t].name}</span>
                  <span className="small dim">{modulesFor(t, !!p.dsaStretch).length} modules · ~{areaHours(t, !!p.dsaStretch)} h</span>
                  <button className="btn icon ghost" aria-label={`Move ${TRACKS[t].name} up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                  <button className="btn icon ghost" aria-label={`Move ${TRACKS[t].name} down`} disabled={i === p.tracks.length - 1} onClick={() => move(i, 1)}>↓</button>
                </li>
              ))}
            </ol>
            <p className="small dim">Suggested order: coding first (asked almost everywhere), then the building blocks (language, LLD, SQL), then your specialty and system design, and finally behavioral prep and the job search.</p>
          </div>
        )}
        <div>
          <span className="label">Which role are you preparing for?</span>
          <div className="area-grid">
            {ROLES.map((r) => (
              <button key={r.id} type="button" className={`role-card ${p.role === r.id ? 'on' : ''}`} aria-pressed={p.role === r.id} onClick={() => pickRole(r)}>
                <strong>{r.name}</strong>
                <span className="small muted">{r.tracks.map((t) => TRACKS[t].name).join(' · ')}</span>
                <span className="small dim">{r.note}</span>
              </button>
            ))}
          </div>
          <p className="small dim" style={{ marginTop: 6 }}>Picking a role sets the areas, your language and a plan length that fits. You can still change anything below.{role?.optional?.length ? ` Optional for ${role.name}: ${role.optional.map((t) => TRACKS[t].name).join(', ')}.` : ''}</p>
        </div>

        <div className="row" style={{ gap: 16, alignItems: 'flex-end' }}>
          <label>
            <span className="label">Hours per week you can study</span>
            <select className="select" style={{ width: 'auto' }} value={p.weeklyHours || 22} onChange={(e) => act((s) => { s.profile.weeklyHours = Number(e.target.value) })}>
              {WEEKLY_HOURS_OPTIONS.map((h) => <option key={h} value={h}>{h} h/week{h === 22 ? ' (≈3 h weekdays + weekends)' : h <= 12 ? ' (alongside a busy job)' : h >= 30 ? ' (full-time prep)' : ''}</option>)}
            </select>
          </label>
          {p.tracks.includes('lang') && (
            <label>
              <span className="label">Interview language</span>
              <select className="select" style={{ width: 'auto' }} value={p.language || 'python'} onChange={(e) => act((s) => { s.profile.language = e.target.value })}>
                {Object.entries(LANGUAGES).map(([id, l]) => <option key={id} value={id}>{l.name}</option>)}
              </select>
            </label>
          )}
        </div>

        {!self && <div>
          <span className="label">How many days do you want to prepare?</span>
          <div className="preset-row">
            {PLAN_PRESETS.map((d) => (
              <button key={d} className="btn sm" aria-pressed={p.planDays === d} onClick={() => setDays(d)}>{d} days</button>
            ))}
            <label className="row" style={{ gap: 6 }}>
              <span className="small muted">Custom</span>
              <input className="input" type="number" min={MIN_DAYS} max={MAX_DAYS} style={{ width: 90 }} value={custom}
                onChange={(e) => setCustom(e.target.value)} onBlur={() => setDays(custom)}
                onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} aria-label="Custom number of days" />
            </label>
          </div>
          <p className="small dim" style={{ marginTop: 6 }}>{MIN_DAYS}–{MAX_DAYS} days. Shorter plans pack more modules into each week; longer ones give each module more time. Plans of 6+ weeks end with a review week.</p>
        </div>}

        <label style={{ maxWidth: 260 }}>
          <span className="label">Day 1</span>
          <input className="input" type="date" value={p.startDate} onChange={(e) => e.target.value && act((s) => { s.profile.startDate = e.target.value })} />
        </label>

        <div>
          <span className="label">Areas in your plan</span>
          <div className="area-grid">
            {AREAS.map((a) => {
              const on = p.tracks.includes(a.id)
              return (
                <div key={a.id} className={`check-item ${on ? 'on' : ''}`} role="checkbox" aria-checked={on} tabIndex={0} onClick={() => toggleArea(a.id)}
                  onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleArea(a.id) } }}>
                  <Check on={on} small />
                  <div>
                    <div style={{ fontWeight: 600, color: TRACKS[a.id].color }}>{a.name}</div>
                    <div className="small muted">{a.blurb}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {p.tracks.includes('dsa') && (
          <div className={`check-item ${p.dsaStretch ? 'on' : ''}`} role="checkbox" aria-checked={!!p.dsaStretch} tabIndex={0} style={{ maxWidth: 560 }}
            onClick={() => act((s) => { s.profile.dsaStretch = !s.profile.dsaStretch })}
            onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); act((s) => { s.profile.dsaStretch = !s.profile.dsaStretch }) } }}>
            <Check on={!!p.dsaStretch} small />
            <div>
              <div style={{ fontWeight: 600 }}>Stretch DSA for the most selective companies</div>
              <div className="small muted">Adds a final DSA module: 50–100 extra problems, contests and company-tagged practice (~15 h).</div>
            </div>
          </div>
        )}

        <PlanLoad />

        <p className="small dim">Changing the plan reshuffles which week each module lands in. Solved problems, checked topics, notes and XP all stay.</p>
        {!p.planSet && (
          <div><button className="btn primary" onClick={() => { act((s) => { s.profile.planSet = true }); toast('Plan saved. Your daily tasks follow it now.') }}>Use this plan</button></div>
        )}
      </div>
    </details>
  )
}
