export default function ResultCard({ item, onPlay, onAdd }) {
  return (
    <div className="flex gap-4 items-center p-3 bg-[#070707] rounded-lg border border-[#121212]">
      <img src={item.thumb} alt="thumb" className="w-28 h-16 object-cover rounded"/>
      <div className="flex-1">
        <div className="font-semibold">{item.title}</div>
        <div className="text-sm text-gitanoMuted">{item.channel}</div>
        <div className="mt-2 flex gap-2">
          <button onClick={()=>onPlay(item)} className="px-3 py-1 rounded bg-transparent border border-[#2b2b2b] text-gitanoAccent">Reproducir</button>
          <button onClick={()=>onAdd(item)} className="px-3 py-1 rounded bg-transparent border border-[#2b2b2b] text-gitanoMuted">+ Playlist</button>
          <a href={`https://www.youtube.com/watch?v=${item.id}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded border border-[#2b2b2b] text-gitanoMuted">Abrir</a>
        </div>
      </div>
    </div>
  )
}
