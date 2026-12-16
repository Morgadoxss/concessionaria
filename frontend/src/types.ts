export interface Vehicle {
  id: number
  brand: string
  model: string
  version: string
  year: number
  price: number
  km: number
  fuel: string
  transmission: string
  color: string
  color_hex: string
  category: string
  engine: string
  doors: number
  description: string
  features: string[]
  featured: boolean
}

export interface FiltersMeta {
  brands: string[]
  categories: string[]
  fuels: string[]
  min_price: number | null
  max_price: number | null
  min_year: number | null
  max_year: number | null
}

export interface FinancingResult {
  price: number
  down_payment: number
  financed: number
  months: number
  monthly_rate: number
  installment: number
  total_paid: number
  total_interest: number
}

export interface TestDrive {
  id: number
  name: string
  phone: string
  date: string
  time: string
  brand: string
  model: string
  version: string
}

export interface Lead {
  id: number
  name: string
  contact: string
  message: string
  created_at: string
  brand: string | null
  model: string | null
}
