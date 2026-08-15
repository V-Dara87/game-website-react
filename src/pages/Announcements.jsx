import { useEffect, useState } from 'react'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'

const TAG_COLORS = {
  Update: 'bg-yellow-500',
  Devlog: 'bg-blue-500',
  News: 'bg-purple-500',
}

function formatDate(timestamp) {
  if (!timestamp?.toDate) return ''
  return timestamp.toDate().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function Announcements() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const { currentUser } = useAuth()

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAnnouncements(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
      setLoading(false)
    })
    return unsubscribe
  }, [])

  return (
    <section className="bg-green-950 py-16 px-6 pt-24 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-yellow-500 mb-4 text-center">Announcements</h1>

        {!currentUser && (
          <p className="text-gray-400 text-center mb-10">
            Sign up to get emailed whenever a new announcement is posted.
          </p>
        )}

        {loading && <p className="text-gray-400 text-center">Loading announcements...</p>}

        {!loading && announcements.length === 0 && (
          <p className="text-gray-400 text-center">No announcements yet. Check back soon!</p>
        )}

        <div className="flex flex-col gap-6">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="border border-yellow-500/30 rounded-xl p-6 bg-green-900/10 text-left"
            >
              <div className="flex items-center gap-3 mb-3">
                {item.tag && (
                  <span
                    className={`text-xs font-bold text-green-950 px-3 py-1 rounded-full ${
                      TAG_COLORS[item.tag] || 'bg-gray-500'
                    }`}
                  >
                    {item.tag}
                  </span>
                )}
                <span className="text-gray-400 text-sm">{formatDate(item.createdAt)}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{item.title}</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Announcements