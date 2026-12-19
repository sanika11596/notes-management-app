import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('myNotes')
    return savedNotes ? JSON.parse(savedNotes) : []
  })

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem('myNotes', JSON.stringify(notes))
  }, [notes])

  const saveNote = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please enter both title and note.')
      return
    }

    if (editingId) {
      setNotes(notes.map(note =>
        note.id === editingId ? { ...note, title, content } : note
      ))
      setEditingId(null)
    } else {
      setNotes([...notes, { id: Date.now(), title, content }])
    }

    setTitle('')
    setContent('')
  }

  const editNote = (note) => {
    setTitle(note.title)
    setContent(note.content)
    setEditingId(note.id)
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header>
        <h1>My Notes</h1>
        <p>Capture your thoughts, one note at a time.</p>
      </header>

      <section className="note-form">
        <input
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={saveNote}>
          {editingId ? 'Update Note' : 'Save Note'}
        </button>
      </section>

      <section className="notes-section">
        <input
          className="search"
          type="text"
          placeholder="Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h2>Your Notes</h2>

        <div className="notes-list">
          {filteredNotes.map(note => (
            <div className="note-card" key={note.id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <div className="actions">
                <button onClick={() => editNote(note)}>Edit</button>
                <button onClick={() => deleteNote(note.id)}>Delete</button>
              </div>
            </div>
          ))}

          {filteredNotes.length === 0 && (
            <p className="empty">No notes found. Add your first note!</p>
          )}
        </div>
      </section>
    </div>
  )
}

export default App