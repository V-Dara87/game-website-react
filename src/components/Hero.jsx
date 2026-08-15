import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden px-6 pt-20">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/Images/VideoPoster.png"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/Video/WebsiteDemo1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center">
        <p className="text-2xl font-bold text-yellow-500 mb-4 bg-green-900/80 border-2 border-yellow-500 inline-block p-2 rounded-lg backdrop-blur-sm">
          Steam
        </p>
        <h1 className="text-6xl md:text-8xl font-bold text-yellow-500 drop-shadow-lg tracking-wider">
          PROJECT ANTHO
        </h1>
        <p className="text-xl md:text-2xl font-bold text-gray-200 mt-6 mb-8 max-w-2xl drop-shadow">
          An upcoming 2D Metroidvania title focused on hardcore, rhythmic parry combat.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://www.tiktok.com/@tobymartinegamedev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-500 text-green-950 font-bold py-3 px-8 rounded-full hover:bg-yellow-600 shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Follow us on TikTok
          </a>
          <Link
            to="/about"
            className="inline-block bg-transparent text-yellow-500 border-2 border-yellow-500 font-bold py-3 px-8 rounded-full hover:bg-yellow-500 hover:text-green-950 shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero