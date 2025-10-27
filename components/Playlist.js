export default function Playlist({ list, onPlay, onRemove }) {
  return (
    <div className="space-y-2">
      {list.length===0 && <div className="text-gitanoMuted">No hay canciones en la playlist</div>}
      {list.map(i=>(
        <div key={i.id} className="flex items-center gap-3 p-2 bg-[#070707] rounded">
          <img src={i.thumb} className="w-12 h-12 rounded"/>
          <div className="flex-1">
            <div className="font-medium text-sm">{i.title}</div>
            <div className="text-xs text-gitanoMuted">{i.channel}</div>
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={()=>onPlay(i)} className="text-xs px-2 py-1 rounded bg-gitanoAccent text-black">Play</button>
            <button onClick={()=>onRemove(i.id)} className="text-xs px-2 py-1 rounded border">Eliminar</button>
          </div>
        </div>
      ))}
    </div>
  )
}
