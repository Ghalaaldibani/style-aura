import { NavLink } from 'react-router-dom'

// Our own simple icons (24×24). `active` = filled shape, otherwise outline only.
// Phase 4 fix 1: the old grey circles looked the same for every tab (Nielsen #6 recognition, #4 standards).
function Icon({ name, active }) {
  const common = {
    viewBox: '0 0 24 24',
    className: 'h-6 w-6',
    fill: active ? 'currentColor' : 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
  }
  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H4a1 1 0 0 1-1-1Z" />
        </svg>
      )
    case 'wardrobe': // hanger
      return (
        <svg {...common}>
          <path d="M10 5.5a2 2 0 1 1 2 2v1.5" fill="none" />
          <path d="M12 9 3.6 15.2A1.4 1.4 0 0 0 4.4 17.8h15.2a1.4 1.4 0 0 0 .8-2.6Z" />
        </svg>
      )
    case 'outfits': // sparkle
      return (
        <svg {...common}>
          <path d="M11 3.5l1.9 5.4 5.4 1.9-5.4 1.9L11 18.1l-1.9-5.4-5.4-1.9 5.4-1.9Z" />
          <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" />
        </svg>
      )
    default: // heart
      return (
        <svg {...common}>
          <path d="M12 20s-7-4.4-9.3-8.6C1 8 3 4.5 6.4 4.5c2 0 3.6 1.2 4.6 2.6 1-1.4 2.6-2.6 4.6-2.6C19 4.5 21 8 19.3 11.4 17 15.6 12 20 12 20Z" />
        </svg>
      )
  }
}

const tabs = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/wardrobe', label: 'Wardrobe', icon: 'wardrobe' },
  { to: '/outfits', label: 'Outfits', icon: 'outfits' },
  { to: '/favorites', label: 'Favorites', icon: 'favorites' },
]

/**
 * Bottom navigation. Each tab = icon + text label (never icon or colour alone).
 * Active tab: filled purple icon, a small bar above it, bold label, aria-current="page" (set by NavLink).
 * Inactive: outline icon + label in `muted` (#6B6472 on white ≈ 5.6:1, above 4.5:1 for text and 3:1 for icons).
 * In high-contrast mode the same tokens become darker automatically.
 */
export default function BottomNav() {
  return (
    <nav aria-label="Main navigation" className="px-4 pb-4">
      <ul className="flex justify-around rounded-3xl border border-line bg-white py-2 shadow-sm">
        {tabs.map((tab) => (
          <li key={tab.to}>
            <NavLink
              to={tab.to}
              className={({ isActive }) =>
                `relative flex min-h-[3.25rem] min-w-16 flex-col items-center justify-center gap-0.5 rounded-2xl px-2 pt-2 text-xs ${
                  isActive ? 'font-semibold text-primary' : 'font-medium text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 h-1 w-6 rounded-full ${isActive ? 'bg-primary' : 'bg-transparent'}`}
                  />
                  <Icon name={tab.icon} active={isActive} />
                  {tab.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
