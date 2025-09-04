import { create } from 'zustand'
import jwtdecode from 'jwt-decode'

const themeInit = (localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
if(themeInit === 'dark'){ document.documentElement.classList.add('dark') }

const useStore = create((set, get) => ({
  theme: themeInit,
  toggleTheme: () => {
    const t = get().theme === 'dark' ? 'light' : 'dark'
    set({ theme: t })
    localStorage.setItem('theme', t)
    document.documentElement.classList.toggle('dark', t === 'dark')
  },

  token: localStorage.getItem('token') || null,
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,

  setAuth: (token) => {
    const data = jwt_decode(token)
    const user = { username: data.username, is_staff: data.is_staff }
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    set({ token, user })
  },
  logout: () => { localStorage.removeItem('token'); localStorage.removeItem('user'); set({ token: null, user: null }) },

  offlineQueue: JSON.parse(localStorage.getItem('offlineQueue') || '[]'),
  enqueue: (item) => { const q = [...get().offlineQueue, item]; localStorage.setItem('offlineQueue', JSON.stringify(q)); set({ offlineQueue: q })},
  clearQueue: () => { localStorage.setItem('offlineQueue', '[]'); set({ offlineQueue: [] })},
}))

export default useStore
