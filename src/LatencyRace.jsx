import { useEffect, useState } from 'react'

const TOTAL = 20

// Replays the old and new response times at real speed.
export default function LatencyRace() {
  const [secs, setSecs] = useState(null)
  const running = secs !== null

  useEffect(() => {
    if (!running) return
    const start = performance.now()
    let frame
    const step = now => {
      const s = (now - start) / 1000
      if (s >= TOTAL) return setSecs(null)
      setSecs(Math.max(s, 0))
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [running])

  const rows = [
    ['Before', running ? secs / TOTAL : 1, running ? `${secs.toFixed(1)} s` : '~20 s', 'bg-soft'],
    ['After', (running ? Math.min(secs, 1) : 1) / TOTAL, running && secs < 1 ? `${secs.toFixed(1)} s` : '< 1 s', 'bg-accent'],
  ]
  return (
    <div className="mt-8">
      {rows.map(([name, width, time, color]) => (
        <div key={name} className="mb-3 grid grid-cols-[3.5rem_1fr_4.5rem] items-center gap-3">
          <span className="font-semibold">{name}</span>
          <div className="h-10 overflow-hidden rounded bg-bg"><div className={`h-full ${color}`} style={{ width: `${width * 100}%` }} /></div>
          <span className="font-mono text-lg font-semibold tabular-nums">{time}</span>
        </div>
      ))}
      <button type="button" className="btn mt-3" onClick={() => setSecs(running ? null : 0)}>
        {running ? 'Stop waiting' : 'Feel the wait in real time'}
      </button>
    </div>
  )
}
