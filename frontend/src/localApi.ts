import type { FiltersMeta, FinancingResult, Lead, TestDrive, Vehicle } from './types'
import type { VehicleQuery } from './api'

const STORAGE_KEY = 'concessionaria_pages_v1'

interface TestDriveRow {
  id: number
  vehicle_id: number
  name: string
  phone: string
  date: string
  time: string
}

interface LeadRow {
  id: number
  vehicle_id: number | null
  name: string
  contact: string
  message: string
  created_at: string
}

interface LocalDb {
  vehicles: Vehicle[]
  testDrives: TestDriveRow[]
  leads: LeadRow[]
  nextVehicleId: number
  nextTestDriveId: number
  nextLeadId: number
}

// Espelho exato de SEED_VEHICLES em app.py (27 veículos).
const SEED_VEHICLES: Omit<Vehicle, 'id'>[] = [
  {
    brand: 'Toyota',
    model: 'Corolla',
    version: 'Altis Premium Hybrid',
    year: 2024,
    price: 189900,
    km: 12400,
    fuel: 'Híbrido',
    transmission: 'Automático CVT',
    color: 'Branco Perolizado',
    color_hex: '#E8E9EB',
    category: 'Sedã',
    engine: '1.8 Hybrid 122 cv',
    doors: 4,
    description: 'Sedã híbrido completo, revisões na concessionária e garantia de fábrica vigente.',
    features: [
      'Ar-condicionado digital dual zone',
      'Central multimídia 10"',
      'Piloto automático adaptativo',
      'Sensor de estacionamento',
      'Bancos em couro'
    ],
    featured: true
  },
  {
    brand: 'Volkswagen',
    model: 'T-Cross',
    version: 'Highline 250 TSI',
    year: 2023,
    price: 142900,
    km: 28150,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Cinza Platinum',
    color_hex: '#6B7280',
    category: 'SUV',
    engine: '1.4 TSI 150 cv',
    doors: 4,
    description: 'SUV compacto turbo, único dono, pneus novos e laudo cautelar aprovado.',
    features: ['Painel digital', 'Câmera de ré', 'Carregador por indução', 'Faróis full LED'],
    featured: true
  },
  {
    brand: 'Jeep',
    model: 'Compass',
    version: 'Longitude TD350',
    year: 2022,
    price: 169900,
    km: 45300,
    fuel: 'Diesel',
    transmission: 'Automático',
    color: 'Preto Carbon',
    color_hex: '#1F2430',
    category: 'SUV',
    engine: '2.0 Turbo Diesel 170 cv',
    doors: 4,
    description: 'SUV médio diesel 4x4, ideal para estrada e terra, manutenção em dia.',
    features: ['Tração 4x4', 'Bancos em couro', 'Multimídia 10,1"', 'Controle de descida'],
    featured: true
  },
  {
    brand: 'Chevrolet',
    model: 'Onix',
    version: 'Premier 1.0 Turbo',
    year: 2023,
    price: 92900,
    km: 19800,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Vermelho Carmim',
    color_hex: '#9B2226',
    category: 'Hatch',
    engine: '1.0 Turbo 116 cv',
    doors: 4,
    description: 'Hatch turbo econômico, completo e com baixa quilometragem.',
    features: ['Wi-Fi nativo', 'Carregador por indução', 'Alerta de ponto cego', 'Chave presencial'],
    featured: false
  },
  {
    brand: 'Hyundai',
    model: 'HB20',
    version: 'Platinum Plus',
    year: 2024,
    price: 104900,
    km: 8600,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Azul Sapphire',
    color_hex: '#1D4E89',
    category: 'Hatch',
    engine: '1.0 TGDI 120 cv',
    doors: 4,
    description: 'Seminovo praticamente zero, garantia Hyundai até 2029.',
    features: ['Multimídia 8"', 'Câmera de ré', 'Piloto automático', 'Rodas de liga leve'],
    featured: false
  },
  {
    brand: 'Fiat',
    model: 'Fastback',
    version: 'Limited Edition Abarth',
    year: 2024,
    price: 154900,
    km: 9200,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Cinza Strato',
    color_hex: '#4B5563',
    category: 'SUV',
    engine: '1.3 Turbo 185 cv',
    doors: 4,
    description: 'SUV cupê esportivo com motor turbo de 185 cv e visual Abarth.',
    features: ['Modo Sport', 'Escape esportivo', 'Multimídia 10,1"', 'Freio de mão eletrônico'],
    featured: true
  },
  {
    brand: 'Honda',
    model: 'Civic',
    version: 'Touring',
    year: 2021,
    price: 159900,
    km: 52100,
    fuel: 'Gasolina',
    transmission: 'Automático CVT',
    color: 'Prata Lunar',
    color_hex: '#9CA3AF',
    category: 'Sedã',
    engine: '1.5 Turbo 173 cv',
    doors: 4,
    description: 'Sedã turbo reconhecido pela confiabilidade, revisões carimbadas.',
    features: ['Teto solar', 'Bancos em couro', 'Honda Sensing', 'Som premium'],
    featured: false
  },
  {
    brand: 'Toyota',
    model: 'Hilux',
    version: 'SRX 4x4',
    year: 2023,
    price: 289900,
    km: 38700,
    fuel: 'Diesel',
    transmission: 'Automático',
    color: 'Branco Polar',
    color_hex: '#F3F4F6',
    category: 'Picape',
    engine: '2.8 Turbo Diesel 204 cv',
    doors: 4,
    description: 'Picape diesel 4x4 cabine dupla, pronta para trabalho e lazer.',
    features: ['Tração 4x4 reduzida', 'Capota marítima', 'Santo Antônio', 'Câmera 360°'],
    featured: true
  },
  {
    brand: 'Volkswagen',
    model: 'Polo',
    version: 'Highline TSI',
    year: 2023,
    price: 102900,
    km: 23400,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Branco Cristal',
    color_hex: '#EDEFF2',
    category: 'Hatch',
    engine: '1.0 TSI 116 cv',
    doors: 4,
    description: 'Hatch premium com painel digital e excelente consumo.',
    features: ['Painel digital 10,25"', 'ACC', 'Multimídia VW Play', 'Sensor dianteiro e traseiro'],
    featured: false
  },
  {
    brand: 'Hyundai',
    model: 'Creta',
    version: 'Ultimate',
    year: 2023,
    price: 149900,
    km: 27600,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Preto Onix',
    color_hex: '#171A21',
    category: 'SUV',
    engine: '2.0 167 cv',
    doors: 4,
    description: 'SUV completo com teto panorâmico e pacote de segurança Hyundai SmartSense.',
    features: ['Teto solar panorâmico', 'Câmera 360°', 'Bancos ventilados', 'Alerta de colisão'],
    featured: false
  },
  {
    brand: 'Fiat',
    model: 'Argo',
    version: 'Drive 1.3',
    year: 2022,
    price: 71900,
    km: 41900,
    fuel: 'Flex',
    transmission: 'Manual',
    color: 'Vermelho Monte Carlo',
    color_hex: '#B91C1C',
    category: 'Hatch',
    engine: '1.3 Firefly 107 cv',
    doors: 4,
    description: 'Ótimo custo-benefício para o dia a dia, IPVA pago.',
    features: ['Multimídia 7"', 'Direção elétrica', 'Vidros elétricos nas 4 portas'],
    featured: false
  },
  {
    brand: 'Renault',
    model: 'Kwid',
    version: 'Outsider',
    year: 2023,
    price: 64900,
    km: 18300,
    fuel: 'Flex',
    transmission: 'Manual',
    color: 'Laranja Ocre',
    color_hex: '#C05621',
    category: 'Hatch',
    engine: '1.0 71 cv',
    doors: 4,
    description: 'Compacto econômico, perfeito como primeiro carro.',
    features: ['Multimídia 8" com espelhamento', 'Câmera de ré', 'Start-stop'],
    featured: false
  },
  {
    brand: 'Ford',
    model: 'Ranger',
    version: 'XLS 4x4',
    year: 2022,
    price: 219900,
    km: 61200,
    fuel: 'Diesel',
    transmission: 'Automático',
    color: 'Azul Belize',
    color_hex: '#2456A6',
    category: 'Picape',
    engine: '2.2 Turbo Diesel 160 cv',
    doors: 4,
    description: 'Picape diesel 4x4 robusta, revisada e com garantia da loja.',
    features: ['Tração 4x4', 'Protetor de caçamba', 'Estribos laterais', 'Multimídia SYNC'],
    featured: false
  },
  {
    brand: 'Nissan',
    model: 'Kicks',
    version: 'Exclusive',
    year: 2023,
    price: 134900,
    km: 22100,
    fuel: 'Flex',
    transmission: 'Automático CVT',
    color: 'Cinza Grafite',
    color_hex: '#374151',
    category: 'SUV',
    engine: '1.6 113 cv',
    doors: 4,
    description: 'SUV confortável e econômico, visão 360° e som Bose.',
    features: ['Visão 360°', 'Som Bose', 'Alerta de ponto cego', 'Chave inteligente'],
    featured: false
  },
  {
    brand: 'Fiat',
    model: 'Strada',
    version: 'Volcano CD 1.3',
    year: 2024,
    price: 119900,
    km: 15200,
    fuel: 'Flex',
    transmission: 'Manual',
    color: 'Prata Bari',
    color_hex: '#9CA3AF',
    category: 'Picape',
    engine: '1.3 Firefly 107 cv',
    doors: 4,
    description: 'Picape cabine dupla mais vendida do Brasil, caçamba prática e baixo consumo.',
    features: ['Central multimídia 7"', 'Câmera de ré', 'Capota marítima', 'Controle de tração'],
    featured: true
  },
  {
    brand: 'Fiat',
    model: 'Toro',
    version: 'Volcano 1.3 Turbo',
    year: 2023,
    price: 164900,
    km: 31400,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Cinza Granite',
    color_hex: '#4B5563',
    category: 'Picape',
    engine: '1.3 Turbo 185 cv',
    doors: 4,
    description: 'Picape média confortável como SUV, com caçamba espaçosa e revisões na Fiat.',
    features: ['Multimídia 10,1"', 'Bancos em couro', 'Carregador por indução', 'Sensor dianteiro e traseiro'],
    featured: true
  },
  {
    brand: 'Toyota',
    model: 'Corolla Cross',
    version: 'XRX Hybrid',
    year: 2024,
    price: 199900,
    km: 11800,
    fuel: 'Híbrido',
    transmission: 'Automático CVT',
    color: 'Vermelho Granada',
    color_hex: '#9B2226',
    category: 'SUV',
    engine: '1.8 Hybrid 122 cv',
    doors: 4,
    description: 'SUV híbrido econômico, garantia Toyota e pacote completo de segurança.',
    features: ['Toyota Safety Sense', 'Multimídia 9"', 'Bancos em couro', 'Piloto automático adaptativo'],
    featured: true
  },
  {
    brand: 'Honda',
    model: 'HR-V',
    version: 'EXL Sensing',
    year: 2023,
    price: 154900,
    km: 26900,
    fuel: 'Flex',
    transmission: 'Automático CVT',
    color: 'Preto Cristal',
    color_hex: '#171A21',
    category: 'SUV',
    engine: '1.5 Turbo 177 cv',
    doors: 4,
    description: 'SUV turbo com Honda Sensing e interior espaçoso, único dono.',
    features: ['Honda Sensing', 'Multimídia 8"', 'Bancos em couro', 'Câmera de ré multivisão'],
    featured: false
  },
  {
    brand: 'Chevrolet',
    model: 'Tracker',
    version: 'Premier 1.2 Turbo',
    year: 2023,
    price: 139900,
    km: 24100,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Azul Seeker',
    color_hex: '#2456A6',
    category: 'SUV',
    engine: '1.2 Turbo 133 cv',
    doors: 4,
    description: 'SUV turbo completo com teto panorâmico e Wi-Fi nativo.',
    features: ['Teto solar panorâmico', 'Wi-Fi nativo', 'Alerta de ponto cego', 'Carregador por indução'],
    featured: false
  },
  {
    brand: 'Jeep',
    model: 'Renegade',
    version: 'Longitude T270',
    year: 2023,
    price: 134900,
    km: 29800,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Vermelho Colorado',
    color_hex: '#B91C1C',
    category: 'SUV',
    engine: '1.3 Turbo 185 cv',
    doors: 4,
    description: 'SUV compacto turbo com visual Jeep e ótimo desempenho na cidade e estrada.',
    features: ['Multimídia 8,4"', 'Câmera de ré', 'Freio de estacionamento eletrônico', 'Rodas de liga leve'],
    featured: false
  },
  {
    brand: 'Fiat',
    model: 'Mobi',
    version: 'Like 1.0',
    year: 2023,
    price: 61900,
    km: 21300,
    fuel: 'Flex',
    transmission: 'Manual',
    color: 'Vermelho Monte Carlo',
    color_hex: '#B91C1C',
    category: 'Hatch',
    engine: '1.0 Firefly 75 cv',
    doors: 4,
    description: 'Compacto econômico e fácil de estacionar, ideal para o dia a dia.',
    features: ['Ar-condicionado', 'Direção elétrica', 'Vidros e travas elétricas'],
    featured: false
  },
  {
    brand: 'Fiat',
    model: 'Cronos',
    version: 'Precision 1.3',
    year: 2023,
    price: 84900,
    km: 18700,
    fuel: 'Flex',
    transmission: 'Automático CVT',
    color: 'Prata Bari',
    color_hex: '#9CA3AF',
    category: 'Sedã',
    engine: '1.3 Firefly 107 cv',
    doors: 4,
    description: 'Sedã compacto com porta-malas grande e câmbio CVT econômico.',
    features: ['Multimídia 7"', 'Câmera de ré', 'Piloto automático', 'Chave presencial'],
    featured: false
  },
  {
    brand: 'Volkswagen',
    model: 'Virtus',
    version: 'Highline 200 TSI',
    year: 2023,
    price: 117900,
    km: 22500,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Cinza Platinum',
    color_hex: '#6B7280',
    category: 'Sedã',
    engine: '1.0 TSI 128 cv',
    doors: 4,
    description: 'Sedã turbo espaçoso, painel digital e porta-malas de 521 litros.',
    features: ['Painel digital', 'Multimídia VW Play', 'ACC', 'Sensor de estacionamento'],
    featured: false
  },
  {
    brand: 'Volkswagen',
    model: 'Nivus',
    version: 'Highline 200 TSI',
    year: 2024,
    price: 132900,
    km: 9600,
    fuel: 'Flex',
    transmission: 'Automático',
    color: 'Azul Titan',
    color_hex: '#1D4E89',
    category: 'SUV',
    engine: '1.0 TSI 128 cv',
    doors: 4,
    description: 'SUV cupê seminovo, visual moderno e pacote completo de tecnologia.',
    features: ['Painel digital', 'ACC', 'Multimídia VW Play', 'Carregador por indução'],
    featured: true
  },
  {
    brand: 'Fiat',
    model: 'Pulse',
    version: 'Impetus 1.0 Turbo',
    year: 2023,
    price: 112900,
    km: 26400,
    fuel: 'Flex',
    transmission: 'Automático CVT',
    color: 'Cinza Strato',
    color_hex: '#4B5563',
    category: 'SUV',
    engine: '1.0 Turbo 130 cv',
    doors: 4,
    description: 'SUV compacto turbo com visual esportivo e ótimo custo-benefício.',
    features: ['Multimídia 10,1"', 'Câmera de ré', 'Freio de mão eletrônico', 'Rodas de liga leve'],
    featured: false
  },
  {
    brand: 'Chevrolet',
    model: 'S10',
    version: 'High Country 2.8 Diesel',
    year: 2022,
    price: 249900,
    km: 48700,
    fuel: 'Diesel',
    transmission: 'Automático',
    color: 'Preto Ouro Negro',
    color_hex: '#171A21',
    category: 'Picape',
    engine: '2.8 Turbo Diesel 200 cv',
    doors: 4,
    description: 'Picape diesel topo de linha, 4x4, revisada e pronta para qualquer terreno.',
    features: ['Tração 4x4', 'Bancos em couro', 'Alerta de colisão', 'Capota marítima'],
    featured: true
  },
  {
    brand: 'Volkswagen',
    model: 'Saveiro',
    version: 'Extreme CD 1.6',
    year: 2023,
    price: 104900,
    km: 19800,
    fuel: 'Flex',
    transmission: 'Manual',
    color: 'Branco Cristal',
    color_hex: '#EDEFF2',
    category: 'Picape',
    engine: '1.6 MSI 116 cv',
    doors: 2,
    description: 'Picape compacta cabine dupla, versátil para trabalho e lazer.',
    features: ['Multimídia', 'Capota marítima', 'Sensor de estacionamento', 'Rodas de liga leve'],
    featured: false
  }
]

