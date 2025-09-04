import React, { useState } from 'react'
import useStore from '../store/store.js'
import API from '../api.js'

export default function Login(){
  const [username, setUsername] = useState('student')
  const [password, setPassword] = useState('student123')
  const [error, setError] = useState('')
  const { setAuth } = useStore()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      const res = await fetch(API + '/auth/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      if(!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setAuth(data.access)
      window.location.hash = '#/'
    }catch(err){ setError('Login failed') }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto card mt-10 space-y-3">
      <h2 className="text-xl font-bold">Login</h2>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <input className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" />
      <input className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
      <button className="btn bg-blue-600 text-white w-full">Sign in</button>
      <p className="text-xs opacity-70">Tip: teacher/teacher123 has upload rights.</p>
    </form>
  )
}
