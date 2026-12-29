import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createLead,
  createTestDrive,
  createVehicle,
  deleteVehicle,
  fetchFilters,
  fetchLeads,
  fetchTestDrives,
  fetchVehicles,
  simulateFinancing
} from './api'
import { carGallery, carPhoto } from './carPhotos'
import type { FiltersMeta, FinancingResult, Lead, TestDrive, Vehicle } from './types'

type View = 'catalogo' | 'financiamento' | 'estoque'

const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const brlCents = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const kmFmt = (v: number) => `${v.toLocaleString('pt-BR')} km`

/* Silhueta do veículo desenhada em SVG, na cor real do carro. */
const BODY_PATHS: Record<string, string> = {
  Hatch:
    'M18 96 L30 76 Q34 68 52 66 L92 62 L118 42 Q126 36 142 36 L196 36 Q214 36 226 50 L244 64 L282 70 Q300 74 302 86 L302 96 Q302 102 294 102 L268 102 A26 26 0 0 0 216 102 L112 102 A26 26 0 0 0 60 102 L26 102 Q18 102 18 96 Z',
  'Sedã':
    'M14 96 L26 78 Q32 70 56 67 L96 63 L124 44 Q133 38 150 38 L192 38 Q208 38 222 52 L240 64 L284 70 Q302 74 304 86 L304 96 Q304 102 296 102 L270 102 A26 26 0 0 0 218 102 L112 102 A26 26 0 0 0 60 102 L22 102 Q14 102 14 96 Z',
  SUV:
    'M18 98 L24 66 Q26 56 42 54 L78 50 L104 30 Q112 24 128 24 L214 24 Q230 24 242 38 L262 54 L288 60 Q302 64 302 78 L302 98 Q302 104 294 104 L270 104 A26 26 0 0 0 218 104 L112 104 A26 26 0 0 0 60 104 L26 104 Q18 104 18 98 Z',
  Picape:
    'M14 98 L20 68 Q22 58 38 56 L70 52 L94 34 Q102 28 116 28 L158 28 Q170 28 178 40 L190 54 L292 58 Q304 60 304 74 L304 98 Q304 104 296 104 L270 104 A26 26 0 0 0 218 104 L112 104 A26 26 0 0 0 60 104 L22 104 Q14 104 14 98 Z'
}

function CarArt({ vehicle, large = false }: { vehicle: Vehicle; large?: boolean }) {
  const photo = carPhoto(vehicle.brand, vehicle.model)
  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-[#E9EBEF] ${large ? 'h-56 sm:h-72' : 'h-44'}`}>
        <img
          src={photo.src500}
          srcSet={`${photo.src500} 500w, ${photo.src960} 960w`}
          sizes={large ? '(max-width: 640px) 100vw, 720px' : '(max-width: 640px) 100vw, 420px'}
          alt={`${vehicle.brand} ${vehicle.model} ${vehicle.version}`}
          loading={large ? 'eager' : 'lazy'}
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-2 left-3 rounded bg-white/85 px-2 py-0.5 text-[11px] font-semibold text-[#3A4150]">
          {vehicle.color}
        </span>
        {carGallery(vehicle.brand, vehicle.model).length > 1 && (
          <span className="absolute bottom-2 right-3 rounded bg-black/65 px-2 py-0.5 text-[11px] font-bold text-white">
            {carGallery(vehicle.brand, vehicle.model).length} fotos
          </span>
        )}
      </div>
    )
  }
  const path = BODY_PATHS[vehicle.category] ?? BODY_PATHS.Hatch
  return (
    <div
      className={`relative overflow-hidden bg-[#E9EBEF] ${large ? 'h-56 sm:h-64' : 'h-40'}`}
      aria-hidden="true"
    >
      <span className="absolute right-3 top-2 select-none text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#101318]/25">
        {vehicle.brand}
      </span>
      <svg viewBox="0 0 320 130" className="absolute inset-x-0 bottom-3 mx-auto w-[92%] max-w-[430px]">
        <ellipse cx="160" cy="112" rx="140" ry="7" fill="#101318" opacity="0.14" />
        <path d={path} fill={vehicle.color_hex} stroke="#101318" strokeOpacity="0.25" />
        <path
          d="M108 60 L128 44 Q134 40 146 40 L164 40 L164 60 Z M174 40 L196 40 Q208 40 218 52 L228 60 L174 60 Z"
          fill="#101318"
          opacity="0.72"
        />
        <rect x="160" y="62" width="3" height="34" fill="#101318" opacity="0.18" />
        <circle cx="86" cy="102" r="17" fill="#14171D" />
        <circle cx="86" cy="102" r="8" fill="#C7CBD4" />
        <circle cx="244" cy="102" r="17" fill="#14171D" />
        <circle cx="244" cy="102" r="8" fill="#C7CBD4" />
        <rect x="292" y="80" width="10" height="5" rx="2" fill="#F5C542" />
        <rect x="18" y="80" width="8" height="5" rx="2" fill="#C0392B" />
      </svg>
      <span className="absolute bottom-2 left-3 rounded bg-white/85 px-2 py-0.5 text-[11px] font-semibold text-[#3A4150]">
        {vehicle.color}
      </span>
    </div>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[#F4F5F7] px-3 py-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-[#171B22]">{value}</p>
    </div>
  )
}

const inputCls =
  'h-11 w-full rounded-lg border border-[#D7DBE2] bg-white px-3 text-sm text-[#171B22] outline-none focus:border-[#101318] focus:ring-2 focus:ring-[#101318]/10'
const labelCls = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]'