function buildSeedDb(): LocalDb {
  const vehicles = SEED_VEHICLES.map((v, idx) => ({
    ...v,
    id: idx + 1
  }))
  return {
    vehicles,
    testDrives: [],
    leads: [],
    nextVehicleId: vehicles.length + 1,
    nextTestDriveId: 1,
    nextLeadId: 1
  }
}

function loadDb(): LocalDb {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalDb>
      if (parsed && Array.isArray(parsed.vehicles)) {
        return {
          vehicles: parsed.vehicles,
          testDrives: Array.isArray(parsed.testDrives) ? parsed.testDrives : [],
          leads: Array.isArray(parsed.leads) ? parsed.leads : [],
          nextVehicleId: Number(parsed.nextVehicleId) || parsed.vehicles.length + 1,
          nextTestDriveId: Number(parsed.nextTestDriveId) || 1,
          nextLeadId: Number(parsed.nextLeadId) || 1
        }
      }
    }
  } catch {
    // storage indisponível ou inválido: inicia com o catálogo padrão
  }
  const seeded = buildSeedDb()
  saveDb(seeded)
  return seeded
}

function saveDb(db: LocalDb): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  } catch {
    // ignora erro de quota
  }
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

function sqliteNow(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ')
}

export async function fetchVehiclesLocal(
  q: VehicleQuery
): Promise<{ vehicles: Vehicle[]; total: number }> {
  const db = loadDb()
  let rows = [...db.vehicles]

  const search = (q.search || '').trim().toLowerCase()
  if (search) {
    rows = rows.filter(
      (v) =>
        v.brand.toLowerCase().includes(search) ||
        v.model.toLowerCase().includes(search) ||
        v.version.toLowerCase().includes(search)
    )
  }
  if (q.brand) rows = rows.filter((v) => v.brand === q.brand)
  if (q.category) rows = rows.filter((v) => v.category === q.category)
  if (q.fuel) rows = rows.filter((v) => v.fuel === q.fuel)
  if (q.maxPrice !== undefined && q.maxPrice !== '') {
    const maxP = Number(q.maxPrice)
    if (Number.isFinite(maxP)) rows = rows.filter((v) => v.price <= maxP)
  }
  if (q.minYear !== undefined && q.minYear !== '') {
    const minY = Number(q.minYear)
    if (Number.isFinite(minY)) rows = rows.filter((v) => v.year >= minY)
  }

  switch (q.sort) {
    case 'price_asc':
      rows.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      rows.sort((a, b) => b.price - a.price)
      break
    case 'year_desc':
      rows.sort((a, b) => b.year - a.year || a.price - b.price)
      break
    case 'year_asc':
      rows.sort((a, b) => a.year - b.year || a.price - b.price)
      break
    case 'km_asc':
      rows.sort((a, b) => a.km - b.km)
      break
    default:
      rows.sort((a, b) => Number(b.featured) - Number(a.featured) || b.price - a.price)
      break
  }

  return { vehicles: rows, total: rows.length }
}

