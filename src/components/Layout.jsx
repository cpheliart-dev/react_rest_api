import {useTasks} from '../TasksContext'
import React, {useContext} from 'react'
import {NavLink, Outlet} from 'react-router'
import {ThemeContext} from '../ThemeContext'
import {useOnlineStatus} from '../hooks/useOnlineStatus'

export default function Layout() {
  const {theme,setTheme} = useContext(ThemeContext)
  const {loading,error,loadTasks,message} = useTasks()
  const online = useOnlineStatus()
  const dark = theme==='dark'
  return <section>
    <header><h1>Менеджер задач</h1>
      <button onClick={()=>setTheme(dark?'light':'dark')}>{dark?'☀ Светлая':'☾ Тёмная'}</button>
    </header>
    <nav className="menu">
      <NavLink to="/" end>Задачи</NavLink>
      <NavLink to="/about">О приложении</NavLink>
    </nav>
    <p role="status">{online?'🟢 Онлайн':'🔴 Нет сети'}</p>
    {message && <strong role="alert">{message}</strong>}
    {error ? <><p role="alert">{error}</p><button onClick={loadTasks}>Повторить</button></>
      : loading ? <p>Загружаем задачи…</p> : <Outlet/>}
  </section>
}
