// Shared soft background (same look as the home page) for every page
export default function PageBackground({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-teal-50 to-amber-50">
      {/* Soft decorative blobs (purely visual) */}
      <div
        className="pointer-events-none fixed -left-24 -top-24 h-72 w-72 rounded-full bg-teal-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed right-1/4 top-1/3 h-48 w-48 rounded-full bg-rose-200/40 blur-3xl"
        aria-hidden="true"
      />

      {/* Page content sits above the blobs */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}