export async function fetchFiltersLocal(): Promise<FiltersMeta> {
  const db = loadDb()
  const brands = Array.from(new Set(db.vehicles.map((v) => v.brand))).sort()
  const categories = Array.from(new Set(db.vehicles.map((v) => v.category))).sort()
  const fuels = Array.from(new Set(db.vehicles.map((v) => v.fuel))).sort()
  if (db.vehicles.length === 0) {
    return {
      brands,
      categories,
      fuels,
      min_price: null,
      max_price: null,
      min_year: null,
      max_year: null
    }
  }
  const prices = db.vehicles.map((v) => v.price)
  const years = db.vehicles.map((v) => v.year)
  return {
    brands,
    categories,
    fuels,
    min_price: Math.min(...prices),
    max_price: Math.max(...prices),
    min_year: Math.min(...years),
    max_year: Math.max(...years)
  }
}

export async function simulateFinancingLocal(body: {
  price: number
  down_payment: number
  months: number
  monthly_rate: number
}): Promise<FinancingResult> {
  const price = Number(body.price)
  const downPayment = Number(body.down_payment)
  const months = Math.trunc(Number(body.months))
  const monthlyRate = Number(body.monthly_rate)

  if (!Number.isFinite(price) || price <= 0) {
    throw new Error('O preço do veículo deve ser maior que zero')
  }
  if (!Number.isFinite(downPayment) || downPayment < 0) {
    throw new Error('A entrada não pode ser negativa')
  }
  if (!Number.isFinite(months) || months < 1 || months > 120) {
    throw new Error('O prazo deve estar entre 1 e 120 meses')
  }
  if (!Number.isFinite(monthlyRate) || monthlyRate < 0 || monthlyRate > 10) {
    throw new Error('A taxa mensal deve estar entre 0% e 10%')
  }

  const financed = price - downPayment
  if (financed <= 0) {
    throw new Error('A entrada precisa ser menor que o preço do veículo')
  }
  const rate = monthlyRate / 100.0
  const installment =
    rate === 0 ? financed / months : (financed * rate) / (1 - Math.pow(1 + rate, -months))
  const totalPaid = downPayment + installment * months

  return {
    price: round2(price),
    down_payment: round2(downPayment),
    financed: round2(financed),
    months,
    monthly_rate: monthlyRate,
    installment: round2(installment),
    total_paid: round2(totalPaid),
    total_interest: round2(totalPaid - price)
  }
}

