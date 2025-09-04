import React, { useEffect, useState } from 'react'
import API, { apiFetch } from '../api.js'

export default function Home(){
  const [courses, setCourses] = useState([])

  useEffect(() => {
    fetch(API + '/courses/').then(r => r.json()).then(data => setCourses(data.results)).catch(console.error)
  }, [])
console.log(courses) 
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map(c => (
        <a key={c.id} href={`#/course/${c.id}`} className="card">
          <h3 className="text-lg font-semibold">{c.title}</h3>
          <p className="text-sm opacity-80">{c.description}</p>
          <div className="mt-2 text-xs">Language: {c.language} • {c.grade}</div>
        </a>
      ))}
    </div>
  )
}
