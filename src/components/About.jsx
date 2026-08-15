import ScrollingBanner from './ScrollingBanner'

const INFO_CARDS = [
  {
    title: 'What is Project Antho?',
    type: 'paragraph',
    content:
      'Project Antho is an upcoming 2D Metroidvania title focused on hardcore, rhythmic parry combat. The game is set in an apocalyptic sci-fi world blended with elements of Khmer culture.',
  },
  {
    title: 'World Lore',
    type: 'paragraph',
    content:
      'Long ago, a massive disaster destroyed the world. Now, nature and advanced technology have grown together. Dark ruins are filled with glowing plants, high-tech machines, and Khmer-style structures. It is a beautiful but dangerous place to explore.',
  },
  {
    title: 'Hardcore Combat',
    type: 'list',
    listStyle: 'disc',
    items: [
      { label: 'Mechanics:', text: 'Parries (Left, Right, Hold) + Counter Attacks.' },
      { label: 'Combat Style:', text: 'Consistent, fast-paced rhythm fighting.' },
      {
        label: 'The Challenge:',
        text: 'Surviving chaotic enemy patterns through pure reflex and precision.',
      },
    ],
  },
  {
    title: 'Game Details',
    type: 'list',
    listStyle: 'none',
    items: [
      { label: 'Genre:', text: '2D Action Metroidvania / Rhythm Combat' },
      { label: 'Players:', text: '1 Player (Single-player)' },
      { label: 'Platform:', text: 'PC (Steam)' },
      { label: 'Input Support:', text: 'Full Controller & Keyboard support' },
    ],
  },
]

const MIN_SPECS = [
  { label: 'OS:', text: 'Windows 10 (64-bit)' },
  { label: 'Processor:', text: 'Intel Core i3 / AMD FX-4350' },
  { label: 'Memory:', text: '4 GB RAM' },
  { label: 'Graphics:', text: 'Nvidia GTX 650 / AMD Radeon HD 7750 (1GB VRAM)' },
  { label: 'DirectX:', text: 'Version 11' },
  { label: 'Storage:', text: '2 GB available space' },
]

const REC_SPECS = [
  { label: 'OS:', text: 'Windows 10/11 (64-bit)' },
  { label: 'Processor:', text: 'Intel Core i5 / AMD Ryzen 3' },
  { label: 'Memory:', text: '8 GB RAM' },
  { label: 'Graphics:', text: 'Nvidia GTX 1050 Ti / AMD RX 560 (2GB VRAM)' },
  { label: 'DirectX:', text: 'Version 11' },
  { label: 'Storage:', text: '2 GB available space (SSD Recommended)' },
]

function SpecList({ title, specs }) {
  return (
    <div>
      <h4 className="text-lg font-bold text-yellow-500 mb-3 border-b border-yellow-500/30 pb-1">
        {title}
      </h4>
      <ul className="space-y-1.5 text-sm">
        {specs.map((spec) => (
          <li key={spec.label}>
            <span className="font-bold text-yellow-500">{spec.label}</span> {spec.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

function InfoCard({ card }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-xl font-bold bg-yellow-500 text-green-950 border border-yellow-500 rounded-full inline-block p-4 self-center shadow-md">
        {card.title}
      </h3>

      {card.type === 'paragraph' && (
        <p className="text-white border border-yellow-500 rounded-xl text-left p-4 mt-4 flex-1 text-base leading-relaxed">
          {card.content}
        </p>
      )}

      {card.type === 'list' && (
        <ul
          className={`text-white border border-yellow-500 rounded-xl text-left p-4 mt-4 flex-1 ${
            card.listStyle === 'disc'
              ? 'list-disc list-inside space-y-2'
              : 'list-none space-y-3'
          }`}
        >
          {card.items.map((item) => (
            <li key={item.label}>
              <span className="font-bold text-yellow-500">{item.label}</span> {item.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function About() {
  return (
    <section id="about" className="bg-green-900 text-center py-16 px-6">
      <h2 className="text-6xl font-bold text-yellow-500 mb-12">About</h2>

      <ScrollingBanner text="Welcome to Project Antho!" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {INFO_CARDS.map((card) => (
          <InfoCard key={card.title} card={card} />
        ))}
      </div>

      <div className="flex flex-col max-w-6xl mx-auto mt-12">
        <h3 className="text-xl font-bold bg-yellow-500 text-green-950 border border-yellow-500 rounded-full inline-block p-4 self-center shadow-md">
          System Requirements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 border border-yellow-500 rounded-xl p-6 text-left text-white">
          <SpecList title="Minimum Specifications" specs={MIN_SPECS} />
          <SpecList title="Recommended Specifications" specs={REC_SPECS} />
        </div>
      </div>
    </section>
  )
}

export default About