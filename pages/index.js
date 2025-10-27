import { useEffect, useState } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import ResultCard from '../components/ResultCard'
import Player from '../components/Player'
import MiniPlayer from '../components/MiniPlayer'
import Playlist from '../components/Playlist'

export default function Home(){
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [current, setCurrent] = useState(null)
  const [ccOnly, setCcOnly] = useState(false)
  const [playlist, setPlaylist] = useState([])

  useEffect(()=>{
    const saved = localStorage.getItem('tg_playlist_v2')
    if(saved) setPlaylist(JSON.parse(saved))
  },[])
  useEffect(()=> localStorage.setItem('tg_playlist_v2', JSON.stringify(playlist)), [playlist])

  async function onSearch(e){
    e && e.preventDefault()
    if(!q) return
    const url = `/api/search?q=${encodeURIComponent(q)}&cc=${ccOnly? '1':'0'}`
    const res = await fetch(url)
    const data = await res.json()
    const items = (data.items||[]).map(i=>({
      id: i.id.videoId,
      title: i.snippet.title,
      channel: i.snippet.channelTitle,
      thumb: i.snippet.thumbnails?.medium?.url || '/logo.png'
    }))
    setResults(items)
    if(items[0]) {
      setCurrent(items[0])
    }
  }

  function handlePlay(item){
    setCurrent(item)
  }
  function handleAdd(item){
    if(!playlist.find(p=>p.id===item.id)){
      setPlaylist(prev=>[item, ...prev])
    }
  }
  function handleRemove(id){
    setPlaylist(prev=>prev.filter(p=>p.id!==id))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header title={process.env.NEXT_PUBLIC_APP_NAME || 'The Gitano'} />
      <main className="flex-1 p-6 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 space-y-4">
            <SearchBar q={q} setQ={setQ} onSearch={onSearch} ccOnly={ccOnly} setCcOnly={setCcOnly} />
            <div className="space-y-4">
              {results.length===0 && <div className="text-gitanoMuted">Busca algo para empezar — por ejemplo: 'flamenco', 'guitar instrumental', 'jazz cover'</div>}
              {results.map(r=>(
                <ResultCard key={r.id} item={r} onPlay={handlePlay} onAdd={handleAdd} />
              ))}
            </div>
          </section>

          <aside className="space-y-4">
            <div className="bg-[#0b0b0b] p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Reproductor</h3>
              <Player videoId={current?.id} />
            </div>

            <div className="bg-[#0b0b0b] p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Playlist</h3>
              <Playlist list={playlist} onPlay={handlePlay} onRemove={handleRemove} />
            </div>
          </aside>
        </div>
      </main>

      <footer className="p-4 text-center text-sm text-gitanoMuted">Prototype - respetá licencias y TOS. Hecho con ❤️</footer>

      <MiniPlayer current={current} onClose={()=>setCurrent(null)} onPlay={(i)=>handlePlay(i)} />
    </div>
  )
}
