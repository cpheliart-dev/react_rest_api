export function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'set': return action.tasks
    case 'add': return [...tasks, action.task]
    case 'update': return tasks.map(t => t.id === action.task.id ? action.task : t)
    case 'remove': return tasks.filter(t => t.id !== action.id)
    default: return tasks
  }
}
