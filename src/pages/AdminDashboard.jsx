import { useEffect, useState } from 'react'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'

const TAGS = ['Update', 'Devlog', 'News']
const EMPTY_FORM = { title: '', body: '', tag: 'Update' }

function AdminDashboard() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const { currentUser, logOut } = useAuth()

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAnnouncements(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return unsubscribe
  }, [])

  function startEdit(item) {
    setEditingId(item.id)
    setForm({ title: item.title, body: item.body, tag: item.tag || 'Update' })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(EMPTY_FORM)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      if (editingId) {
        // Update
        await updateDoc(doc(db, 'announcements', editingId), {
          title: form.title,
          body: form.body,
          tag: form.tag,
        })
      } else {
        // Create — this write is what the Cloud Function listens for
        // to trigger the "new announcement" email blast to subscribers.
        await addDoc(collection(db, 'announcements'), {
          title: form.title,
          body: form.body,
          tag: form.tag,
          createdBy: currentUser.uid,
          createdAt: serverTimestamp(),
        })
      }
      setForm(EMPTY_FORM)
      setEditingId(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this announcement? This cannot be undone.')) return
    try {
      await deleteDoc(doc(db, 'announcements', id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="bg-green-950 py-16 px-6 pt-24 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-yellow-500">Admin Dashboard</h1>
          <button
            onClick={logOut}
            className="text-sm text-gray-400 hover:text-yellow-500 border border-yellow-500/30 rounded-full px-4 py-2 transition-colors duration-200"
          >
            Log Out
          </button>
        </div>

        {/* Create / Edit form */}
        <form
          onSubmit={handleSubmit}
          className="border border-yellow-500/30 rounded-xl p-6 bg-green-900/10 mb-10 flex flex-col gap-4 text-left"
        >
          <h2 className="text-xl font-bold text-white">
            {editingId ? 'Edit Announcement' : 'New Announcement'}
          </h2>

          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded p-2">
              {error}
            </p>
          )}

          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          />

          <textarea
            placeholder="Body"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            required
            rows={5}
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500 resize-y"
          />

          <select
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          >
            {TAGS.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-yellow-500 text-green-950 font-bold py-2 px-6 rounded-full hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Post Announcement'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="text-gray-400 hover:text-white font-bold py-2 px-6 rounded-full border border-yellow-500/30 transition-colors duration-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List with edit/delete controls */}
        {loading && <p className="text-gray-400 text-center">Loading...</p>}

        <div className="flex flex-col gap-4">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="border border-yellow-500/30 rounded-xl p-5 bg-green-900/10 text-left flex justify-between items-start gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-yellow-500 uppercase">{item.tag}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm mt-1 line-clamp-2">{item.body}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => startEdit(item)}
                  className="text-sm text-yellow-500 hover:text-yellow-600 border border-yellow-500/30 rounded-full px-4 py-1.5 transition-colors duration-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-sm text-red-400 hover:text-red-300 border border-red-500/30 rounded-full px-4 py-1.5 transition-colors duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard