import React from 'react'
import {Link,useNavigate,useParams} from 'react-router'
import {useTasks} from '../TasksContext'

export default function TaskPage() {
  const {id} = useParams()
  const navigate = useNavigate()
  const {tasks,busy,toggleTask,removeTask} = useTasks()
  const task = tasks.find(t=>String(t.id) === id)
  if (!task) return <><h2>Задача не найдена</h2><Link to="/">К задачам</Link></>

  async function remove() {
    if (await removeTask(task)) navigate('/')
  }
  return <>
    <h2>{task.text}</h2>
    <p>Статус — {task.done ? 'выполнена' : 'активна'}</p>
    <footer>
      <button disabled={busy} onClick={()=>toggleTask(task)}>{task.done?'Вернуть в работу':'Выполнить'}</button>
      <button disabled={busy} onClick={()=>navigate('/tasks/'+task.id+'/edit')}>Редактировать</button>
      <button disabled={busy} onClick={remove}>Удалить</button>
      <button onClick={()=>navigate(-1)}>Назад</button>
    </footer>
  </>
}
