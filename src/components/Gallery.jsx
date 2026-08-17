const BASE = import.meta.env.BASE_URL

const GAMEPLAY_VIDEOS = [
  { src: `${BASE}Video/WebsiteDemo1.mp4`, label: 'Gameplay Preview 01' },
  { src: `${BASE}Video/WebsiteDemo2.mp4`, label: 'Gameplay Preview 02' },
]

const STICKERS = [
  { src: `${BASE}Images/Sticker1.png`, alt: 'Game Asset Sticker 1', label: 'Asset Design 01' },
  { src: `${BASE}Images/Sticker2.png`, alt: 'Game Asset Sticker 2', label: 'Asset Design 02' },
  { src: `${BASE}Images/Sticker3.png`, alt: 'Game Asset Sticker 3', label: 'Asset Design 03' },
]

function Gallery() {
  return (
    <section className="bg-green-950 py-16 px-6 pt-24 text-center">
      <h2 className="text-6xl font-bold text-yellow-500 mb-12">Gallery</h2>

      <div className="max-w-6xl mx-auto space-y-12">
        {/* Gameplay Video Showcases */}
        <div>
          <h3 className="text-2xl font-bold text-yellow-500 mb-6 tracking-wide uppercase">
            Gameplay Showcases
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {GAMEPLAY_VIDEOS.map((video) => (
              <div
                key={video.src}
                className="border border-yellow-500/30 rounded-xl overflow-hidden bg-green-900/20 shadow-lg"
              >
                <video controls preload="metadata" className="w-full aspect-video object-cover">
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="p-3 bg-green-900/40 text-sm text-gray-300 font-bold border-t border-yellow-500/20">
                  {video.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Character & Assets Stickers Layout */}
        <div className="pt-6">
          <h3 className="text-2xl font-bold text-yellow-500 mb-6 tracking-wide uppercase">
            Character Assets &amp; Sketches
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STICKERS.map((sticker) => (
              <div
                key={sticker.src}
                className="border border-yellow-500/30 rounded-xl p-4 bg-green-900/10 flex flex-col justify-between items-center group hover:border-yellow-500 transition-all duration-300 shadow-md"
              >
                <div className="w-full aspect-square flex items-center justify-center overflow-hidden rounded-lg">
                  <img
                    src={sticker.src}
                    className="max-w-full max-h-full object-contain transform group-hover:scale-200 transition-transform duration-300"
                    alt={sticker.alt}
                  />
                </div>
                <div className="mt-3 text-sm text-gray-400 font-bold">{sticker.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery