import { useEffect, useState } from 'react'
import './App.css'

import axios from 'axios'

export default function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])
  const [editId, setEditId] = useState(null)

  const load = async () => {
    const res = await axios.get('https://dot-back-js05.onrender.com/todos')
    setTodos(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  const add = async () => {
    if (!text.trim()) return

    if (editId) {
      await axios.put(`https://dot-back-js05.onrender.com/todos/${editId}`, { text })

      setEditId(null)
    } else {
      await axios.post('https://dot-back-js05.onrender.com/todos', { text })
    }

    setText('')
    load()
  }

  const del = async (id) => {
    await axios.delete(`https://dot-back-js05.onrender.com/todos/${id}`)
    load()
  }

  const done = async (id, value) => {
    await axios.put(`https://dot-back-js05.onrender.com/done/${id}`, { done: value })
    load()
  }

  const edit = (todo) => {
    setText(todo.text)
    setEditId(todo._id)
  }

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={add}>{editId ? 'Update' : 'Add'}</button>
      </div>

      <ul>
        {todos.map((t) => (
          <li key={t._id}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={(e) => done(t._id, e.target.checked)}
            />

            {t.done ? <s>{t.text}</s> : t.text}

            <button onClick={() => edit(t)}>Edit</button>
            <button onClick={() => del(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}     