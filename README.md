# 🦅 𝓣𝓽ͭ𝓱ͪ𝓮ͤ𝓖𝓲𝓽ͭ𝓪ͣ𝓷𝓸 🦅 - Full Prototype (Next.js + Tailwind)

Este proyecto es un prototipo profesional **modo oscuro** que indexa y reproduce contenido disponible públicamente (YouTube, Free sources) mediante embeds.  
Incluye una UI tipo Spotify, buscador, player en página y mini-player persistente, y playlists locales.

## Características incluidas
- Búsqueda con YouTube Data API (proxy server-side en `/api/search`).
- Filtro "Solo Creative Commons".
- Reproductor embebido (YouTube iframe) con mini-player.
- Guardado de playlists en localStorage.
- Responsive (móvil/desktop).
- TailwindCSS para estilo profesional con acentos dorados.

## Cómo usar
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear `.env.local` a partir de `.env.example` y agregar tu `YT_API_KEY`.
3. Correr en modo desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir `http://localhost:3000`

## Notas importantes
- Este proyecto **no** aloja contenido audiovisual. Utiliza embeds o enlaces a YouTube y otras fuentes.  
- Respetá los Términos de Servicio y las licencias de cada contenido.
- Para producción: considera añadir autenticación, base de datos y caching para la API.

