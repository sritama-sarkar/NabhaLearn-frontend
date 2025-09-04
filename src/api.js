const API = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api'
export default API

export async function apiFetch(path, { method='GET', body, token, isJSON=true } = {}){
  const headers = {}
  if(isJSON) headers['Content-Type'] = 'application/json'
  if(token) headers['Authorization'] = 'Bearer ' + token
  const res = await fetch(API + path, { method, headers, body: isJSON && body ? JSON.stringify(body) : body })
  if(!res.ok) throw new Error(await res.text())
  return res.json()
}
