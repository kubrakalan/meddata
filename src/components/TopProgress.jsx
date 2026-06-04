import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function TopProgress() {
  const [width, setWidth]     = useState(0)
  const [visible, setVisible] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setVisible(true)
    setWidth(0)

    const t1 = setTimeout(() => setWidth(35),  60)
    const t2 = setTimeout(() => setWidth(65),  200)
    const t3 = setTimeout(() => setWidth(85),  380)
    const t4 = setTimeout(() => setWidth(100), 520)
    const t5 = setTimeout(() => setVisible(false), 720)

    return () => { [t1, t2, t3, t4, t5].forEach(clearTimeout); setWidth(0); setVisible(false) }
  }, [location.pathname])

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[99999] h-[2px] pointer-events-none"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }}>
      <div
        className="h-full bg-gradient-to-r from-brand via-brand-light to-blue-300 shadow-[0_0_8px_rgba(74,158,255,0.7)]"
        style={{ width: `${width}%`, transition: 'width 0.25s ease-out' }}/>
    </div>
  )
}
