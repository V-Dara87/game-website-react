import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

const TAG_COLORS = {
  Update: 'bg-yellow-500',
  Devlog: 'bg-blue-500',
  News: 'bg-purple-500',
}

function formatDate(timestamp) {
  if (!timestamp?.toDate) return ''
  return timestamp.toDate().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function LatestAnnouncements({ count = 3 }) {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(
      collection(db, 'announcements'),
      orderBy('createdAt', 'desc'),
      limit(count)
    )
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAnnouncements(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
      setLoading(false)
    })
    return unsubscribe
  }, [count])

  if (!loading && announcements.length === 0) return null

  return (
    <section className="bg-green-950 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-500">
            Latest Announcements
          </h2>
          <Link
            to="/announcements"
            className="text-sm text-yellow-500 hover:text-yellow-600 border border-yellow-500/50 rounded-full px-4 py-2 transition-colors duration-200 whitespace-nowrap"
          >
            View All
          </Link>
        </div>

        {loading && <p className="text-gray-400 text-center">Loading...</p>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="border border-yellow-500/30 rounded-xl p-5 bg-green-900/10 text-left flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                {item.tag && (
                  <span
                    className={`text-xs font-bold text-green-950 px-3 py-1 rounded-full ${
                      TAG_COLORS[item.tag] || 'bg-gray-500'
                    }`}
                  >
                    {item.tag}
                  </span>
                )}
                <span className="text-gray-400 text-xs">{formatDate(item.createdAt)}</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 flex-1">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LatestAnnouncements