const SOCIAL_LINKS = [
  { href: 'https://www.tiktok.com/@tobymartinegamedev', label: 'TikTok' },
  { href: 'https://x.com/', label: 'X (Twitter)' },
  { href: 'https://www.youtube.com/', label: 'YouTube' },
  { href: 'https://discord.com/', label: 'Discord' },
]

function Contact() {
  return (
    <section id="contact" className="bg-green-950 py-16 px-6 text-center">
      <h2 className="text-6xl font-bold text-yellow-500 mb-6">Contact</h2>
      <p className="text-gray-200 max-w-2xl mx-auto mb-10 text-lg">
        Got questions, feedback, or just want to say hi? Reach out through any of the channels
        below — I'd love to hear from you.
      </p>

      <div className="max-w-md mx-auto flex flex-col gap-4">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent text-yellow-500 border-2 border-yellow-500 font-bold py-3 px-8 rounded-full hover:bg-yellow-500 hover:text-green-950 shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="mt-12">
        <img
          src="/Images/QRCode.png"
          alt="Scan to follow Project Antho"
          className="w-40 h-40 mx-auto rounded-lg border-2 border-yellow-500 shadow-lg"
        />
        <p className="text-gray-400 text-sm mt-3">Scan to follow the journey</p>
      </div>
    </section>
  )
}

export default Contact