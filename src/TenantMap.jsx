import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const routes = [
  { id: 'A', x: 140, color: 'var(--accent)', d: 'M140 60V100L298 258V440L140 598V620' },
  { id: 'B', x: 320, color: 'var(--line-b)', d: 'M320 60V620' },
  { id: 'C', x: 500, color: 'var(--line-c)', d: 'M500 60V100L342 258V440L500 598V620' },
]

// Database-per-tenant routing. Small requests drift down every line; picking a tenant isolates its route.
export default function TenantMap() {
  const [on, setOn] = useState(null)
  const reduced = useReducedMotion()
  const paths = useRef({})
  const dots = useRef({})

  useEffect(() => {
    if (reduced) return
    let frame
    const step = now => {
      routes.forEach((r, i) => {
        const path = paths.current[r.id], dot = dots.current[r.id]
        if (path && dot) {
          const p = path.getPointAtLength(path.getTotalLength() * ((now / 5200 + i / 3) % 1))
          dot.setAttribute('cx', p.x)
          dot.setAttribute('cy', p.y)
        }
      })
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [reduced])

  return (
    <figure>
      <svg viewBox="60 0 560 700" role="img" className="mx-auto block max-h-[min(62vh,560px)] w-full"
        aria-label="Requests from three tenants share one API gateway and one datasource router, then each reaches its own separate database.">
        {routes.map(r => (
          <g key={r.id} style={{ opacity: on && on !== r.id ? 0.15 : 1, transition: 'opacity .25s' }}>
            <path ref={el => { paths.current[r.id] = el }} d={r.d} fill="none" stroke={r.color} strokeWidth="14" strokeLinejoin="round" />
            <text x={r.x} y="36" textAnchor="middle" fill="var(--ink)" fontSize="24" fontWeight="700">Tenant {r.id}</text>
            <g transform={`translate(${r.x} 645)`} fill={r.color}>
              <path d="M-38-20v44a38 12 0 0 0 76 0v-44" />
              <ellipse cy="-20" rx="38" ry="12" stroke="var(--bg)" strokeWidth="4" />
            </g>
          </g>
        ))}
        <g fill="var(--bg)" stroke="var(--ink)" strokeWidth="5">
          <rect x="278" y="275" width="84" height="36" rx="18" />
          <rect x="278" y="387" width="84" height="36" rx="18" />
        </g>
        <g fill="var(--ink)" fontSize="24" fontWeight="700">
          <text x="382" y="290">API gateway</text>
          <text x="382" y="402">Datasource router</text>
        </g>
        <g fill="var(--soft)" fontSize="21">
          <text x="382" y="316">checks the tenant</text>
          <text x="382" y="428">picks its database</text>
        </g>
        {!reduced && routes.map(r => (
          <circle key={r.id} ref={el => { dots.current[r.id] = el }} r="10" cx={r.x} cy="60" fill="#fff" stroke="#0a0a0a" strokeWidth="5"
            style={{ opacity: on && on !== r.id ? 0 : 1 }} />
        ))}
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-2 text-soft">
        <span className="mr-1">Follow a request from tenant</span>
        {routes.map(r => (
          <button key={r.id} type="button" aria-pressed={on === r.id} aria-label={`Tenant ${r.id}`}
            onClick={() => setOn(on === r.id ? null : r.id)}
            className="size-11 rounded-full border-3 font-bold"
            style={{ borderColor: r.color, background: on === r.id ? r.color : 'transparent', color: on === r.id ? '#0a0a0a' : 'var(--ink)' }}>
            {r.id}
          </button>
        ))}
      </figcaption>
    </figure>
  )
}
