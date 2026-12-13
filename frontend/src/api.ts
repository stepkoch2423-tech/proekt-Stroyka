import { demoProjects, demoServices, demoTenders } from './data/demoData'
import type { LeadPayload, Project, Service, Tender, TenderPayload } from './types'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5180'

async function get<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`)
    if (!response.ok) throw new Error('API unavailable')
    return await response.json() as T
  } catch { return fallback }
}

export const getServices = () => get<Service[]>('/api/services', demoServices)
export const getProjects = () => get<Project[]>('/api/projects', demoProjects)
export const getTenders = () => get<Tender[]>('/api/tenders', demoTenders)

async function post<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!response.ok) throw new Error('Не удалось отправить данные')
  return await response.json() as T
}

export const createLead = (payload: LeadPayload) => post<{ id: string }>('/api/leads', payload)
export const createTender = (payload: TenderPayload) => post<Tender>('/api/tenders', payload)
