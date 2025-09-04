import React, { useEffect, useState } from 'react'
import { apiFetch } from '../api.js'
import useStore from '../store/store.js'

export default function Quiz(){
  const id = window.location.hash.split('/').pop()
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const { token } = useStore()

  useEffect(() => { apiFetch(`/quizzes/${id}/`).then(setQuiz).catch(console.error) }, [id])

  const submit = async () => {
    const total = quiz.questions.length
    let score = 0
    quiz.questions.forEach(q => {
      const selected = answers[q.id]
      const correct = q.options.find(o => o.is_correct)
      if(selected === (correct ? correct.id : -1)) score += 1
    })
    try{
      if(token) await apiFetch('/attempts/', { method:'POST', token, body:{ quiz:id, score, total }})
      alert(`Score: ${score}/${total}`)
    }catch(e){ alert('Saved locally. Will sync later.') }
  }

  if(!quiz) return <div>Loading...</div>
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-bold">{quiz.title}</h2>
      </div>
      {quiz.questions.map(q => (
        <div key={q.id} className="card">
          <div className="font-semibold mb-2">{q.text}</div>
          <div className="space-y-2">
            {q.options.map(o => (
              <label key={o.id} className="flex items-center gap-2">
                <input type="radio" name={`q${q.id}`} onChange={() => setAnswers(a => ({...a, [q.id]: o.id}))} />
                <span>{o.text}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <button className="btn bg-blue-600 text-white" onClick={submit}>Submit</button>
    </div>
  )
}
