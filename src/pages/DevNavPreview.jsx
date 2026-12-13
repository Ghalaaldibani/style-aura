import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import OnboardingTips from '../components/OnboardingTips'

// Dev-only: shows the bottom nav with each tab active. Each preview is its own React root
// (a router cannot be nested inside the app's router).
function Preview({ path }) {
  const ref = useRef(null)
  useEffect(() => {
    const root = createRoot(ref.current)
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <BottomNav />
      </MemoryRouter>
    )
    return () => setTimeout(() => root.unmount())
  }, [path])
  return <div ref={ref} />
}

export default function DevNavPreview() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-h2 font-bold">Bottom nav preview</h1>
      {['/home', '/wardrobe', '/outfits', '/favorites'].map((p) => (
        <Preview key={p} path={p} />
      ))}
      <h2 className="mt-4 text-h3 font-semibold">Home onboarding tips</h2>
      <OnboardingTips onDismiss={() => {}} />
    </div>
  )
}