export async function createTestDriveLocal(body: {
  vehicle_id: number
  name: string
  phone: string
  date: string
  time: string
}): Promise<{ ok: boolean; id: number; vehicle: string; date: string; time: string }> {
  const db = loadDb()
  const vehicle = db.vehicles.find((v) => v.id === Number(body.vehicle_id))
  if (!vehicle) {
    throw new Error('Veículo não encontrado')
  }
  const name = body.name.trim()
  const phone = body.phone.trim()
  const date = body.date.trim()
  const time = body.time.trim()
  if (name.length < 2) throw new Error('Informe seu nome')
  if (phone.length < 8) throw new Error('Informe um telefone válido')
  if (date.length < 8) throw new Error('Escolha uma data válida')
  if (time.length < 4) throw new Error('Escolha um horário válido')

  const id = db.nextTestDriveId++
  db.testDrives.push({ id, vehicle_id: vehicle.id, name, phone, date, time })
  saveDb(db)
  return {
    ok: true,
    id,
    vehicle: `${vehicle.brand} ${vehicle.model}`,
    date,
    time
  }
}

export async function fetchTestDrivesLocal(): Promise<{ test_drives: TestDrive[] }> {
  const db = loadDb()
  const byId = new Map(db.vehicles.map((v) => [v.id, v]))
  const test_drives: TestDrive[] = db.testDrives
    .map((td) => {
      const v = byId.get(td.vehicle_id)
      if (!v) return null
      return {
        id: td.id,
        name: td.name,
        phone: td.phone,
        date: td.date,
        time: td.time,
        brand: v.brand,
        model: v.model,
        version: v.version
      }
    })
    .filter((item): item is TestDrive => item !== null)
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))

  return { test_drives }
}

