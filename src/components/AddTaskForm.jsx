import React, {useActionState, useId} from 'react'
import {useFormStatus} from 'react-dom'
import {useTasks} from '../TasksContext'

function SubmitButton() {
  const {pending} = useFormStatus()
  const {busy} = useTasks()
  return <button disabled={pending || busy}>{pending ? 'Сохраняем…' : 'Добавить'}</button>
}

export function AddTaskForm({onOptimistic}) {
  const id = useId()
  const {draft,addTask,busy} = useTasks()
  const [state,action] = useActionState(async (_,data) => {
    const text = data.get('text').trim()
    if (!text) return 'Введите текст задачи'
    onOptimistic({id:'pending',text,done:false,pending:true})
    const saved = await addTask(text)
    draft.current = saved ? '' : text
    return ''
  },'')
  return <form action={action}>
    <label className="title" htmlFor={id}>Новая задача</label>
    <input id={id} name="text" defaultValue={draft.current} readOnly={busy}
      onChange={event=>draft.current=event.target.value} placeholder="Введите задачу"/>
    <SubmitButton/>
    {state && <strong role="alert">{state}</strong>}
  </form>
}
