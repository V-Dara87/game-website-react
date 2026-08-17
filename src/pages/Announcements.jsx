import { useEffect, useState } from 'react'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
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

function CommentSection({ announcementId }) {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [text, setText] = useState('')
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState('')
  const { currentUser, isAdmin } = useAuth()

  useEffect(() => {
    const q = query(
      collection(db, 'announcements', announcementId, 'comments'),
      orderBy('createdAt', 'asc')
    )
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setComments(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return unsubscribe
  }, [announcementId])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    setError('')
    setPosting(true)
    try {
      await addDoc(collection(db, 'announcements', announcementId, 'comments'), {
        text: text.trim(),
        authorId: currentUser.uid,
        authorName: currentUser.displayName || currentUser.email.split('@')[0],
        createdAt: serverTimestamp(),
      })
      setText('')
    } catch (err) {
      setError(err.message)
    } finally {
      setPosting(false)
    }
  }

  async function handleDelete(commentId) {
    if (!window.confirm('Delete this comment?')) return
    try {
      await deleteDoc(doc(db, 'announcements', announcementId, 'comments', commentId))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="mt-6 pt-6 border-t border-yellow-500/20">
      {!loading && comments.length > 0 && (
        <div className="flex flex-col gap-3 mb-4">
          {comments.map((c) => (
            <div key={c.id} className="flex justify-between items-start gap-3">
              <div>
                <span className="text-yellow-500 text-sm font-bold">{c.authorName}</span>{' '}
                <span className="text-gray-500 text-xs">{formatDate(c.createdAt)}</span>
                <p className="text-gray-300 text-sm mt-0.5">{c.text}</p>
              </div>
              {currentUser && (c.authorId === currentUser.uid || isAdmin) && (
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-xs text-red-400 hover:text-red-300 shrink-0"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-400 text-xs mb-2">{error}</p>}

      {currentUser ? (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
            className="flex-1 bg-green-950 border border-yellow-500/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500"
          />
          <button
            type="submit"
            disabled={posting || !text.trim()}
            className="bg-yellow-500 text-green-950 font-bold text-sm py-2 px-4 rounded-full hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50"
          >
            {posting ? 'Posting...' : 'Post'}
          </button>
        </form>
      ) : (
        <p className="text-gray-500 text-xs">Log in to leave a comment.</p>
      )}
    </div>
  )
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
            Sign up to keep up with the latest news and updates.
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

              <CommentSection announcementId={item.id} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Announcements