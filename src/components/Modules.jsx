import { useState } from 'react'
import EditableLink from './EditableLink.jsx'
import { CURRICULUM, whenLabel } from '../data/curriculum.js'
import { RESOURCES, TRACKS } from '../data/content.js'
import { celebrate, dayKey, planPosition, useStore } from '../store.jsx'

/** The body of one module: outcome, topics, practice, resources. */
export function ModuleBody({ m }) {
  return (
    <div className="module-body">
      {m.outcome && <p className="small"><strong>Outcome:</strong> {m.outcome}</p>}
      {m.topics?.length > 0 && (
        <ul className="module-topics">
          {m.topics.map((t) => {
            const text = Array.isArray(t) ? t[1] : t
            return <li key={text}>{text}</li>
          })}
        </ul>
      )}
      {m.practice && <p className="small"><strong>Practice:</strong> {m.practice}</p>}
      {m.links?.length > 0 && (
        <div className="module-links">
          {m.links.map(([title, url]) => (
            <EditableLink key={url} href={url} className="small" iconSize={11}>{title}</EditableLink>
          ))}
        </div>
      )}
    </div>
  )
}

/** Weeks label in calendar mode, or Done / Current / Up next in own-pace mode. */
export const weeksLabel = (pos, track, moduleId) => whenLabel(pos, track, moduleId)

/** "I've finished this module" toggle. In own-pace mode this is what moves you forward. */
export function ModuleDoneButton({ module: m, small = true }) {
  const { state, act } = useStore()
  const done = !!state.moduleDone?.[m.id]
  const self = state.profile.pace === 'self'
  const toggle = (e) => {
    e?.preventDefault(); e?.stopPropagation()
    act((s) => { s.moduleDone ||= {}; if (done) delete s.moduleDone[m.id]; else s.moduleDone[m.id] = dayKey() },
      { xp: done ? -50 : 50, reason: done ? '' : `Finished: ${m.title}` })
    if (!done) celebrate(true)
  }
  return (
    <button type="button" className={`btn ${small ? 'sm' : ''} ${done ? '' : 'primary'}`} onClick={toggle}>
      {done ? '✓ Done (undo)' : self ? 'I’ve finished this module → next' : 'Mark module done'}
    </button>
  )
}

/** Gentle help when a module feels too hard: slow down, go back to basics, break it up. */
export function FeelsHard({ module: m, track }) {
  const { state, act, toast } = useStore()
  const [open, setOpen] = useState(false)
  const self = state.profile.pace === 'self'
  if (!open) return <button type="button" className="btn sm ghost" onClick={() => setOpen(true)}>This feels hard</button>
  const basics = RESOURCES.filter((r) => r.track === track && r.must)[0]
  return (
    <div className="feels-hard">
      <strong className="small">That’s normal. Hard means you’re learning. Try this:</strong>
      <ul className="steps">
        <li>{self ? 'Take as long as you need: in own-pace mode nothing moves on until you mark this module done.' : 'Give it more time: add a week to your plan so nothing else gets squeezed.'}</li>
        <li>Shrink today: pick just one topic below and stop when you understand it.</li>
        <li>Go back one step: {basics ? <>start with <strong>{basics.title}</strong> (a gentler resource)</> : 'reread the basics of this topic'}, then return.</li>
        <li>Explain what you do understand out loud on the Practice page; the gaps become obvious.</li>
        <li>Rest is part of learning. A day off beats burning out.</li>
      </ul>
      <div className="row">
        {!self && <button type="button" className="btn sm" onClick={() => { act((s) => { s.profile.planDays = Math.min(365, (s.profile.planDays || 90) + 7) }); toast('Added a week to your plan') }}>Add a week to my plan</button>}
        {!self && <button type="button" className="btn sm" onClick={() => { act((s) => { s.profile.pace = 'self' }); toast('Switched to own pace: no deadlines') }}>Switch to my own pace</button>}
        <button type="button" className="btn sm ghost" onClick={() => setOpen(false)}>Close</button>
      </div>
    </div>
  )
}

/** All modules of one area, with when they happen. The current one opens by default. */
export default function ModuleList({ track, title = 'Your modules' }) {
  const { state } = useStore()
  const pos = planPosition(state.profile, state)
  const inPlan = pos.tracks.includes(track)
  const current = new Set((pos.current[track] || []).map((x) => x.module.id))
  const mods = CURRICULUM[track]

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>{title}</h2>
          <p className="muted small">
            {!inPlan ? `${TRACKS[track].name} is not in your plan. Add it on the Roadmap page to schedule these modules.`
              : pos.pace === 'self' ? `${mods.length} modules, at your own pace. Mark a module done when you are comfortable with it; the next one then becomes current.`
              : `${mods.length} modules spread over your ${pos.totalDays}-day plan. Open one for topics, practice and the best resources.`}
          </p>
        </div>
      </div>
      {mods.map((m, i) => (
        <details key={m.id} className={`module ${current.has(m.id) ? 'current' : ''}`} open={current.has(m.id)}>
          <summary>
            <span className="module-n">{state.moduleDone?.[m.id] ? '✓' : i + 1}</span>
            <span className="module-title">{m.title}</span>
            <span className="small dim">{inPlan ? weeksLabel(pos, track, m.id) : ''}{current.has(m.id) && pos.pace !== 'self' ? ' · this week' : ''}{m.hours ? ` · ~${m.hours} h` : ''}</span>
          </summary>
          <ModuleBody m={m} />
          {inPlan && <div className="row" style={{ paddingLeft: 38, marginTop: 6 }}><ModuleDoneButton module={m} />{current.has(m.id) && <FeelsHard module={m} track={track} />}</div>}
        </details>
      ))}
    </section>
  )
}
