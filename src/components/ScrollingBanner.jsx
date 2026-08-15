function ScrollingBanner({ text }) {
  return (
    <div className="overflow-hidden text-yellow-500 font-bold text-lg mb-12 bg-green-950/20 border border-yellow-500 rounded-full p-4 shadow-md">
      <div className="whitespace-nowrap animate-marquee inline-block">
        <span className="mx-4">🎁 {text}</span>
        <span className="mx-4">🎁 {text}</span>
        <span className="mx-4">🎁 {text}</span>
      </div>
    </div>
  )
}

export default ScrollingBanner