export async function createLeadLocal(body: {
  vehicle_id: number | null
  name: string
  contact: string
  message: string
}): Promise<{ ok: boolean; id: number }> {
  const db = loadDb()
  if (body.vehicle_id !== null) {
    const exists = db.vehicles.some((v) => v.id === Number(body.vehicle_id))
    if (!exists) {
      throw new Error('Veículo não encontrado')
    }
  }
  const name = body.name.trim()
  const contact = body.contact.trim()
  const message = (body.message || '').trim()
  if (name.length < 2) throw new Error('Informe seu nome')
  if (contact.length < 5) throw new Error('Informe um contato válido')

  const id = db.nextLeadId++
  db.leads.push({
    id,
    vehicle_id: body.vehicle_id,
    name,
    contact,
    message,
    created_at: sqliteNow()
  })
  saveDb(db)
  return { ok: true, id }
}

export async function fetchLeadsLocal(): Promise<{ leads: Lead[] }> {
  const db = loadDb()
  const byId = new Map(db.vehicles.map((v) => [v.id, v]))
  const leads: Lead[] = [...db.leads]
    .sort((a, b) => b.id - a.id)
    .map((l) => {
      const v = l.vehicle_id !== null ? byId.get(l.vehicle_id) : undefined
      return {
        id: l.id,
        name: l.name,
        contact: l.contact,
        message: l.message,
        created_at: l.created_at,
        brand: v ? v.brand : null,
        model: v ? v.model : null
      }
    })
  return { leads }
}

