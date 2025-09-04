import React, { useEffect, useState } from 'react'
import { apiFetch } from '../api.js'

export default function Course(){
  const id = window.location.hash.split('/').pop()
  const [course, setCourse] = useState(null)

  useEffect(() => { apiFetch(`/courses/${id}/`).then(setCourse).catch(console.error) }, [id])

  if(!course) return <div>Loading...</div>
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold">{course.title}</h1>
        <p>{course.description}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {course.lessons.map(l => (
          <a key={l.id} href={`#/lesson/${l.id}`} className="card">
            <h3 className="font-semibold">{l.title}</h3>
            <div className="text-sm opacity-70">{Math.round(l.duration_sec/60)} mins</div>
          </a>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {course.quizzes.map(q => (
          <a key={q.id} href={`#/quiz/${q.id}`} className="card">
            <h3 className="font-semibold">{q.title}</h3>
            <div className="text-sm opacity-70">{q.questions.length} questions</div>
          </a>
        ))}
      </div>
    </div>
  )
}
