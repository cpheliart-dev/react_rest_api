import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import App from './App'
import {ThemeProvider} from './ThemeContext'
import {TasksProvider} from './TasksContext'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <TasksProvider><App/></TasksProvider>
    </ThemeProvider>
  </BrowserRouter>
)
