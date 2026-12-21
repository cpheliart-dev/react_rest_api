import EditTaskPage from './pages/EditTaskPage'
import React from 'react'
import {Routes, Route} from 'react-router'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import TaskPage from './pages/TaskPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return <Routes>
    <Route element={<Layout/>}>
      <Route index element={<HomePage/>}/>
      <Route path="about" element={<AboutPage/>}/>
      <Route path="tasks/:id/edit" element={<EditTaskPage/>}/>
      <Route path="tasks/:id" element={<TaskPage/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Route>
  </Routes>
}
