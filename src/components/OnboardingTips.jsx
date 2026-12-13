import { useEffect, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAdaptive } from '../adaptive/AdaptiveContext'

const STEPS = [
  { to: '/wardrobe', text: 'Add your clothes in Wardrobe' },
  { to: '/outfits/create?tab=ai', text: 'Tap ✨ Style an outfit with AI' },
  { to: '/events', text: 'Plan an event' },
]

/**
 * Phase 4 fix 3: one-time "Get started" tips on Home (Nielsen #10 help, #1 visibility; SUS Q10 learnability).
 * Home decides when to show it (first visit, Adaptive help on). `onDismiss(how)` saves onboardingSeen.
 */
export default function OnboardingTips({ onDismiss }) {
  const { logEvent } = useAdaptive()
  const titleId = useId()
  const logged = useRef(false)

  // Log once when the card is first shown.
  useEffect(() => {
    if (logged.current) return
    logged.current = true
    logEvent('onboarding_shown')
  }, [logEvent])

  return (
    <section aria-labelledby={titleId} className="relative mb-4 rounded-2xl border-2 border-primary bg-primary-light p-4">
      <button
        type="button"
        onClick={() => onDismiss('close')}
        aria-label="Dismiss getting started tips"
        className="absolute right-1 top-1 flex min-h-11 min-w-11 items-center justify-center rounded-full text-xl text-primary hover:bg-white"
      >
        <span aria-hidden="true">×</span>
      </button>
      <h2 id={titleId} className="pr-10 text-h3 font-semibold text-ink">
        Get started in 3 steps
      </h2>
      <ol className="mt-2 flex flex-col gap-1">
        {STEPS.map((step, i) => (
          <li key={step.to}>
            <Link
              to={step.to}
              onClick={() => onDismiss(`step_${i + 1}`)}
              className="flex min-h-11 items-center gap-3 rounded-xl px-1 text-sm text-ink hover:bg-white"
            >
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="flex-1">{step.text}</span>
              <span aria-hidden="true" className="text-primary">
                ›
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => onDismiss('got_it')} className="mt-2 min-h-11 font-semibold text-primary underline">
        Got it
      </button>
    </section>
  )
}
