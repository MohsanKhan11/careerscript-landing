'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Sparkles, FileText, CheckCircle2 } from 'lucide-react'

const beforeBullets = [
  'Managed a team of developers',
  'Worked on improving system performance',
  'Built backend services and APIs',
  'Helped reduce bugs in production',
]

const afterBullets = [
  'Led cross-functional team of 8 engineers, delivering microservices migration reducing deployment time by 74%',
  'Architected Redis caching layer, cutting API latency from 800ms to 120ms across 50K+ daily requests',
  'Designed RESTful payment APIs handling $2.3M monthly transactions with 99.99% uptime',
  'Implemented CI/CD pipeline reducing production incidents by 62% quarter-over-quarter',
]

export function ProductMockup() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [phase, setPhase] = useState<'before' | 'processing' | 'after'>('before')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const t1 = setTimeout(() => setPhase('processing'), 2200)
    const t2 = setTimeout(() => setPhase('after'), 4400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [isInView])

  useEffect(() => {
    if (phase !== 'processing') return
    let p = 0
    const interval = setInterval(() => {
      p += 2
      setProgress(Math.min(p, 100))
      if (p >= 100) clearInterval(interval)
    }, 40)
    return () => clearInterval(interval)
  }, [phase])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden shadow-lg">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[hsl(var(--border))]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--muted-foreground))] opacity-20" />
            <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--muted-foreground))] opacity-20" />
            <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--muted-foreground))] opacity-20" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-[hsl(var(--muted))] text-[10px] text-[hsl(var(--muted-foreground))] font-mono">
              <FileText className="w-2.5 h-2.5" />
              careerscript.xyz/editor
            </div>
          </div>
        </div>

        {/* Split pane */}
        <div className="grid md:grid-cols-2 divide-x divide-[hsl(var(--border))] min-h-[300px]">
          {/* Left: input */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 opacity-60" />
              <span className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-[0.12em]">Original Resume</span>
            </div>
            <div className="space-y-2.5">
              {beforeBullets.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                  className={`flex items-start gap-2 text-[12.5px] leading-relaxed transition-opacity duration-500 ${
                    phase !== 'before' ? 'opacity-30 line-through' : 'text-[hsl(var(--muted-foreground))]'
                  }`}
                >
                  <span className="opacity-40 mt-px shrink-0">•</span>
                  {b}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: output */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-1.5 h-1.5 rounded-full transition-colors ${phase === 'after' ? 'bg-emerald-500' : 'bg-[hsl(var(--primary))]'}`} />
              <span className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-[0.12em]">
                {phase === 'after' ? 'Optimized' : 'CareerScript AI'}
              </span>
              {phase === 'after' && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="ml-auto flex items-center gap-1 text-[9px] font-semibold text-emerald-500"
                >
                  <CheckCircle2 className="w-2.5 h-2.5" /> ATS Ready
                </motion.span>
              )}
            </div>

            {phase === 'before' && (
              <div className="flex flex-col items-center justify-center h-44 text-[hsl(var(--muted-foreground))] opacity-40">
                <Sparkles className="w-6 h-6 mb-2" />
                <span className="text-[11px]">Waiting for input...</span>
              </div>
            )}

            {phase === 'processing' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-44">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="w-8 h-8 rounded-full border-2 border-transparent border-t-[hsl(var(--primary))] mb-3"
                />
                <span className="text-[11px] text-[hsl(var(--muted-foreground))] mb-2">Rewriting narratives...</span>
                <div className="w-36 h-1 rounded-full bg-[hsl(var(--muted))] overflow-hidden">
                  <div className="h-full rounded-full bg-[hsl(var(--primary))] transition-all" style={{ width: `${progress}%` }} />
                </div>
              </motion.div>
            )}

            {phase === 'after' && (
              <div className="space-y-2.5">
                {afterBullets.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.4 }}
                    className="flex items-start gap-2 text-[12.5px] text-[hsl(var(--foreground))] leading-relaxed opacity-80"
                  >
                    <span className="text-emerald-500 mt-px shrink-0">✓</span>
                    {b}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-[hsl(var(--border))] text-[9px] font-mono text-[hsl(var(--muted-foreground))]">
          <span>4 bullets · STAR methodology</span>
          {phase === 'after' && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-500 font-semibold">
              ATS Score: 96/100
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
