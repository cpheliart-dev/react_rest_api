import React from 'react'
import {Link} from 'react-router'

export default function NotFoundPage() {
  return <>
    <h2>404 — страница не найдена</h2>
    <p>Проверьте адрес или вернитесь к списку задач.</p>
    <Link to="/">К задачам</Link>
  </>
}
