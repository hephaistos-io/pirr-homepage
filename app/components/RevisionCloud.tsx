import { type ReactNode, useLayoutEffect, useRef, useState } from 'react'

const useIsoLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect

/**
 * Scalloped outline through points every ~2r along a rectangle inset by r,
 * as drafters mark a revised area. Each arc's radius is a little over half its
 * chord, so the scallops bulge outward.
 */
function cloudPath(w: number, h: number, r = 16) {
  const corners = [
    [r, r],
    [w - r, r],
    [w - r, h - r],
    [r, h - r],
  ]
  let d = `M${r} ${r}`
  corners.forEach(([x0, y0], i) => {
    const [x1, y1] = corners[(i + 1) % 4]
    const length = Math.hypot(x1 - x0, y1 - y0)
    const n = Math.max(1, Math.round(length / (2 * r)))
    const rr = ((length / n / 2) * 1.05).toFixed(1)
    for (let k = 1; k <= n; k++)
      d += ` A${rr} ${rr} 0 0 1 ${(x0 + ((x1 - x0) * k) / n).toFixed(1)} ${(y0 + ((y1 - y0) * k) / n).toFixed(1)}`
  })
  return d
}

/**
 * A revision cloud with its delta (the revision letter) around its children.
 * It is drawn to the box's measured size; the prerendered HTML uses `initial`
 * until the page hydrates.
 */
export default function RevisionCloud({ children, delta, initial = [860, 150] }: { children: ReactNode; delta: string; initial?: [number, number] }) {
  const box = useRef<HTMLDivElement>(null)
  const [[w, h], setSize] = useState(initial)
  useIsoLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => setSize([Math.round(el.offsetWidth), Math.round(el.offsetHeight)])
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="revision-cloud" ref={box}>
      <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} width={w} height={h} fill="none">
        <path className="cloud" d={cloudPath(w, h)} />
        <path className="delta" d="M4 50 L26 12 L48 50 Z" />
        <text x="26" y="44" textAnchor="middle">{delta}</text>
      </svg>
      <div className="revision-cloud-content">{children}</div>
    </div>
  )
}
