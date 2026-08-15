function Footer() {
  return (
    <footer className="bg-green-950 border-t border-yellow-500/20 py-6 px-6 text-center">
      <p className="text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Project Antho. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer