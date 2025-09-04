import React, { useEffect, useState, useRef } from 'react'
import API, { apiFetch } from '../api.js'
import useStore from '../store/store.js'

export default function Lesson(){
  const id = window.location.hash.split('/').pop()
  const [lesson, setLesson] = useState(null)
  const videoRef = useRef(null)
  const { token, enqueue } = useStore()

  useEffect(() => { apiFetch(`/lessons/${id}/`).then(setLesson).catch(console.error) }, [id])

  useEffect(() => {
    let t
    const tick = async () => {
      if(!videoRef.current) return
      const watched = Math.round(videoRef.current.currentTime || 0)
      const completed = (videoRef.current.duration && watched >= videoRef.current.duration - 2)
      const payload = { lesson: Number(id), watched_seconds: watched, completed }
      if(navigator.onLine && token){
        try { await apiFetch('/progress/', { method:'POST', token, body: payload })
        } catch(e){ enqueue(payload) }
      }else{
        enqueue(payload)
      }
      t = setTimeout(tick, 5000)
    }
    t = setTimeout(tick, 5000)
    return () => clearTimeout(t)
  }, [id, token])

  const downloadForOffline = async () => {
    if (!lesson) return
    const url = lesson.video ? (API.replace('/api','') + lesson.video) : lesson.video_url
    const reg = await navigator.serviceWorker.getRegistration()
    if(reg && reg.active){
      reg.active.postMessage({ type:'CACHE_URL', url })
      alert('Download scheduled for offline use.')
    }
  }

  if(!lesson) return <div>Loading...</div>
  const src = lesson.video ? (API.replace('/api','') + lesson.video) : lesson.video_url

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-semibold">{lesson.title}</h2>
        <video ref={videoRef} controls className="w-full rounded-xl" src={src} />
        <div className="flex gap-3 mt-3">
          <button className="btn bg-green-600 text-white" onClick={downloadForOffline}>Download for Offline</button>
          <span className="text-sm opacity-70">Works in Low-Data Mode via caching.</span>
        </div>
      </div>
    </div>
  )
}
