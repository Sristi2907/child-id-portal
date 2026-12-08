import { Link } from 'react-router-dom'
import { ROLE_LABELS } from '../config/menus.js'
import { useConsents } from '../context/ConsentContext.jsx'

// First letters of the first two words of the name, for the avatar
const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

// One small number card. A highlighted card is amber and links to the page that needs action.
function StatCard({ label, value, highlight, to }) {
  const base = 'block rounded-xl border p-5 '

  if (highlight) {
    return (
      <Link
        to={to}
        className={
          base +
          'border-2 border-teal-700 bg-teal-50 hover:bg-teal-200/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/40'
        }
      >
        <p className="text-sm font-bold text-teal-800">{label}</p>
        <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
        <p className="mt-1 text-sm font-bold text-teal-800">Needs your action &rarr;</p>
      </Link>
    )
  }

  return (
    <div className={base + 'border-slate-200 bg-white'}>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  )
}

export default function ProfilePanel({ role, user }) {
  const { requests } = useConsents()

  const rows = [
    ['Name', user.name],
    ['User ID', user.userId],
    ['Mobile no.', user.mobile],
    ['Role', ROLE_LABELS[role]],
  ]

  // Pick the requests that belong to this user, then count them by status
  let mine = []
  if (role === 'parent') {
    mine = requests.filter((r) => r.parentMobile === user.mobile)
  } else if (role === 'operator') {
    mine = requests.filter(
      (r) => r.parentMobile && (!r.operatorId || r.operatorId === user.userId)
    )
  } else {
    mine = requests.filter((r) => r.parentMobile)
  }

  const count = (status) => mine.filter((r) => r.status === status).length

  // Each stat: [label, value, optional link shown when it needs attention]
  const stats =
    role === 'parent'
      ? [
          ['Pending consents', count('Waiting'), '/dashboard/parent/consents'],
          ['Approved', count('Approved')],
          ['Rejected', count('Rejected')],
        ]
      : role === 'operator'
        ? [
            ['Requests sent', mine.length],
            ['Approved', count('Approved')],
            ['Waiting', count('Waiting')],
          ]
        : [
            ['Total requests', mine.length],
            ['Waiting', count('Waiting')],
            ['Approved', count('Approved')],
          ]

  return (
    <div className="max-w-4xl space-y-4">
      {/* Header card: avatar, name and role */}
      <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xl font-bold text-white"
          aria-hidden="true"
        >
          {getInitials(user.name)}
        </div>
        <div>
          <p className="text-xl font-bold">{user.name}</p>
          <p className="text-slate-600">
            {ROLE_LABELS[role]} &middot; {user.userId}
          </p>
        </div>
      </div>

      {/* Quick numbers: the parent's pending card is highlighted when it is above 0 */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value, to]) => (
          <StatCard
            key={label}
            label={label}
            value={value}
            to={to}
            highlight={Boolean(to) && value > 0}
          />
        ))}
      </div>

      {/* Full details */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <dl className="space-y-3">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-slate-500">{label}</dt>
              <dd className="font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}