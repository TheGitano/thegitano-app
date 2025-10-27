export default function SearchBar({ q, setQ, onSearch, ccOnly, setCcOnly }) {
  return (
    <form onSubmit={onSearch} className="flex gap-3 items-center w-full">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar artista, canción o álbum" className="flex-1 px-4 py-3 rounded-lg bg-[#0b0b0b] border border-[#1a1a1a] focus:outline-none" />
      <label className="flex items-center gap-2 text-sm text-gitanoMuted">
        <input type="checkbox" checked={ccOnly} onChange={e=>setCcOnly(e.target.checked)} />
        Solo CC
      </label>
      <button className="px-4 py-2 rounded-lg bg-gradient-to-b from-[#f6c36b] to-[#d9a84a] text-black font-semibold">Buscar</button>
    </form>
  )
}
