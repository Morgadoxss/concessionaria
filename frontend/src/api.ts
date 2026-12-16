import type { FiltersMeta, FinancingResult, Lead, TestDrive, Vehicle } from './types'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...init
  })
  if (!res.ok) {
    let detail = 'Algo deu errado. Tente novamente.'
    try {
      const body = await res.json()
      if (typeof body.detail === 'string') detail = body.detail
    } catch {
      /* mantém a mensagem padrão */
    }
    throw new Error(detail)
  }
  return res.json() as Promise<T>
}

export interface VehicleQuery {
  search?: string
  brand?: string
  category?: string
  fuel?: string
  maxPrice?: string
  minYear?: string
  sort?: string
}

export function fetchVehicles(q: VehicleQuery): Promise<{ vehicles: Vehicle[]; total: number }> {
  const params = new URLSearchParams()
  if (q.search) params.set('search', q.search)
  if (q.brand) params.set('brand', q.brand)
  if (q.category) params.set('category', q.category)
  if (q.fuel) params.set('fuel', q.fuel)
  if (q.maxPrice) params.set('max_price', q.maxPrice)
  if (q.minYear) params.set('min_year', q.minYear)
  if (q.sort) params.set('sort', q.sort)
  const qs = params.toString()
  return request(`/api/vehicles${qs ? `?${qs}` : ''}`)
}

export function fetchFilters(): Promise<FiltersMeta> {
  return request('/api/filters')
}

export function simulateFinancing(body: {
  price: number
  down_payment: number
  months: number
  monthly_rate: number
}): Promise<FinancingResult> {
  return request('/api/financing/simulate', {
    method: 'POST',
    body: JSON.stringify(body)
  })
}

export function createTestDrive(body: {
  vehicle_id: number
  name: string
  phone: string
  date: string
  time: string
}): Promise<{ ok: boolean; id: number; vehicle: string; date: string; time: string }> {
  return request('/api/test-drives', { method: 'POST', body: JSON.stringify(body) })
}

export function fetchTestDrives(): Promise<{ test_drives: TestDrive[] }> {
  return request('/api/test-drives')
}

export function createLead(body: {
  vehicle_id: number | null
  name: string
  contact: string
  message: string
}): Promise<{ ok: boolean; id: number }> {
  return request('/api/leads', { method: 'POST', body: JSON.stringify(body) })
}

export function fetchLeads(): Promise<{ leads: Lead[] }> {
  return request('/api/leads')
}

export function createVehicle(body: Record<string, unknown>): Promise<Vehicle> {
  return request('/api/vehicles', { method: 'POST', body: JSON.stringify(body) })
}

export function deleteVehicle(id: number): Promise<{ ok: boolean }> {
  return request(`/api/vehicles/${id}`, { method: 'DELETE' })
}
