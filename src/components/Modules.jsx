import { useState } from 'react'
import EditableLink from './EditableLink.jsx'
import { CURRICULUM, isModuleDone, moduleTopics, topicStoreFor, whenLabel } from '../data/curriculum.js'
import { RESOURCES, TRACKS } from '../data/content.js'
import { celebrate, dayKey, planPosition, useStore } from '../store.jsx'
import { Check } from './ui.jsx'

/**
 * Each topic of a module with its own checkbox, so you can record exactly what you have covered.
 * Checking the last one completes the module.
 */
export function TopicChecklist({ module: m, track, compact = false }) {
  const { state, act, toast } = useStore()
  const key = topicStoreFor(track)
  const store = state[key] || {}
  const toggle = (id, text) => {
    const was = !!store[id]
    const finishing = !was && m.topics.every(([t]) => t === id || store[t])
    act((s) => { s[key] ||= {}; if (was) delete s[key][id]; else s[key][id] = true }, { xp: was ? -10 : 10, reason: was ? '' : text })
    if (finishing) { celebrate(true); toast(`Module done: ${m.title}`) } else if (!was) celebrate()
  }
  return (
    <div className={`topic-list ${compact ? 'compact' : ''}`}>
      {m.topics.map(([id, text]) => {
        const on = !!store[id]
        return (
          <button key={id} type="button" className={`topic ${on ? 'on' : ''}`} role="checkbox" aria-checked={on} onClick={() => toggle(id, text)}>
            <Check on={on} small /><span>{text}</span>
          </button>
        )
      })}
    </div>
  )
}

/** "3/5 topics" for a module. */
export function TopicCount({ module: m, track }) {
  const { state } = useStore()
  const { done, total } = moduleTopics(state, track, m)
  return <span className="small dim">{done}/{total} topics</span>
}

/** The body of one module: outcome, topics (checkable when the area is known), practice, resources. */
export function ModuleBody({ m, track }) {
  return (
    <div className="module-body">
      {m.outcome && <p className="small"><strong>Outcome:</strong> {m.outcome}</p>}
      {m.topics?.length > 0 && (track ? <TopicChecklist module={m} track={track} /> : (
        <ul className="module-topics">{m.topics.map(([id, text]) => <li key={id}>{text}</li>)}</ul>
      ))}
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

/**
 * "I've finished this module": ticks every remaining topic in one go (remembering which ones),
 * so undo only unticks those and keeps the topics you checked yourself.
 * In own-pace mode finishing a module is what moves you forward.
 */
export function ModuleDoneButton({ module: m, track, small = true }) {
  const { state, act } = useStore()
  const key = topicStoreFor(track)
  const flag = state.moduleDone?.[m.id]
  const done = isModuleDone(state, track, m)
  const self = state.profile.pace === 'self'
  if (done && !flag) return <span className="chip easy">✓ All topics done</span>
  const toggle = (e) => {
    e?.preventDefault(); e?.stopPropagation()
    act((s) => {
      s.moduleDone ||= {}
      s[key] ||= {}
      if (flag) {
        for (const id of flag.auto || []) delete s[key][id]
        delete s.moduleDone[m.id]
      } else {
        const auto = m.topics.map(([id]) => id).filter((id) => !s[key][id])
        for (const id of auto) s[key][id] = true
        s.moduleDone[m.id] = { date: dayKey(), auto }
      }
    }, { xp: flag ? -50 : 50, reason: flag ? '' : `Finished: ${m.title}` })
    if (!flag) celebrate(true)
  }
  return (
    <button type="button" className={`btn ${small ? 'sm' : ''} ${flag ? '' : 'primary'}`} onClick={toggle}>
      {flag ? '✓ Done (undo)' : self ? 'I’ve finished this module → next' : 'Mark whole module done'}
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
            <span className="module-n">{isModuleDone(state, track, m) ? '✓' : i + 1}</span>
            <span className="module-title">{m.title}</span>
            <TopicCount module={m} track={track} />
            <span className="small dim">{inPlan ? weeksLabel(pos, track, m.id) : ''}{current.has(m.id) && pos.pace !== 'self' ? ' · this week' : ''}{m.hours ? ` · ~${m.hours} h` : ''}</span>
          </summary>
          <ModuleBody m={m} track={track} />
          {inPlan && <div className="row" style={{ paddingLeft: 38, marginTop: 6 }}><ModuleDoneButton module={m} track={track} />{current.has(m.id) && <FeelsHard module={m} track={track} />}</div>}
        </details>
      ))}
    </section>
  )
}