export default function App() {
  const [view, setView] = useState<View>('catalogo')
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [allVehicles, setAllVehicles] = useState<Vehicle[]>([])
  const [meta, setMeta] = useState<FiltersMeta | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  const [search, setSearch] = useState('')
  const [brand, setBrand] = useState('')
  const [category, setCategory] = useState('')
  const [fuel, setFuel] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minYear, setMinYear] = useState('')
  const [sort, setSort] = useState('featured')

  const [selected, setSelected] = useState<Vehicle | null>(null)
  const [testDriveFor, setTestDriveFor] = useState<Vehicle | null>(null)
  const [financingVehicleId, setFinancingVehicleId] = useState<number | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 4200)
  }

  const loadCatalog = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [list, filtersMeta] = await Promise.all([
        fetchVehicles({ search, brand, category, fuel, maxPrice, minYear, sort }),
        fetchFilters()
      ])
      setVehicles(list.vehicles)
      setMeta(filtersMeta)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar o catálogo')
    } finally {
      setLoading(false)
    }
  }, [search, brand, category, fuel, maxPrice, minYear, sort])

  const loadAll = useCallback(async () => {
    try {
      const list = await fetchVehicles({ sort: 'featured' })
      setAllVehicles(list.vehicles)
    } catch {
      /* catálogo principal já trata o erro */
    }
  }, [])

  useEffect(() => {
    const t = window.setTimeout(loadCatalog, 250)
    return () => window.clearTimeout(t)
  }, [loadCatalog])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const clearFilters = () => {
    setSearch('')
    setBrand('')
    setCategory('')
    setFuel('')
    setMaxPrice('')
    setMinYear('')
    setSort('featured')
  }

  const hasFilters = Boolean(search || brand || category || fuel || maxPrice || minYear)
  const featured = useMemo(() => allVehicles.filter((v) => v.featured), [allVehicles])

  const goFinancing = (vehicle: Vehicle) => {
    setFinancingVehicleId(vehicle.id)
    setSelected(null)
    setView('financiamento')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-40 bg-[#101318] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            onClick={() => setView('catalogo')}
            className="flex items-center gap-3 text-left"
            aria-label="AutoPrime Veículos — início"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C9A227] text-lg font-extrabold text-[#101318]">
              A
            </span>
            <span>
              <span className="block text-base font-extrabold leading-tight tracking-tight">
                AutoPrime <span className="text-[#C9A227]">Veículos</span>
              </span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-white/60">
                Seminovos selecionados
              </span>
            </span>
          </button>
          <nav className="flex items-center gap-1 text-sm font-semibold">
            {(
              [
                ['catalogo', 'Catálogo'],
                ['financiamento', 'Financiamento'],
                ['estoque', 'Estoque']
              ] as [View, string][]
            ).map(([v, label]) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-lg px-3 py-2 transition ${
                  view === v ? 'bg-white text-[#101318]' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {view === 'catalogo' && (
        <>
          {/* Vitrine */}
          <section className="bg-[#101318] text-white">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C9A227]">
                  Concessionária de seminovos
                </p>
                <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  Seu próximo carro, com procedência e financiamento sob medida.
                </h1>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/70">
                  Veículos revisados, laudo cautelar e garantia da loja. Busque, compare,
                  simule as parcelas e agende um test drive sem sair de casa.
                </p>
                <div className="mt-6 flex flex-wrap gap-6">
                  <div>
                    <p className="tabular text-2xl font-extrabold">{allVehicles.length}</p>
                    <p className="text-xs uppercase tracking-wide text-white/55">veículos em estoque</p>
                  </div>
                  <div>
                    <p className="tabular text-2xl font-extrabold">{meta?.brands.length ?? '—'}</p>
                    <p className="text-xs uppercase tracking-wide text-white/55">marcas</p>
                  </div>
                  <div>
                    <p className="tabular text-2xl font-extrabold">
                      {meta?.min_price ? brl(meta.min_price) : '—'}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-white/55">a partir de</p>
                  </div>
                </div>
              </div>
              {featured[0] && (
                <button
                  onClick={() => setSelected(featured[0])}
                  className="overflow-hidden rounded-2xl bg-white text-left shadow-xl transition hover:-translate-y-0.5"
                >
                  <CarArt vehicle={featured[0]} large />
                  <div className="flex items-end justify-between gap-3 px-5 py-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B14]">
                        Destaque da semana
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-[#171B22]">
                        {featured[0].brand} {featured[0].model}
                      </p>
                      <p className="text-sm text-[#5B6472]">
                        {featured[0].version} · {featured[0].year} · {kmFmt(featured[0].km)}
                      </p>
                    </div>
                    <p className="tabular whitespace-nowrap text-xl font-extrabold text-[#101318]">
                      {brl(featured[0].price)}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </section>

          {/* Filtros */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mt-6 rounded-2xl border border-[#E2E5EB] bg-white p-4 shadow-sm">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="busca">Buscar</label>
                  <input
                    id="busca"
                    className={inputCls}
                    placeholder="Ex.: Corolla, T-Cross, Hilux…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="marca">Marca</label>
                  <select id="marca" className={inputCls} value={brand} onChange={(e) => setBrand(e.target.value)}>
                    <option value="">Todas</option>
                    {meta?.brands.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="categoria">Categoria</label>
                  <select id="categoria" className={inputCls} value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Todas</option>
                    {meta?.categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="combustivel">Combustível</label>
                  <select id="combustivel" className={inputCls} value={fuel} onChange={(e) => setFuel(e.target.value)}>
                    <option value="">Todos</option>
                    {meta?.fuels.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="preco">Preço até</label>
                  <select id="preco" className={inputCls} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
                    <option value="">Qualquer preço</option>
                    <option value="80000">R$ 80 mil</option>
                    <option value="110000">R$ 110 mil</option>
                    <option value="150000">R$ 150 mil</option>
                    <option value="200000">R$ 200 mil</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="ano">Ano a partir de</label>
                  <select id="ano" className={inputCls} value={minYear} onChange={(e) => setMinYear(e.target.value)}>
                    <option value="">Qualquer ano</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="ordenar">Ordenar por</label>
                  <select id="ordenar" className={inputCls} value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="featured">Destaques</option>
                    <option value="price_asc">Menor preço</option>
                    <option value="price_desc">Maior preço</option>
                    <option value="year_desc">Mais novos</option>
                    <option value="year_asc">Mais antigos</option>
                    <option value="km_asc">Menor km</option>
                  </select>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <p className="text-[#5B6472]">
                  {loading ? 'Carregando…' : `${vehicles.length} veículo(s) encontrado(s)`}
                </p>
                {hasFilters && (
                  <button onClick={clearFilters} className="font-semibold text-[#101318] underline underline-offset-2">
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>

            {/* Catálogo */}
            {error ? (
              <p className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
            ) : !loading && vehicles.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-[#C9CEDA] bg-white px-6 py-12 text-center">
                <p className="text-lg font-bold">Nenhum veículo com esses filtros</p>
                <p className="mt-1 text-sm text-[#5B6472]">Ajuste a busca ou limpe os filtros para ver todo o estoque.</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-[#101318] px-5 py-2.5 text-sm font-bold text-white"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 pb-4 sm:grid-cols-2 lg:grid-cols-3">
                {vehicles.map((v) => (
                  <article
                    key={v.id}
                    className="overflow-hidden rounded-2xl border border-[#E2E5EB] bg-white shadow-sm transition hover:shadow-md"
                  >
                    <button onClick={() => setSelected(v)} className="block w-full text-left">
                      <CarArt vehicle={v} />
                    </button>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="text-base font-extrabold leading-snug">
                            {v.brand} {v.model}
                          </h2>
                          <p className="text-sm text-[#5B6472]">{v.version}</p>
                        </div>
                        {v.featured && (
                          <span className="shrink-0 rounded bg-[#FBF3D5] px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-[#7A5E08]">
                            Destaque
                          </span>
                        )}
                      </div>
                      <p className="tabular mt-3 text-[13px] text-[#3A4150]">
                        {v.year} · {kmFmt(v.km)} · {v.fuel} · {v.transmission}
                      </p>
                      <p className="tabular mt-2 text-2xl font-extrabold tracking-tight">{brl(v.price)}</p>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setSelected(v)}
                          className="rounded-lg border border-[#101318] px-3 py-2.5 text-sm font-bold text-[#101318] transition hover:bg-[#101318] hover:text-white"
                        >
                          Ver detalhes
                        </button>
                        <button
                          onClick={() => setTestDriveFor(v)}
                          className="rounded-lg bg-[#C9A227] px-3 py-2.5 text-sm font-bold text-[#101318] transition hover:bg-[#B8911F]"
                        >
                          Test drive
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <LeadSection vehicles={allVehicles} onDone={showToast} />
        </>
      )}

      {view === 'financiamento' && (
        <FinancingView
          vehicles={allVehicles}
          initialVehicleId={financingVehicleId}
          onTestDrive={setTestDriveFor}
        />
      )}

      {view === 'estoque' && (
        <StockView
          vehicles={allVehicles}
          onChanged={async () => {
            await Promise.all([loadAll(), loadCatalog()])
          }}
          onToast={showToast}
        />
      )}

      <footer className="mt-10 bg-[#101318] text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm sm:px-6 md:grid-cols-3">
          <div>
            <p className="text-base font-extrabold">
              AutoPrime <span className="text-[#C9A227]">Veículos</span>
            </p>
            <p className="mt-2 leading-relaxed text-white/65">
              Seminovos revisados, com laudo cautelar, garantia da loja e financiamento
              com as principais financeiras.
            </p>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wide text-white/50">Loja</p>
            <p className="mt-2 leading-relaxed text-white/75">
              Av. das Nações, 1200 — Suzano/SP
              <br />
              Seg a sex, 9h às 18h · Sáb, 9h às 14h
            </p>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wide text-white/50">Tecnologia</p>
            <p className="mt-2 leading-relaxed text-white/75">
              Front-end em React + TypeScript, API em Python (FastAPI) e banco de dados
              SQL. Projeto de vitrine de Guilherme Broggio Sousa (Morgadoxss). Demonstração — catálogo de exemplo.
            </p>
          </div>
        </div>
      </footer>

      {selected && (
        <DetailModal
          vehicle={selected}
          onClose={() => setSelected(null)}
          onFinancing={goFinancing}
          onTestDrive={(v) => {
            setSelected(null)
            setTestDriveFor(v)
          }}
        />
      )}

      {testDriveFor && (
        <TestDriveModal
          vehicle={testDriveFor}
          onClose={() => setTestDriveFor(null)}
          onDone={(msg) => {
            setTestDriveFor(null)
            showToast(msg)
          }}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl bg-[#101318] px-5 py-3.5 text-center text-sm font-semibold text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  )
}

function ModalShell({
  title,
  onClose,
  children
}: {
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E7EAF0] bg-white px-5 py-4">
          <h2 className="text-base font-extrabold">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1F3F6] text-lg font-bold text-[#3A4150]"
          >
            ×
          </button>
        </div>
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  )
}

function DetailModal({
  vehicle,
  onClose,
  onFinancing,
  onTestDrive
}: {
  vehicle: Vehicle
  onClose: () => void
  onFinancing: (v: Vehicle) => void
  onTestDrive: (v: Vehicle) => void
}) {
  const photos = carGallery(vehicle.brand, vehicle.model)
  const [photoIdx, setPhotoIdx] = useState(0)
  const current = photos[Math.min(photoIdx, Math.max(photos.length - 1, 0))]
  const go = (dir: number) =>
    setPhotoIdx((i) => (i + dir + photos.length) % photos.length)
  return (
    <ModalShell title={`${vehicle.brand} ${vehicle.model}`} onClose={onClose}>
      <div className="-mx-5 -mt-5">
        {current ? (
          <div className="relative overflow-hidden bg-[#E9EBEF]">
            <img
              key={current.src960}
              src={current.src960}
              alt={`${vehicle.brand} ${vehicle.model} — ${current.label}`}
              className="h-64 w-full object-cover sm:h-80"
            />
            <span className="absolute bottom-3 left-3 rounded bg-black/65 px-2.5 py-1 text-xs font-bold text-white">
              {current.label}
            </span>
            {photos.length > 1 && (
              <>
                <span className="absolute bottom-3 right-3 rounded bg-black/65 px-2.5 py-1 text-xs font-bold text-white">
                  {photoIdx + 1} / {photos.length}
                </span>
                <button
                  onClick={() => go(-1)}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-extrabold text-[#101318] shadow"
                >
                  ‹
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Próxima foto"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-extrabold text-[#101318] shadow"
                >
                  ›
                </button>
              </>
            )}
          </div>
        ) : (
          <CarArt vehicle={vehicle} large />
        )}
      </div>
      {photos.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {photos.map((ph, i) => (
            <button
              key={ph.src500 + i}
              onClick={() => setPhotoIdx(i)}
              aria-label={`Ver foto: ${ph.label}`}
              className={`relative shrink-0 overflow-hidden rounded-lg border-2 ${
                i === photoIdx ? 'border-[#C9A227]' : 'border-transparent opacity-75'
              }`}
            >
              <img src={ph.src500} alt="" loading="lazy" className="h-16 w-24 object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-black/60 px-1 py-0.5 text-[10px] font-bold text-white">
                {ph.label}
              </span>
            </button>
          ))}
        </div>
      )}
      {current && (
        <p className="mt-2 text-right text-[11px] text-[#8A919E]">
          Fotos ilustrativas do modelo:{' '}
          <a href={current.page} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {current.artist} · {current.license} · {current.source}
          </a>
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#5B6472]">{vehicle.version}</p>
          <p className="tabular text-3xl font-extrabold tracking-tight">{brl(vehicle.price)}</p>
        </div>
        <span className="rounded bg-[#EEF1F5] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#3A4150]">
          {vehicle.category}
        </span>
      </div>
      {vehicle.description && (
        <p className="mt-3 text-sm leading-relaxed text-[#3A4150]">{vehicle.description}</p>
      )}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <Spec label="Ano" value={String(vehicle.year)} />
        <Spec label="Quilometragem" value={kmFmt(vehicle.km)} />
        <Spec label="Combustível" value={vehicle.fuel} />
        <Spec label="Câmbio" value={vehicle.transmission} />
        <Spec label="Motor" value={vehicle.engine || '—'} />
        <Spec label="Portas" value={String(vehicle.doors)} />
        <Spec label="Cor" value={vehicle.color} />
        <Spec label="Categoria" value={vehicle.category} />
      </div>
      {vehicle.features.length > 0 && (
        <>
          <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wide">Equipamentos</h3>
          <ul className="mt-2 grid gap-1.5 text-sm text-[#3A4150] sm:grid-cols-2">
            {vehicle.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" />
                {f}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
        <button
          onClick={() => onFinancing(vehicle)}
          className="rounded-lg bg-[#101318] px-4 py-3 text-sm font-bold text-white"
        >
          Simular financiamento
        </button>
        <button
          onClick={() => onTestDrive(vehicle)}
          className="rounded-lg bg-[#C9A227] px-4 py-3 text-sm font-bold text-[#101318]"
        >
          Agendar test drive
        </button>
      </div>
    </ModalShell>
  )
}

function TestDriveModal({
  vehicle,
  onClose,
  onDone
}: {
  vehicle: Vehicle
  onClose: () => void
  onDone: (msg: string) => void
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('10:00')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const res = await createTestDrive({ vehicle_id: vehicle.id, name, phone, date, time })
      const [y, m, d] = res.date.split('-')
      onDone(`Test drive agendado: ${res.vehicle}, dia ${d}/${m}/${y} às ${res.time}. Te esperamos!`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao agendar')
      setSaving(false)
    }
  }

  return (
    <ModalShell title="Agendar test drive" onClose={onClose}>
      <p className="text-sm text-[#3A4150]">
        <strong>
          {vehicle.brand} {vehicle.model}
        </strong>{' '}
        · {vehicle.version} · {vehicle.year}
      </p>
      <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="td-nome">Seu nome</label>
          <input id="td-nome" required className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome completo" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="td-tel">Telefone / WhatsApp</label>
          <input id="td-tel" required className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(11) 90000-0000" inputMode="tel" />
        </div>
        <div>
          <label className={labelCls} htmlFor="td-data">Data</label>
          <input id="td-data" required type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="td-hora">Horário</label>
          <select id="td-hora" className={inputCls} value={time} onChange={(e) => setTime(e.target.value)}>
            {['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        {error && <p className="text-sm font-semibold text-red-700 sm:col-span-2">{error}</p>}
        <button
          disabled={saving}
          className="rounded-lg bg-[#101318] px-4 py-3 text-sm font-bold text-white disabled:opacity-60 sm:col-span-2"
        >
          {saving ? 'Agendando…' : 'Confirmar agendamento'}
        </button>
      </form>
    </ModalShell>
  )
}

function LeadSection({
  vehicles,
  onDone
}: {
  vehicles: Vehicle[]
  onDone: (msg: string) => void
}) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [vehicleId, setVehicleId] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await createLead({
        vehicle_id: vehicleId ? Number(vehicleId) : null,
        name,
        contact,
        message
      })
      setName('')
      setContact('')
      setVehicleId('')
      setMessage('')
      onDone('Interesse registrado! Nossa equipe entra em contato em breve.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 pt-8 sm:px-6">
      <div className="grid gap-8 rounded-2xl bg-[#101318] p-6 text-white sm:p-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C9A227]">Fale com a loja</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            Não achou o carro que procura?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Deixe seu contato e o modelo de interesse. A gente busca no estoque parceiro,
            avalia seu usado na troca e retorna com as condições.
          </p>
        </div>
        <form onSubmit={submit} className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-white/60" htmlFor="lead-nome">Nome</label>
            <input id="lead-nome" required className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-white/60" htmlFor="lead-contato">Telefone ou e-mail</label>
            <input id="lead-contato" required className={inputCls} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="(11) 90000-0000" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-white/60" htmlFor="lead-veiculo">Veículo de interesse</label>
            <select id="lead-veiculo" className={inputCls} value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
              <option value="">Ainda estou pesquisando</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.brand} {v.model} {v.year} — {brl(v.price)}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-white/60" htmlFor="lead-msg">Mensagem</label>
            <textarea
              id="lead-msg"
              className="w-full rounded-lg border border-[#D7DBE2] bg-white px-3 py-2.5 text-sm text-[#171B22] outline-none focus:border-[#C9A227]"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ex.: tenho um carro para dar na troca, aceitam?"
            />
          </div>
          {error && <p className="text-sm font-semibold text-red-300 sm:col-span-2">{error}</p>}
          <button disabled={saving} className="rounded-lg bg-[#C9A227] px-4 py-3 text-sm font-bold text-[#101318] disabled:opacity-60 sm:col-span-2">
            {saving ? 'Enviando…' : 'Enviar interesse'}
          </button>
        </form>
      </div>
    </section>
  )
}

function FinancingView({
  vehicles,
  initialVehicleId,
  onTestDrive
}: {
  vehicles: Vehicle[]
  initialVehicleId: number | null
  onTestDrive: (v: Vehicle) => void
}) {
  const [vehicleId, setVehicleId] = useState<string>(
    initialVehicleId ? String(initialVehicleId) : ''
  )
  const vehicle = vehicles.find((v) => v.id === Number(vehicleId)) ?? null
  const [price, setPrice] = useState(120000)
  const [downPct, setDownPct] = useState(30)
  const [months, setMonths] = useState(48)
  const [rate, setRate] = useState(1.49)
  const [result, setResult] = useState<FinancingResult | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (initialVehicleId) setVehicleId(String(initialVehicleId))
  }, [initialVehicleId])

  useEffect(() => {
    if (vehicle) setPrice(vehicle.price)
  }, [vehicle])

  const downPayment = Math.round((price * downPct) / 100)

  useEffect(() => {
    let cancelled = false
    simulateFinancing({ price, down_payment: downPayment, months, monthly_rate: rate })
      .then((r) => {
        if (!cancelled) {
          setResult(r)
          setError('')
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Erro na simulação')
      })
    return () => {
      cancelled = true
    }
  }, [price, downPayment, months, rate])

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#9A7B14]">Financiamento</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Simule as parcelas</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6472]">
        Escolha um veículo do estoque ou informe o valor, ajuste entrada, prazo e taxa.
        O cálculo é feito no servidor, em Python, pela tabela Price.
      </p>

      <div className="mt-7 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-[#E2E5EB] bg-white p-6 shadow-sm">
          <label className={labelCls} htmlFor="fin-veiculo">Veículo do estoque</label>
          <select
            id="fin-veiculo"
            className={inputCls}
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
          >
            <option value="">Informar valor manualmente</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.brand} {v.model} {v.year} — {brl(v.price)}
              </option>
            ))}
          </select>

          {vehicle && (
            <div className="mt-4 overflow-hidden rounded-xl border border-[#E7EAF0]">
              <CarArt vehicle={vehicle} />
            </div>
          )}

          <div className="mt-6 grid gap-6">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="fin-preco" className="font-semibold">Preço do veículo</label>
                <span className="tabular font-extrabold">{brl(price)}</span>
              </div>
              <input
                id="fin-preco"
                type="range"
                min={30000}
                max={350000}
                step={1000}
                value={price}
                onChange={(e) => {
                  setPrice(Number(e.target.value))
                  setVehicleId('')
                }}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="fin-entrada" className="font-semibold">
                  Entrada ({downPct}%)
                </label>
                <span className="tabular font-extrabold">{brl(downPayment)}</span>
              </div>
              <input
                id="fin-entrada"
                type="range"
                min={0}
                max={80}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="fin-meses">Parcelas</label>
                <select id="fin-meses" className={inputCls} value={months} onChange={(e) => setMonths(Number(e.target.value))}>
                  {[12, 24, 36, 48, 60].map((m) => (
                    <option key={m} value={m}>{m}x</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="fin-taxa">Taxa mensal (%)</label>
                <input
                  id="fin-taxa"
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  className={inputCls}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="h-fit rounded-2xl bg-[#101318] p-6 text-white shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C9A227]">Resultado</p>
          {error ? (
            <p className="mt-4 text-sm font-semibold text-red-300">{error}</p>
          ) : result ? (
            <>
              <p className="tabular mt-4 text-4xl font-extrabold tracking-tight">
                {result.months}x de {brlCents(result.installment)}
              </p>
              <dl className="tabular mt-6 space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <dt className="text-white/60">Preço do veículo</dt>
                  <dd className="font-bold">{brlCents(result.price)}</dd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <dt className="text-white/60">Entrada</dt>
                  <dd className="font-bold">{brlCents(result.down_payment)}</dd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <dt className="text-white/60">Valor financiado</dt>
                  <dd className="font-bold">{brlCents(result.financed)}</dd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <dt className="text-white/60">Juros no período</dt>
                  <dd className="font-bold">{brlCents(result.total_interest)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/60">Total pago</dt>
                  <dd className="font-bold">{brlCents(result.total_paid)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-white/50">
                Simulação ilustrativa pela tabela Price, sem seguros e taxas administrativas.
                Condições finais sujeitas à análise de crédito.
              </p>
              {vehicle && (
                <button
                  onClick={() => onTestDrive(vehicle)}
                  className="mt-5 w-full rounded-lg bg-[#C9A227] px-4 py-3 text-sm font-bold text-[#101318]"
                >
                  Agendar test drive deste carro
                </button>
              )}
            </>
          ) : (
            <p className="mt-4 text-sm text-white/70">Calculando…</p>
          )}
        </section>
      </div>
    </main>
  )
}

function StockView({
  vehicles,
  onChanged,
  onToast
}: {
  vehicles: Vehicle[]
  onChanged: () => Promise<void>
  onToast: (msg: string) => void
}) {
  const [form, setForm] = useState({
    brand: '',
    model: '',
    version: '',
    year: new Date().getFullYear(),
    price: '',
    km: '0',
    fuel: 'Flex',
    transmission: 'Automático',
    color: '',
    color_hex: '#3B4252',
    category: 'Hatch',
    engine: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [testDrives, setTestDrives] = useState<TestDrive[]>([])
  const [leads, setLeads] = useState<Lead[]>([])

  const loadAdmin = useCallback(async () => {
    try {
      const [td, ld] = await Promise.all([fetchTestDrives(), fetchLeads()])
      setTestDrives(td.test_drives)
      setLeads(ld.leads)
    } catch {
      /* listas administrativas são complementares */
    }
  }, [])

  useEffect(() => {
    loadAdmin()
  }, [loadAdmin])

  const set = (key: string, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const created = await createVehicle({
        ...form,
        year: Number(form.year),
        price: Number(form.price),
        km: Number(form.km),
        doors: 4,
        description: '',
        features: []
      })
      onToast(`${created.brand} ${created.model} entrou no estoque.`)
      setForm({ ...form, brand: '', model: '', version: '', price: '', km: '0', color: '', engine: '' })
      await onChanged()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao cadastrar veículo')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (v: Vehicle) => {
    if (!window.confirm(`Remover ${v.brand} ${v.model} do estoque?`)) return
    try {
      await deleteVehicle(v.id)
      onToast(`${v.brand} ${v.model} removido do estoque.`)
      await onChanged()
      loadAdmin()
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'Erro ao remover veículo')
    }
  }

  const totalValue = vehicles.reduce((sum, v) => sum + v.price, 0)

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#9A7B14]">Área da loja</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Estoque</h1>
      <p className="tabular mt-2 text-sm text-[#5B6472]">
        {vehicles.length} veículos · {brl(totalValue)} em estoque
      </p>

      <div className="mt-7 grid items-start gap-5 lg:grid-cols-[1fr_1.4fr]">
        <section className="rounded-2xl border border-[#E2E5EB] bg-white p-6 shadow-sm">
          <h2 className="text-base font-extrabold">Adicionar veículo</h2>
          <form onSubmit={submit} className="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="st-marca">Marca</label>
              <input id="st-marca" required className={inputCls} value={form.brand} onChange={(e) => set('brand', e.target.value)} placeholder="Toyota" />
            </div>
            <div>
              <label className={labelCls} htmlFor="st-modelo">Modelo</label>
              <input id="st-modelo" required className={inputCls} value={form.model} onChange={(e) => set('model', e.target.value)} placeholder="Corolla" />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="st-versao">Versão</label>
              <input id="st-versao" className={inputCls} value={form.version} onChange={(e) => set('version', e.target.value)} placeholder="Altis Premium Hybrid" />
            </div>
            <div>
              <label className={labelCls} htmlFor="st-ano">Ano</label>
              <input id="st-ano" required type="number" className={inputCls} value={form.year} onChange={(e) => set('year', Number(e.target.value))} />
            </div>
            <div>
              <label className={labelCls} htmlFor="st-preco">Preço (R$)</label>
              <input id="st-preco" required type="number" min="1" className={inputCls} value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="120000" />
            </div>
            <div>
              <label className={labelCls} htmlFor="st-km">Quilometragem</label>
              <input id="st-km" type="number" min="0" className={inputCls} value={form.km} onChange={(e) => set('km', e.target.value)} />
            </div>
            <div>
              <label className={labelCls} htmlFor="st-categoria">Categoria</label>
              <select id="st-categoria" className={inputCls} value={form.category} onChange={(e) => set('category', e.target.value)}>
                {['Hatch', 'Sedã', 'SUV', 'Picape'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="st-combustivel">Combustível</label>
              <select id="st-combustivel" className={inputCls} value={form.fuel} onChange={(e) => set('fuel', e.target.value)}>
                {['Flex', 'Gasolina', 'Diesel', 'Híbrido', 'Elétrico'].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="st-cambio">Câmbio</label>
              <select id="st-cambio" className={inputCls} value={form.transmission} onChange={(e) => set('transmission', e.target.value)}>
                {['Automático', 'Automático CVT', 'Manual'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="st-cor">Cor</label>
              <input id="st-cor" required className={inputCls} value={form.color} onChange={(e) => set('color', e.target.value)} placeholder="Prata" />
            </div>
            <div>
              <label className={labelCls} htmlFor="st-corhex">Tom da carroceria</label>
              <input id="st-corhex" type="color" className="h-11 w-full cursor-pointer rounded-lg border border-[#D7DBE2] bg-white px-1" value={form.color_hex} onChange={(e) => set('color_hex', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="st-motor">Motor</label>
              <input id="st-motor" className={inputCls} value={form.engine} onChange={(e) => set('engine', e.target.value)} placeholder="1.0 Turbo 116 cv" />
            </div>
            {error && <p className="text-sm font-semibold text-red-700 sm:col-span-2">{error}</p>}
            <button disabled={saving} className="rounded-lg bg-[#101318] px-4 py-3 text-sm font-bold text-white disabled:opacity-60 sm:col-span-2">
              {saving ? 'Cadastrando…' : 'Cadastrar no estoque'}
            </button>
          </form>
        </section>

        <div className="grid gap-5">
          <section className="overflow-hidden rounded-2xl border border-[#E2E5EB] bg-white shadow-sm">
            <h2 className="border-b border-[#E7EAF0] px-5 py-4 text-base font-extrabold">
              Veículos cadastrados
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="bg-[#F7F8FA] text-left text-xs uppercase tracking-wide text-[#5B6472]">
                    <th className="px-5 py-3 font-semibold">Veículo</th>
                    <th className="px-3 py-3 font-semibold">Ano</th>
                    <th className="px-3 py-3 font-semibold">Km</th>
                    <th className="px-3 py-3 text-right font-semibold">Preço</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((v) => (
                    <tr key={v.id} className="border-t border-[#EEF0F4]">
                      <td className="px-5 py-3">
                        <span className="font-bold">{v.brand} {v.model}</span>
                        <span className="block text-xs text-[#5B6472]">{v.version}</span>
                      </td>
                      <td className="tabular px-3 py-3">{v.year}</td>
                      <td className="tabular px-3 py-3">{v.km.toLocaleString('pt-BR')}</td>
                      <td className="tabular px-3 py-3 text-right font-bold">{brl(v.price)}</td>
                      <td className="px-5 py-3 text-right">
                        <button
                          onClick={() => remove(v)}
                          className="rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-50"
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E2E5EB] bg-white p-5 shadow-sm">
            <h2 className="text-base font-extrabold">Test drives agendados</h2>
            {testDrives.length === 0 ? (
              <p className="mt-2 text-sm text-[#5B6472]">Nenhum agendamento ainda.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[#EEF0F4] text-sm">
                {testDrives.map((td) => (
                  <li key={td.id} className="flex flex-wrap justify-between gap-2 py-2.5">
                    <span>
                      <strong>{td.name}</strong> · {td.brand} {td.model}
                    </span>
                    <span className="tabular text-[#5B6472]">
                      {td.date.split('-').reverse().join('/')} às {td.time} · {td.phone}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-[#E2E5EB] bg-white p-5 shadow-sm">
            <h2 className="text-base font-extrabold">Interesses recebidos</h2>
            {leads.length === 0 ? (
              <p className="mt-2 text-sm text-[#5B6472]">Nenhum interesse registrado ainda.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[#EEF0F4] text-sm">
                {leads.map((lead) => (
                  <li key={lead.id} className="py-2.5">
                    <p>
                      <strong>{lead.name}</strong> · {lead.contact}
                      {lead.brand && (
                        <span className="text-[#5B6472]"> · {lead.brand} {lead.model}</span>
                      )}
                    </p>
                    {lead.message && <p className="mt-0.5 text-[#5B6472]">{lead.message}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
