import { useEffect, useState } from 'react'

// Items shown per role. Parent and admin lists can be extended later.
const ITEMS = {
  operator: [
    { key: 'api', label: 'Backend API', hint: 'Server that stores and serves all data' },
    { key: 'db', label: 'Database', hint: 'Where child records are saved' },
    { key: 'scanner', label: 'Fingerprint scanner', hint: 'Needed to capture left and right fingerprints' },
    { key: 'device', label: 'Linked device (MAC)', hint: 'Device linked from the New child form' },
    { key: 'consent', label: 'Consent service', hint: 'Sends consent requests to the parent' },
  ],
  default: [
    { key: 'api', label: 'Backend API', hint: 'Server that stores and serves all data' },
  ],
}

const STYLES = {
  Online: 'bg-green-100 text-green-900',
  Offline: 'bg-red-100 text-red-900',
  Checking: 'bg-amber-100 text-amber-800',
}

function StatusPill({ status }) {
  return (
    <span className={'rounded-full px-3 py-0.5 text-sm font-bold ' + STYLES[status]}>
      {status === 'Checking' ? 'Checking...' : status}
    </span>
  )
}

export default function SystemHealth({ role = 'operator' }) {
  const items = ITEMS[role] || ITEMS.default

  // Every item starts as "Checking" until the first check finishes
  const [statuses, setStatuses] = useState({})
  const [checking, setChecking] = useState(true)
  const [lastChecked, setLastChecked] = useState('')

  const runCheck = () => {
    setChecking(true)
    // Placeholder: the backend and devices do not exist yet, so everything is Offline.
    // Replace this with real API calls later.
    setTimeout(() => {
      const next = {}
      items.forEach((item) => {
        next[item.key] = 'Offline'
      })
      setStatuses(next)
      setLastChecked(new Date().toLocaleTimeString())
      setChecking(false)
    }, 800)
  }

  // Run one check when the page opens
  useEffect(() => {
    runCheck()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const offlineCount = items.filter((i) => statuses[i.key] === 'Offline').length

  return (
    <div className="max-w-2xl">
      {/* Summary line */}
      {!checking && (
        <p
          role="status"
          className={
            'mb-4 rounded-md p-3 text-sm ' +
            (offlineCount === 0 ? 'bg-green-50 text-green-900' : 'bg-amber-50 text-amber-800')
          }
        >
          {offlineCount === 0
            ? 'All systems are working.'
            : `${offlineCount} of ${items.length} items are not connected yet (simulated).`}
        </p>
      )}

      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {items.map((item) => (
          <li key={item.key} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-bold">{item.label}</p>
              <p className="text-sm text-slate-600">{item.hint}</p>
            </div>
            <StatusPill status={checking ? 'Checking' : statuses[item.key]} />
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={runCheck}
          disabled={checking}
          className="min-h-11 rounded-md border border-slate-300 px-4 font-bold hover:border-teal-700 disabled:opacity-60"
        >
          {checking ? 'Checking...' : 'Check again'}
        </button>
        {lastChecked && (
          <span className="text-sm text-slate-600">Last checked: {lastChecked}</span>
        )}
      </div>
    </div>
  )
}