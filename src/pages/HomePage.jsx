import React, {Suspense,useEffect,useOptimistic,useRef,useState} from 'react'
import {useSearchParams} from 'react-router'
import {useTasks} from '../TasksContext'
import {TaskList} from '../components/TaskList'
import {AddTaskForm} from '../components/AddTaskForm'
import {SearchBox} from '../components/SearchBox'
import {TipOfDay} from '../components/TipOfDay'
import {useDebounce} from '../hooks/useDebounce'
import {fetchTip} from '../api'

const tipPromise = fetchTip()

export default function HomePage() {
  const {tasks,busy,loadTasks,toggleTask,removeTask,searchTasks} = useTasks()
  const [optimistic,addPending] = useOptimistic(tasks,(list,task)=>[...list,task])
  const [params,setParams] = useSearchParams()
  const raw = params.get('filter')
  const filter = ['active','done'].includes(raw) ? raw : 'all'
  const tabs = {all:'Все',active:'Активные',done:'Готовые'}
  const [query,setQuery] = useState('')
  const [server,setServer] = useState(false)
  const [matches,setMatches] = useState([])
  const [status,setStatus] = useState('')
  const [order,setOrder] = useState('asc')
  const search = useRef(null)
  const term = useDebounce(query.trim(),300)

  useEffect(()=>{
    if (!server || !term) {
      setStatus('')
      return
    }
    const controller = new AbortController()
    setStatus('Идёт поиск…')
    searchTasks(controller.signal,term).then(result=>{
      if (controller.signal.aborted) return
      setMatches(result.map(t=>t.id))
      setStatus('')
    }).catch(()=>{
      if (!controller.signal.aborted) setStatus('Не удалось выполнить поиск')
    })
    return ()=>controller.abort()
  },[term,server,tasks,searchTasks])

  const done = tasks.filter(t=>t.done).length
  const visible = optimistic.filter(task=>{
    const found = server && term && !task.pending ? matches.includes(task.id)
      : task.text.toLowerCase().includes(term.toLowerCase())
    return found && (filter==='all' || task.done===(filter==='done'))
  }).sort((a,b)=>a.text.localeCompare(b.text,'ru')*(order==='asc'?1:-1))

  return <>
    <Suspense fallback={<p>Загружаем совет…</p>}>
      <TipOfDay promise={tipPromise}/>
    </Suspense>
    <AddTaskForm onOptimistic={addPending}/>
    <div>
      <SearchBox ref={search} query={query} setQuery={setQuery}/>
      <button onClick={()=>{search.current.clear();search.current.focus()}}>Сбросить</button>
    </div>
    <div>
      <select aria-label="Где искать" value={server?'server':'client'} onChange={e=>setServer(e.target.value==='server')}>
        <option value="client">В браузере</option>
        <option value="server">На сервере</option>
      </select>
      <select aria-label="Сортировка" value={order} onChange={e=>setOrder(e.target.value)}>
        <option value="asc">От А до Я</option><option value="desc">От Я до А</option>
      </select>
      <button disabled={busy} onClick={loadTasks}>Обновить список</button>
    </div>
    <nav>{Object.entries(tabs).map(([key,title])=>
      <button key={key} aria-pressed={filter===key}
        onClick={()=>setParams(key==='all'?{}:{filter:key})}>{title}</button>)}</nav>
    <p>Всего: {tasks.length} · Выполнено: {done} · Активно: {tasks.length-done}</p>
    {status ? <p>{status}</p> : visible.length ?
      <TaskList tasks={visible} onToggle={toggleTask} onRemove={removeTask}/> :
      <p>{tasks.length?'Ничего не найдено':'Задач пока нет'}</p>}
  </>
}
