import axios, { AxiosError } from 'axios'
import { demoStore } from './demo-store'
import { shouldEndSession } from './session-policy'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000', timeout: 10000 })
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authflow_token')
  if (token && !config.url?.startsWith('/auth/')) config.headers.Authorization = `Bearer ${token}`
  if (token && config.url?.startsWith('/usuarios')) {
    let claims: { sub?: string; demo?: boolean; exp?: number } = {}
    try { claims = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) } catch { /* The real API validates malformed tokens. */ }
    if (claims.demo === true && claims.sub?.startsWith('demo:')) {
      config.adapter = async request => {
        const response = { data: null as unknown, status: 200, statusText: 'OK', headers: {}, config: request }
        if (!claims.exp || claims.exp * 1000 <= Date.now()) throw new AxiosError('Sessão expirada.', 'ERR_BAD_REQUEST', request, undefined, { ...response, status: 401 })
        try {
          const store = demoStore(claims.sub!, sessionStorage), id = request.url?.split('/')[2]
          const data = typeof request.data === 'string' ? JSON.parse(request.data) : request.data
          if (request.method === 'get') response.data = store.list()
          else if (request.method === 'post' || request.method === 'put') response.data = store.save(data, id)
          else if (request.method === 'delete' && id) { store.remove(id); response.status = 204 }
          else throw new Error('Operação inválida.')
          return response
        } catch (error) { throw new AxiosError('Erro na demonstração.', 'ERR_BAD_REQUEST', request, undefined, { ...response, status: 400, data: { error: error instanceof Error ? error.message : 'Não foi possível concluir.' } }) }
      }
    }
  }
  return config
})
api.interceptors.response.use(response => response, error => {
  if (shouldEndSession(error.response?.status, error.config?.url ?? '', error.config?.headers?.Authorization, localStorage.getItem('authflow_token'))) {
    localStorage.removeItem('authflow_token')
    localStorage.removeItem('authflow_user')
    window.dispatchEvent(new CustomEvent('authflow:expired'))
  }
  return Promise.reject(error)
})
export default api
