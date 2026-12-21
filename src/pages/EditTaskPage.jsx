import React, {useState} from 'react'
import {Link,useNavigate,useParams} from 'react-router'
import {useTasks} from '../TasksContext'

export default function EditTaskPage() {
  const {id} = useParams()
  const {tasks} = useTasks()
  const task = tasks.find(t=>String(t.id) === id)
  if (!task) return <><h2>Задача не найдена</h2><Link to="/">К задачам</Link></>
  return <EditForm key={task.id} task={task}/>
}

function EditForm({task}) {
  const [text,setText] = useState(task.text)
  const {busy,updateTask} = useTasks()
  const navigate = useNavigate()
  const path = '/tasks/'+task.id
  async function save(event) {
    event.preventDefault()
    if (text.trim() && await updateTask(task.id,{text:text.trim()})) navigate(path)
  }
  return <>
    <h2>Редактирование задачи</h2>
    <form onSubmit={save}>
      <input aria-label="Название" value={text} onChange={e=>setText(e.target.value)} disabled={busy}/>
      <button disabled={busy || !text.trim()}>Сохранить</button>
      <Link to={path}>Отмена</Link>
    </form>
  </>
}
