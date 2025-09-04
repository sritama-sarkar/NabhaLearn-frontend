import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Course from './pages/Course.jsx'
import Lesson from './pages/Lesson.jsx'
import Quiz from './pages/Quiz.jsx'
import Dashboard from './pages/Dashboard.jsx'
import useStore from './store/store.js'

export default function App(){
  const [route, setRoute] = useState(window.location.hash || '#/')
  const { token } = useStore()

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function renderRoute(){
    if(route.startsWith('#/login')) return <Login />
    if(route.startsWith('#/course/')) return <Course />
    if(route.startsWith('#/lesson/')) return <Lesson />
    if(route.startsWith('#/quiz/')) return <Quiz />
    if(route.startsWith('#/dashboard')) return <Dashboard />
    return <Home />
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto p-4">
        {renderRoute()}
      </div>
    </div>
  )
}
