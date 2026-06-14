import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { task as taskApi } from '../services/api.js'
import styles from './TasksPage.module.css'

const COLORS = ['#4361EE', '#06D6A0', '#EF476F', '#FFD166', '#118AB2', '#073B4C', '#8338EC', '#FB5607']

export default function TasksPage() {
  const { token } = useAuth()
  const [tasks, setTasks] = useState([])        
  const [showForm, setShowForm] = useState(false) 
  const [editTask, setEditTask] = useState(null)  

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState(COLORS[0])

  useEffect(() => { loadTasks() }, [token])

  async function loadTasks() {
    const list = await taskApi.list(token)
    setTasks(list)
  }

  function openAdd() {
    setEditTask(null)          
    setTitle('')
    setDescription('')
    setColor(COLORS[0])
    setShowForm(true)
  }

  function openEdit(t) {
    setEditTask(t)             
    setTitle(t.title)
    setDescription(t.description || '')
    setColor(t.color)
    setShowForm(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!title.trim()) return
    if (editTask) {
      await taskApi.update(token, editTask.id, { title, description, color })
    } else {
      await taskApi.create(token, { title, description, color })
    }
    setShowForm(false)
    loadTasks() 
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this task?')) return
    await taskApi.delete(token, id)
    loadTasks()
  }

  return (
    <div className={styles.page}>
      {/* Title + Add new button */}
      <div className={styles.header}>
        <h2>Tasks</h2>
        <button className={styles.addBtn} onClick={openAdd}>+ Add New</button>
      </div>

      {/* Add/Edit task form */}
      {showForm && (
        <form className={styles.form} onSubmit={handleSave}>
          <div className={styles.field}>
            <label>Task Name</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)}
              placeholder="e.g., Learn React" required />
          </div>
          <div className={styles.field}>
            <label>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)}
              placeholder="Optional description" rows={2} />
          </div>
          <div className={styles.field}>
            <label>Color</label>
            <div className={styles.colorPicker}>
              {COLORS.map(c => (
                <button key={c} type="button"
                  className={`${styles.colorDot} ${c === color ? styles.selected : ''}`}
                  style={{ background: c }}
                  onClick={() => setColor(c)} />
              ))}
            </div>
          </div>
          <div className={styles.formActions}>
            <button type="submit" className={styles.saveBtn}>Save</button>
            <button type="button" className={styles.cancelBtn}
              onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {/* Task list */}
      <ul className={styles.taskList}>
        {tasks.map(t => (
          <li key={t.id} className={styles.taskCard}>
            {/* Task color dot */}
            <span className={styles.dot} style={{ background: t.color }} />
            {/* Task info */}
            <div className={styles.taskInfo}>
              <span className={styles.taskTitle}>{t.title}</span>
              {t.description && <span className={styles.taskDesc}>{t.description}</span>}
            </div>
            {/* Action buttons */}
            <div className={styles.taskActions}>
              <button onClick={() => openEdit(t)} className={styles.editBtn}>Edit</button>
              <button onClick={() => handleDelete(t.id)} className={styles.deleteBtn}>Delete</button>
            </div>
          </li>
        ))}
        {tasks.length === 0 && <p className={styles.empty}>No tasks yet. Click "+ Add New" to get started.</p>}
      </ul>
    </div>
  )
}