export default function Header({ title }) {
  return (
    <header className="flex items-center gap-4 p-4 border-b border-gitanoPanel">
      <img src="/logo.png" alt="logo" className="w-12 h-12 rounded-md shadow-lg" />
      <div>
        <h1 className="text-2xl font-semibold text-gitanoAccent">{title}</h1>
        <p className="text-sm text-gitanoMuted">Tu agregador de música libre</p>
      </div>
    </header>
  )
}
