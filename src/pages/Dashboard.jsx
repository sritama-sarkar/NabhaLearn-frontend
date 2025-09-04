import React, { useEffect, useState } from 'react'
import useStore from '../store/store.js'
import { apiFetch } from '../api.js'

export default function Dashboard(){
  const { token, user, offlineQueue, clearQueue } = useStore()
  const [attempts, setAttempts] = useState([])

  useEffect(() => {
    if(token){
      apiFetch('/attempts/', { token }).then(setAttempts).catch(()=>{})
    }
  }, [token])

  const syncProgress = async () => {
    if(!token || offlineQueue.length === 0) return
    try{
      await apiFetch('/progress/bulk_sync/', { method:'POST', token, body: offlineQueue })
      clearQueue()
      alert('Progress synced!')
    }catch(e){ alert('Sync failed.') }
  }

  if(!token) return <div className="card">Please <a className="text-blue-600" href="#/login">login</a> to see your dashboard.</div>

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-bold">Welcome, {user?.username}</h2>
        <p className="text-sm opacity-70">Offline queue items: {offlineQueue.length}</p>
        <button className="btn bg-green-600 text-white mt-2" onClick={syncProgress}>Sync Now</button>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">Your Quiz Attempts</h3>
        {attempts.length === 0 ? <div className="text-sm opacity-70">No attempts yet.</div> :
          <ul className="list-disc pl-6">
            {attempts.map(a => <li key={a.id}>Quiz #{a.quiz} — {a.score}/{a.total}</li>)}
          </ul>}
      </div>
    </div>
  )
}