export async function createVehicleLocal(body: Record<string, unknown>): Promise<Vehicle> {
  const brand = String(body.brand ?? '').trim()
  const model = String(body.model ?? '').trim()
  const version = String(body.version ?? '').trim()
  const year = Math.trunc(Number(body.year))
  const price = Number(body.price)
  const km = Math.trunc(Number(body.km ?? 0))
  const fuel = String(body.fuel ?? '').trim()
  const transmission = String(body.transmission ?? '').trim()
  const color = String(body.color ?? '').trim()
  const color_hex = String(body.color_hex ?? '#3B4252').trim() || '#3B4252'
  const category = String(body.category ?? '').trim()
  const engine = String(body.engine ?? '').trim()
  const doors = Math.trunc(Number(body.doors ?? 4))
  const description = String(body.description ?? '').trim()
  const features = Array.isArray(body.features)
    ? body.features.map((f) => String(f)).filter(Boolean)
    : []

  if (!brand) throw new Error('Informe a marca do veículo')
  if (!model) throw new Error('Informe o modelo do veículo')
  if (!Number.isFinite(year) || year < 1950 || year > 2100) {
    throw new Error('Informe um ano válido (1950–2100)')
  }
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error('Informe um preço maior que zero')
  }
  if (!Number.isFinite(km) || km < 0) {
    throw new Error('A quilometragem não pode ser negativa')
  }
  if (!fuel || !transmission || !color || !category) {
    throw new Error('Preencha combustível, câmbio, cor e categoria')
  }

  const db = loadDb()
  const created: Vehicle = {
    id: db.nextVehicleId++,
    brand,
    model,
    version,
    year,
    price,
    km,
    fuel,
    transmission,
    color,
    color_hex,
    category,
    engine,
    doors: Number.isFinite(doors) && doors >= 2 && doors <= 6 ? doors : 4,
    description,
    features,
    featured: false
  }
  db.vehicles.push(created)
  saveDb(db)
  return created
}

export async function deleteVehicleLocal(id: number): Promise<{ ok: boolean }> {
  const db = loadDb()
  const before = db.vehicles.length
  db.vehicles = db.vehicles.filter((v) => v.id !== id)
  if (db.vehicles.length === before) {
    throw new Error('Veículo não encontrado')
  }
  // Espelha ON DELETE CASCADE de test_drives e ON DELETE SET NULL de leads
  db.testDrives = db.testDrives.filter((td) => td.vehicle_id !== id)
  db.leads = db.leads.map((l) => (l.vehicle_id === id ? { ...l, vehicle_id: null } : l))
  saveDb(db)
  return { ok: true }
}
