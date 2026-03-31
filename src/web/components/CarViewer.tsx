import { useEffect, useRef, useState } from 'react'

const IMAGES = [
  { src: '/car-side.jpg', label: 'SIDE VIEW' },
  { src: '/car-front.jpg', label: 'FRONT VIEW' },
  { src: '/car-studio.jpg', label: 'STUDIO' },
]

export default function CarViewer() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [rotation, setRotation] = useState(0)
  const [autoRotate, setAutoRotate] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<number>(0)
  const rotRef = useRef(0)

  // Auto-cycle views
  useEffect(() => {
    if (!autoRotate) return
    const interval = setInterval(() => {
      setActiveIdx(i => (i + 1) % IMAGES.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [autoRotate])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.clientX)
    setAutoRotate(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    const delta = e.clientX - startX
    setRotation(delta * 0.3)
  }

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return
    const delta = e.clientX - startX
    const idx = Math.round(Math.abs(delta) / 120) % IMAGES.length
    if (Math.abs(delta) > 50) {
      setActiveIdx(prev => {
        const dir = delta > 0 ? -1 : 1
        return (prev + dir + IMAGES.length) % IMAGES.length
      })
    }
    setIsDragging(false)
    setRotation(0)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX)
    setAutoRotate(false)
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - startX
    if (Math.abs(delta) > 50) {
      const dir = delta > 0 ? -1 : 1
      setActiveIdx(prev => (prev + dir + IMAGES.length) % IMAGES.length)
    }
  }

  const img = IMAGES[activeIdx]

  return (
    <div className="relative w-full flex flex-col items-center select-none">
      {/* Car Image */}
      <div
        ref={containerRef}
        className="relative w-full max-w-4xl mx-auto"
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Glow under car */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-16 rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(201,169,110,0.15) 0%, transparent 70%)', filter: 'blur(20px)' }}
        />

        {IMAGES.map((img, i) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.label}
            draggable={false}
            className="w-full object-contain transition-all duration-700"
            style={{
              position: i === 0 ? 'relative' : 'absolute',
              top: i === 0 ? undefined : 0,
              left: i === 0 ? undefined : 0,
              opacity: activeIdx === i ? 1 : 0,
              transform: activeIdx === i
                ? `perspective(1200px) rotateY(${rotation}deg)`
                : `perspective(1200px) rotateY(${rotation}deg) scale(0.97)`,
              transition: 'opacity 0.7s ease, transform 0.1s ease',
              maxHeight: '420px',
            }}
          />
        ))}
      </div>

      {/* Drag hint */}
      <p
        className="mt-4 text-xs tracking-[0.3em] uppercase"
        style={{ color: '#555', fontFamily: 'Inter, sans-serif' }}
      >
        DRAG TO ROTATE
      </p>

      {/* Dots */}
      <div className="flex gap-3 mt-6">
        {IMAGES.map((img, i) => (
          <button
            key={i}
            onClick={() => { setActiveIdx(i); setAutoRotate(false) }}
            className="transition-all duration-300"
            style={{
              width: activeIdx === i ? '28px' : '8px',
              height: '2px',
              background: activeIdx === i ? '#c9a96e' : '#333',
              border: 'none',
              cursor: 'pointer',
              borderRadius: '1px',
            }}
          />
        ))}
      </div>

      {/* View Label */}
      <p
        className="mt-3 text-xs tracking-[0.25em]"
        style={{ color: '#c9a96e', fontFamily: 'Inter, sans-serif' }}
      >
        {IMAGES[activeIdx].label}
      </p>
    </div>
  )
}
