import React from 'react'
import useStore from '../store/store.js'

export default function Navbar(){
  const { token, user, logout, toggleTheme, theme } = useStore()

  return (
    <div className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-3">
        <a href="#/" className="text-xl font-bold">NabhaLearn</a>
        <div className="flex gap-3 items-center">
          <a className="btn bg-gray-100 dark:bg-gray-700" href="#/dashboard">Dashboard</a>
          <button className="btn bg-gray-100 dark:bg-gray-700" onClick={toggleTheme}>
            {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
          {!token ? (
            <a className="btn bg-blue-600 text-white" href="#/login">Login</a>
          ) : (
            <button className="btn bg-red-600 text-white" onClick={logout}>Logout</button>
          )}
        </div>
      </div>
    </div>
  )
}
