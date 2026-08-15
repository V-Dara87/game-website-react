import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const BASE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/download', label: 'Download' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/contact', label: 'Contact' },
]

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser, isAdmin, logOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogOut() {
    await logOut()
    setMenuOpen(false)
    navigate('/')
  }

  const navLinks = isAdmin
    ? [...BASE_LINKS, { to: '/admin', label: 'Admin' }]
    : BASE_LINKS

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-green-950 shadow">
      <Link to="/" className="text-3xl font-bold text-yellow-500">
        Project Antho
      </Link>

      <button
        id="menu-btn"
        className="md:hidden text-yellow-500 hover:text-yellow-600 text-3xl leading-none"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        &#9776;
      </button>

      <ul className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `transition-colors duration-200 ${
                  isActive
                    ? 'text-yellow-600 font-bold border-b-2 border-yellow-500'
                    : 'text-yellow-500 hover:text-yellow-600'
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
        <li>
          {currentUser ? (
            <button
              onClick={handleLogOut}
              className="text-yellow-500 hover:text-yellow-600 border border-yellow-500/50 rounded-full px-4 py-1.5 text-sm transition-colors duration-200"
            >
              Log Out
            </button>
          ) : (
            <Link
              to="/login"
              className="text-yellow-500 hover:text-yellow-600 border border-yellow-500/50 rounded-full px-4 py-1.5 text-sm transition-colors duration-200"
            >
              Log In
            </Link>
          )}
        </li>
      </ul>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-0 absolute top-full left-0 w-full bg-green-950 shadow-lg border-t border-yellow-500/30">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `mobile-link block px-6 py-4 border-b border-yellow-500/20 transition-colors duration-200 ${
                    isActive
                      ? 'bg-green-900 text-yellow-600 font-bold'
                      : 'text-yellow-500 hover:bg-green-900 hover:text-yellow-600'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            {currentUser ? (
              <button
                onClick={handleLogOut}
                className="block w-full text-left px-6 py-4 text-yellow-500 hover:bg-green-900 hover:text-yellow-600 transition-colors duration-200"
              >
                Log Out
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 text-yellow-500 hover:bg-green-900 hover:text-yellow-600 transition-colors duration-200"
              >
                Log In
              </Link>
            )}
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Nav