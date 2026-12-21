import React, {createContext, useContext, useEffect, useReducer, useState, useRef, useCallback} from 'react'
import {tasksReducer} from './tasksReducer'
import * as api from './api/tasksApi'

const TasksContext = createContext(null)

export function TasksProvider({children}) {
  const [tasks,dispatch] = useReducer(tasksReducer, [])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  const [message,setMessage] = useState('')
  const current = useRef(null)
  const draft = useRef('')

  const loadTasks = useCallback(async () => {
    current.current?.abort()
    const controller = new AbortController()
    current.current = controller
    setLoading(true)
    setError('')
    setMessage('')
    try {
      const tasks = await api.getTasks(controller.signal)
      if (!controller.signal.aborted) dispatch({type:'set',tasks})
    } catch (e) {
      if (!controller.signal.aborted) setError('Не удалось загрузить задачи. Проверьте сервер.')
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
    return () => current.current?.abort()
  }, [loadTasks])

  async function change(operation) {
    setBusy(true)
    setMessage('')
    try {
      dispatch(await operation())
      return true
    } catch {
      setMessage('Изменения не сохранены. Проверьте подключение к API.')
      return false
    } finally {
      setBusy(false)
    }
  }

  function addTask(text) {
    return change(async () => ({type:'add',task:await api.createTask(text)}))
  }
  function updateTask(id,changes) {
    return change(async () => ({type:'update',task:await api.patchTask(id,changes)}))
  }
  function toggleTask(task) {
    return updateTask(task.id,{done:!task.done})
  }
  async function removeTask(task) {
    if (!window.confirm('Удалить задачу «' + task.text + '»?')) return false
    return change(async () => {
      await api.deleteTask(task.id)
      return {type:'remove',id:task.id}
    })
  }
  return <TasksContext.Provider value={{tasks,loading,error,busy,message,draft,
    loadTasks,addTask,updateTask,toggleTask,removeTask,searchTasks:api.getTasks}}>
    {children}
  </TasksContext.Provider>
}

export const useTasks = () => useContext(TasksContext)
