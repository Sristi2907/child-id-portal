import { useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle.jsx'

// Decorative picture: a protective shield with a check mark above a parent holding a child's hand
function SafetyIllustration() {
  return (
    <svg
      viewBox="0 0 240 180"
      className="mx-auto h-auto w-56 sm:w-72"
      aria-hidden="true"
    >
      {/* Soft background circle and ground */}
      <circle cx="120" cy="98" r="82" fill="#ccfbf1" />
      <ellipse cx="120" cy="176" rx="72" ry="5" fill="#99f6e4" opacity="0.7" />

      {/* Small decorative dots */}
      <circle cx="58" cy="52" r="4" fill="#fcd34d" />
      <circle cx="188" cy="46" r="5" fill="#fda4af" />
      <circle cx="180" cy="98" r="3" fill="#7dd3fc" />
      <circle cx="56" cy="104" r="3" fill="#fda4af" />
      <circle cx="198" cy="76" r="3" fill="#fcd34d" />

      {/* Shield */}
      <path
        d="M120 18 L162 33 V64 C162 89 144 107 120 118 C96 107 78 89 78 64 V33 Z"
        fill="#0f766e"
      />
      {/* Inner outline for a badge look */}
      <path
        d="M120 28 L153 40 V64 C153 83 139 98 120 107 C101 98 87 83 87 64 V40 Z"
        fill="none"
        stroke="#5eead4"
        strokeWidth="2"
        opacity="0.7"
      />
      {/* Check mark */}
      <path
        d="M102 66 L115 79 L139 52"
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Parent (left) */}
      <circle cx="96" cy="132" r="9" fill="#fcd34d" />
      <rect x="83" y="143" width="26" height="31" rx="13" fill="#fb7185" />

      {/* Child (right) */}
      <circle cx="147" cy="143" r="7" fill="#fcd34d" />
      <rect x="137" y="152" width="20" height="22" rx="10" fill="#38bdf8" />

      {/* Held hands */}
      <path
        d="M106 152 Q122 160 139 158"
        fill="none"
        stroke="#fcd34d"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Home() {
  // Message shown after clicking "Health check"
  const [status, setStatus] = useState('')

  const handleHealthCheck = () => {
    // Placeholder: the backend does not exist yet
    setStatus('Backend is not connected yet.')
  }

  const topButton =
    'min-h-11 rounded-md border border-slate-300 bg-white/90 px-4 hover:border-teal-700'

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-sky-50 via-teal-50 to-amber-50 text-slate-900">
      {/* Soft decorative blobs (purely visual) */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 top-1/3 h-48 w-48 rounded-full bg-rose-200/40 blur-3xl"
        aria-hidden="true"
      />

      {/* Header bar: Health check on the left; Refresh and theme switch on the right */}
      <header className="relative z-10 flex items-center justify-between gap-2 p-4">
        <button onClick={handleHealthCheck} className={topButton}>
          Health check
        </button>
        <div className="flex items-center gap-2">
          <button onClick={() => window.location.reload()} className={topButton}>
            Refresh
          </button>
          {/* Theme switch is always the last button on the right */}
          <ThemeToggle />
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
        {/* Illustration and title sit on the background, above the card */}
        <SafetyIllustration />

        <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-balance text-black sm:text-4xl md:text-5xl">
          Child Safety and Identification Portal
        </h1>

        {/* Card with only Login and Register */}
        <div className="mt-8 w-full max-w-sm rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-teal-900/10 backdrop-blur sm:p-8">
          {status && (
            <p role="status" className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              {status}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/login"
              className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-teal-700 px-6 font-bold text-white shadow-md shadow-teal-900/20 hover:bg-teal-800"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="flex min-h-12 flex-1 items-center justify-center rounded-full border-2 border-teal-700 bg-white px-6 font-bold text-teal-800 hover:bg-teal-50"
            >
              Register
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}