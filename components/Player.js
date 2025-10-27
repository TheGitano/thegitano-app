export default function Player({ videoId }) {
  if(!videoId) return <div className="p-4 text-gitanoMuted">Seleccioná una pista para reproducir</div>
  return (
    <div className="w-full rounded-lg overflow-hidden border border-[#131313]">
      <iframe
        width="100%"
        height="360"
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`}
        title="Reproductor"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
