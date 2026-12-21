import {API_URL} from '../config'

async function request(path, method = 'GET', body, signal) {
  const response = await fetch(API_URL + '/tasks' + path, {
    method, signal,
    headers: body ? {'Content-Type':'application/json'} : {},
    body: body ? JSON.stringify(body) : undefined
  })
  if (!response.ok) throw new Error('Ошибка HTTP ' + response.status)
  if (response.status !== 204) return response.json()
}

export function getTasks(signal, query = '') {
  const text = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const search = text ? '?text_like=' + encodeURIComponent(text) : ''
  return request(search, 'GET', undefined, signal)
}

export const getTask = (id, signal) => request('/' + id, 'GET', undefined, signal)
export const createTask = text => request('', 'POST', {text, done:false})
export const patchTask = (id, changes) => request('/' + id, 'PATCH', changes)
export const deleteTask = id => request('/' + id, 'DELETE')
