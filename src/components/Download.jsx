const ROADMAP_PHASES = [
  {
    phase: 'Phase 1',
    title: 'Core Combat Prototype',
    status: 'Completed',
    statusColor: 'bg-green-500',
    description:
      'Built the foundational parry system, basic enemy AI, and core movement mechanics.',
  },
  {
    phase: 'Phase 2',
    title: 'Level Design & World Building',
    status: 'In Progress',
    statusColor: 'bg-yellow-500',
    description:
      'Designing the interconnected Metroidvania map, environmental art, and Khmer-inspired ruins.',
  },
  {
    phase: 'Phase 3',
    title: 'Boss Fights & Ability Unlocks',
    status: 'Upcoming',
    statusColor: 'bg-gray-500',
    description:
      'Implementing signature boss encounters and the modular ability unlock system (dash, wall jump, double jump).',
  },
  {
    phase: 'Phase 4',
    title: 'Steam Demo Release',
    status: 'Upcoming',
    statusColor: 'bg-gray-500',
    description:
      'Polishing a vertical slice of the game and releasing a free playable demo on Steam.',
  },
]

function RoadmapCard({ item }) {
  return (
    <div className="border border-yellow-500/30 rounded-xl p-6 bg-green-900/10 text-left flex flex-col gap-3 hover:border-yellow-500 transition-all duration-300 shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-yellow-500 uppercase tracking-wide">
          {item.phase}
        </span>
        <span
          className={`text-xs font-bold text-green-950 px-3 py-1 rounded-full ${item.statusColor}`}
        >
          {item.status}
        </span>
      </div>
      <h3 className="text-xl font-bold text-white">{item.title}</h3>
      <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
    </div>
  )
}

function Download() {
  return (
    <section id="download" className="bg-green-900 py-16 px-6 text-center">
      <h2 className="text-6xl font-bold text-yellow-500 mb-6">Download</h2>
      <p className="text-gray-200 max-w-2xl mx-auto mb-12 text-lg">
        Project Antho is currently in active development. Wishlist us on Steam to be notified
        the moment the demo drops!
      </p>

      <div className="flex justify-center mb-16">
        <a
          href="https://store.steampowered.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-yellow-500 text-green-950 font-bold py-4 px-10 rounded-full hover:bg-yellow-600 shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 text-lg"
        >
          Wishlist on Steam
        </a>
      </div>

      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-yellow-500 mb-8 tracking-wide uppercase">
          Development Roadmap
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ROADMAP_PHASES.map((item) => (
            <RoadmapCard key={item.phase} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Download