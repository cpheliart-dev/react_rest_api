import {useTasks} from '../TasksContext'
import {Link} from 'react-router'
import React, {memo} from 'react'

export const TaskItem = memo(function TaskItem({task, onToggle, onRemove}) {
  const {busy} = useTasks()
  return <li style={{opacity:task.pending ? 0.5 : 1}}>
    <input type="checkbox" aria-label="Выполнено" checked={task.done} disabled={busy || task.pending}
      onChange={()=>onToggle(task)}/>
      <span>{task.pending ? task.text :
        <Link to={'/tasks/'+task.id}>{task.done ? <s>{task.text}</s> : task.text}</Link>}
      </span>
    
    <button disabled={busy || task.pending} aria-label="Удалить задачу" onClick={()=>onRemove(task)}>×</button>
  </li>
})
