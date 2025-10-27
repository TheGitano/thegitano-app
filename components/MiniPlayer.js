export default function MiniPlayer({ current, onClose, onPlay }) {
  if(!current) return null
  return (
    <div className="fixed bottom-4 right-4 w-80 p-3 bg-[#0c0c0c] border border-[#1a1a1a] rounded-xl shadow-xl flex items-center gap-3 z-50">
      <img src={current.thumb} alt="t" className="w-14 h-14 rounded"/>
      <div className="flex-1">
        <div className="font-semibold text-sm">{current.title}</div>
        <div className="text-xs text-gitanoMuted">{current.channel}</div>
        <div className="mt-2 flex gap-2">
          <button onClick={()=>onPlay(current)} className="text-sm px-2 py-1 rounded bg-gitanoAccent text-black">Play</button>
          <button onClick={onClose} className="text-sm px-2 py-1 rounded border border-[#222]">Cerrar</button>
        </div>
      </div>
    </div>
  )
}
