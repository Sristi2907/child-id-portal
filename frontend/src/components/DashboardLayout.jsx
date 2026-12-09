import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MENUS, ROLE_LABELS } from '../config/menus.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useConsents } from '../context/ConsentContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

// Minimal line logo for each role: admin = shield, operator = monitor, parent = adult and child
function RoleLogo({ role, className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className + ' text-teal-700'}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {role === 'admin' && (
        <>
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
          <path d="M9 12l2 2 4-4" />
        </>
      )}
      {role === 'operator' && (
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </>
      )}
      {role === 'parent' && (
        <>
          <circle cx="8" cy="7" r="2.5" />
          <path d="M3.5 20v-4a4.5 4.5 0 0 1 9 0v4" />
          <circle cx="17" cy="12" r="2" />
          <path d="M14 20v-2.5a3 3 0 0 1 6 0V20" />
        </>
      )}
    </svg>
  )
}

// Small round number badge, used for pending counts
function CountBadge({ count, className = '' }) {
  return (
    <span
      className={
        // Fixed hex colours so the badge looks the same in light and dark mode
        'flex h-5 min-w-5 items-center justify-center rounded-full bg-[#dc2626] px-1.5 text-xs font-bold text-[#ffffff] ring-2 ring-white ' +
        className
      }
    >
      {count}
      <span className="sr-only"> pending</span>
    </span>
  )
}

// Icon button with a small label that shows on hover or keyboard focus
function IconButton({ label, onClick, expanded, controls, align = 'left', children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={controls}
      className="group relative flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:border-teal-700"
    >
      {children}
      <span
        role="tooltip"
        className={
          'pointer-events-none absolute top-full z-40 mt-2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white opacity-0 shadow-md group-hover:opacity-100 group-focus-visible:opacity-100 ' +
          (align === 'right' ? 'right-0' : 'left-0')
        }
      >
        {label}
      </span>
    </button>
  )
}

export default function DashboardLayout({ role, section, children }) {
  const groups = MENUS[role]
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { requests } = useConsents()
  const [open, setOpen] = useState(false)

  const baseNav =
    'flex min-h-11 items-center whitespace-nowrap rounded-md px-3 text-left hover:bg-slate-100'

  // Number of consent requests waiting for this parent's answer
  const pendingConsents =
    role === 'parent' && user
      ? requests.filter((r) => r.parentMobile === user.mobile && r.status === 'Waiting').length
      : 0

  // Close the menu with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="min-h-screen text-slate-900">
      {/* Dark overlay behind the menu: click it to close */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/50"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-in navigation menu */}
      <aside
        id="dashboard-menu"
        aria-hidden={!open}
        className={
          'fixed inset-y-0 left-0 z-30 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl transition-[transform,visibility] duration-200 motion-reduce:transition-none ' +
          (open ? 'translate-x-0 visible' : '-translate-x-full invisible')
        }
      >
        {/* Menu header: role logo on the left, close button on the right */}
        <div className="flex items-center justify-between gap-2 p-3">
          <div className="flex items-center gap-2">
            <RoleLogo role={role} className="h-7 w-7" />
            <span className="font-bold">{ROLE_LABELS[role]}</span>
          </div>
          <IconButton label="Close menu" onClick={() => setOpen(false)} align="right">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </IconButton>
        </div>

        <nav aria-label="Dashboard menu" className="flex-1 overflow-y-auto p-3 pt-0">
          {groups.map((g) => (
            <div key={g.group} className="flex flex-col">
              <p className="px-3 pt-4 text-sm font-bold text-slate-500">{g.group}</p>
              {g.items.map((item) => (
                // No "replace" here, so every section is added to the browser history
                <Link
                  key={item.key}
                  to={`/dashboard/${role}/${item.key}`}
                  onClick={() => setOpen(false)}
                  aria-current={section === item.key ? 'page' : undefined}
                  className={
                    baseNav +
                    ' justify-between gap-2' +
                    (section === item.key
                      ? ' bg-teal-700 font-bold text-white hover:bg-teal-700'
                      : '')
                  }
                >
                  {item.label}
                  {/* Pending consent count next to Consents (parent only) */}
                  {role === 'parent' && item.key === 'consents' && pendingConsents > 0 && (
                    <CountBadge count={pendingConsents} />
                  )}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 p-4 md:p-6">
        {/* Top bar: menu button, back to login, role logo and name on the left; Logout, Refresh, theme switch on the right */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <IconButton
              label="Open menu"
              onClick={() => setOpen(true)}
              expanded={open}
              controls="dashboard-menu"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Same count on the menu button, so it is visible even when the menu is closed */}
              {pendingConsents > 0 && (
                <CountBadge count={pendingConsents} className="absolute -right-2 -top-2" />
              )}
            </IconButton>

            {/* Goes to the login page, not the front page */}
            <Link
              to="/login"
              className="flex min-h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 hover:border-teal-700"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back to login
            </Link>

            <RoleLogo role={role} />
            <p className="font-bold">{ROLE_LABELS[role]} dashboard</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                logout()
                navigate('/login')
              }}
              className="min-h-11 rounded-md border border-slate-300 bg-white px-4 font-bold text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
            <button
              onClick={() => window.location.reload()}
              className="min-h-11 rounded-md border border-slate-300 bg-white px-4 hover:border-teal-700"
            >
              Refresh
            </button>
            {/* Theme switch is always the last button on the right */}
            <ThemeToggle />
          </div>
        </div>

        <div className="mt-6">{children}</div>
      </main>
    </div>
  )
}