"""
AutoPrime Veículos — back-end em Python (FastAPI) + banco SQL (SQLite).

Autor: Guilherme Broggio Sousa (Morgadoxss).

Arquitetura multi-linguagem do projeto:
  - Front-end: React + TypeScript (pasta frontend/, build servido daqui)
  - API:       Python + FastAPI (este arquivo)
  - Banco:     SQL — SQLite com consultas SQL reais (sqlite3)

Rodar local:
    pip install -r requirements.txt
    cd frontend && npm install && npm run build && cd ..
    uvicorn app:app --reload
"""

import datetime
import hmac
import json
import math
import os
import re
import sqlite3
from contextlib import asynccontextmanager, contextmanager
from pathlib import Path
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Query, Request
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get("DATABASE_PATH", BASE_DIR / "concessionaria.db"))
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"

@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(title="Concessionária API", version="1.0.0", lifespan=lifespan)


@app.middleware("http")
async def security_headers_middleware(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


def require_admin(request: Request) -> None:
    """Protege rotas administrativas quando ADMIN_TOKEN estiver definido no ambiente."""
    admin_token = os.environ.get("ADMIN_TOKEN", "").strip()
    if not admin_token:
        return
    header_token = request.headers.get("x-admin-token", "").strip()
    auth_header = request.headers.get("authorization", "").strip()
    bearer_token = (
        auth_header[7:].strip() if auth_header.lower().startswith("bearer ") else ""
    )
    candidate = header_token or bearer_token
    if not candidate or not hmac.compare_digest(candidate, admin_token):
        raise HTTPException(status_code=401, detail="Acesso administrativo não autorizado")


# --------------------------------------------------------------------------
# Banco de dados (SQL / SQLite)
# --------------------------------------------------------------------------
@contextmanager
def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode = WAL")
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


SCHEMA = """
CREATE TABLE IF NOT EXISTS vehicles (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    brand        TEXT    NOT NULL,
    model        TEXT    NOT NULL,
    version      TEXT    NOT NULL DEFAULT '',
    year         INTEGER NOT NULL,
    price        REAL    NOT NULL CHECK (price > 0),
    km           INTEGER NOT NULL DEFAULT 0 CHECK (km >= 0),
    fuel         TEXT    NOT NULL,
    transmission TEXT    NOT NULL,
    color        TEXT    NOT NULL,
    color_hex    TEXT    NOT NULL DEFAULT '#3B4252',
    category     TEXT    NOT NULL,
    engine       TEXT    NOT NULL DEFAULT '',
    doors        INTEGER NOT NULL DEFAULT 4,
    description  TEXT    NOT NULL DEFAULT '',
    features     TEXT    NOT NULL DEFAULT '[]',
    featured     INTEGER NOT NULL DEFAULT 0,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS test_drives (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    name       TEXT    NOT NULL,
    phone      TEXT    NOT NULL,
    date       TEXT    NOT NULL,
    time       TEXT    NOT NULL,
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS leads (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER REFERENCES vehicles(id) ON DELETE SET NULL,
    name       TEXT    NOT NULL,
    contact    TEXT    NOT NULL,
    message    TEXT    NOT NULL DEFAULT '',
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS meta (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vehicles_brand ON vehicles(brand);
CREATE INDEX IF NOT EXISTS idx_vehicles_category ON vehicles(category);
CREATE INDEX IF NOT EXISTS idx_vehicles_price ON vehicles(price);
CREATE INDEX IF NOT EXISTS idx_test_drives_vehicle_id ON test_drives(vehicle_id);
"""

# Estoque fictício de demonstração (marcas/modelos reais, dados inventados).
SEED_VEHICLES = [
    # brand, model, version, year, price, km, fuel, transmission, color, hex, category, engine, doors, description, features, featured
    ("Toyota", "Corolla", "Altis Premium Hybrid", 2024, 189900, 12400, "Híbrido", "Automático CVT", "Branco Perolizado", "#E8E9EB", "Sedã", "1.8 Hybrid 122 cv", 4,
     "Sedã híbrido completo, revisões na concessionária e garantia de fábrica vigente.",
     ["Ar-condicionado digital dual zone", "Central multimídia 10\"", "Piloto automático adaptativo", "Sensor de estacionamento", "Bancos em couro"], 1),
    ("Volkswagen", "T-Cross", "Highline 250 TSI", 2023, 142900, 28150, "Flex", "Automático", "Cinza Platinum", "#6B7280", "SUV", "1.4 TSI 150 cv", 4,
     "SUV compacto turbo, único dono, pneus novos e laudo cautelar aprovado.",
     ["Painel digital", "Câmera de ré", "Carregador por indução", "Faróis full LED"], 1),
    ("Jeep", "Compass", "Longitude TD350", 2022, 169900, 45300, "Diesel", "Automático", "Preto Carbon", "#1F2430", "SUV", "2.0 Turbo Diesel 170 cv", 4,
     "SUV médio diesel 4x4, ideal para estrada e terra, manutenção em dia.",
     ["Tração 4x4", "Bancos em couro", "Multimídia 10,1\"", "Controle de descida"], 1),
    ("Chevrolet", "Onix", "Premier 1.0 Turbo", 2023, 92900, 19800, "Flex", "Automático", "Vermelho Carmim", "#9B2226", "Hatch", "1.0 Turbo 116 cv", 4,
     "Hatch turbo econômico, completo e com baixa quilometragem.",
     ["Wi-Fi nativo", "Carregador por indução", "Alerta de ponto cego", "Chave presencial"], 0),
    ("Hyundai", "HB20", "Platinum Plus", 2024, 104900, 8600, "Flex", "Automático", "Azul Sapphire", "#1D4E89", "Hatch", "1.0 TGDI 120 cv", 4,
     "Seminovo praticamente zero, garantia Hyundai até 2029.",
     ["Multimídia 8\"", "Câmera de ré", "Piloto automático", "Rodas de liga leve"], 0),
    ("Fiat", "Fastback", "Limited Edition Abarth", 2024, 154900, 9200, "Flex", "Automático", "Cinza Strato", "#4B5563", "SUV", "1.3 Turbo 185 cv", 4,
     "SUV cupê esportivo com motor turbo de 185 cv e visual Abarth.",
     ["Modo Sport", "Escape esportivo", "Multimídia 10,1\"", "Freio de mão eletrônico"], 1),
    ("Honda", "Civic", "Touring", 2021, 159900, 52100, "Gasolina", "Automático CVT", "Prata Lunar", "#9CA3AF", "Sedã", "1.5 Turbo 173 cv", 4,
     "Sedã turbo reconhecido pela confiabilidade, revisões carimbadas.",
     ["Teto solar", "Bancos em couro", "Honda Sensing", "Som premium"], 0),
    ("Toyota", "Hilux", "SRX 4x4", 2023, 289900, 38700, "Diesel", "Automático", "Branco Polar", "#F3F4F6", "Picape", "2.8 Turbo Diesel 204 cv", 4,
     "Picape diesel 4x4 cabine dupla, pronta para trabalho e lazer.",
     ["Tração 4x4 reduzida", "Capota marítima", "Santo Antônio", "Câmera 360°"], 1),
    ("Volkswagen", "Polo", "Highline TSI", 2023, 102900, 23400, "Flex", "Automático", "Branco Cristal", "#EDEFF2", "Hatch", "1.0 TSI 116 cv", 4,
     "Hatch premium com painel digital e excelente consumo.",
     ["Painel digital 10,25\"", "ACC", "Multimídia VW Play", "Sensor dianteiro e traseiro"], 0),
    ("Hyundai", "Creta", "Ultimate", 2023, 149900, 27600, "Flex", "Automático", "Preto Onix", "#171A21", "SUV", "2.0 167 cv", 4,
     "SUV completo com teto panorâmico e pacote de segurança Hyundai SmartSense.",
     ["Teto solar panorâmico", "Câmera 360°", "Bancos ventilados", "Alerta de colisão"], 0),
    ("Fiat", "Argo", "Drive 1.3", 2022, 71900, 41900, "Flex", "Manual", "Vermelho Monte Carlo", "#B91C1C", "Hatch", "1.3 Firefly 107 cv", 4,
     "Ótimo custo-benefício para o dia a dia, IPVA pago.",
     ["Multimídia 7\"", "Direção elétrica", "Vidros elétricos nas 4 portas"], 0),
    ("Renault", "Kwid", "Outsider", 2023, 64900, 18300, "Flex", "Manual", "Laranja Ocre", "#C05621", "Hatch", "1.0 71 cv", 4,
     "Compacto econômico, perfeito como primeiro carro.",
     ["Multimídia 8\" com espelhamento", "Câmera de ré", "Start-stop"], 0),
    ("Ford", "Ranger", "XLS 4x4", 2022, 219900, 61200, "Diesel", "Automático", "Azul Belize", "#2456A6", "Picape", "2.2 Turbo Diesel 160 cv", 4,
     "Picape diesel 4x4 robusta, revisada e com garantia da loja.",
     ["Tração 4x4", "Protetor de caçamba", "Estribos laterais", "Multimídia SYNC"], 0),
    ("Nissan", "Kicks", "Exclusive", 2023, 134900, 22100, "Flex", "Automático CVT", "Cinza Grafite", "#374151", "SUV", "1.6 113 cv", 4,
     "SUV confortável e econômico, visão 360° e som Bose.",
     ["Visão 360°", "Som Bose", "Alerta de ponto cego", "Chave inteligente"], 0),
    ("Fiat", "Strada", "Volcano CD 1.3", 2024, 119900, 15200, "Flex", "Manual", "Prata Bari", "#9CA3AF", "Picape", "1.3 Firefly 107 cv", 4,
     "Picape cabine dupla mais vendida do Brasil, caçamba prática e baixo consumo.",
     ["Central multimídia 7\"", "Câmera de ré", "Capota marítima", "Controle de tração"], 1),
    ("Fiat", "Toro", "Volcano 1.3 Turbo", 2023, 164900, 31400, "Flex", "Automático", "Cinza Granite", "#4B5563", "Picape", "1.3 Turbo 185 cv", 4,
     "Picape média confortável como SUV, com caçamba espaçosa e revisões na Fiat.",
     ["Multimídia 10,1\"", "Bancos em couro", "Carregador por indução", "Sensor dianteiro e traseiro"], 1),
    ("Toyota", "Corolla Cross", "XRX Hybrid", 2024, 199900, 11800, "Híbrido", "Automático CVT", "Vermelho Granada", "#9B2226", "SUV", "1.8 Hybrid 122 cv", 4,
     "SUV híbrido econômico, garantia Toyota e pacote completo de segurança.",
     ["Toyota Safety Sense", "Multimídia 9\"", "Bancos em couro", "Piloto automático adaptativo"], 1),
    ("Honda", "HR-V", "EXL Sensing", 2023, 154900, 26900, "Flex", "Automático CVT", "Preto Cristal", "#171A21", "SUV", "1.5 Turbo 177 cv", 4,
     "SUV turbo com Honda Sensing e interior espaçoso, único dono.",
     ["Honda Sensing", "Multimídia 8\"", "Bancos em couro", "Câmera de ré multivisão"], 0),
    ("Chevrolet", "Tracker", "Premier 1.2 Turbo", 2023, 139900, 24100, "Flex", "Automático", "Azul Seeker", "#2456A6", "SUV", "1.2 Turbo 133 cv", 4,
     "SUV turbo completo com teto panorâmico e Wi-Fi nativo.",
     ["Teto solar panorâmico", "Wi-Fi nativo", "Alerta de ponto cego", "Carregador por indução"], 0),
    ("Jeep", "Renegade", "Longitude T270", 2023, 134900, 29800, "Flex", "Automático", "Vermelho Colorado", "#B91C1C", "SUV", "1.3 Turbo 185 cv", 4,
     "SUV compacto turbo com visual Jeep e ótimo desempenho na cidade e estrada.",
     ["Multimídia 8,4\"", "Câmera de ré", "Freio de estacionamento eletrônico", "Rodas de liga leve"], 0),
    ("Fiat", "Mobi", "Like 1.0", 2023, 61900, 21300, "Flex", "Manual", "Vermelho Monte Carlo", "#B91C1C", "Hatch", "1.0 Firefly 75 cv", 4,
     "Compacto econômico e fácil de estacionar, ideal para o dia a dia.",
     ["Ar-condicionado", "Direção elétrica", "Vidros e travas elétricas"], 0),
    ("Fiat", "Cronos", "Precision 1.3", 2023, 84900, 18700, "Flex", "Automático CVT", "Prata Bari", "#9CA3AF", "Sedã", "1.3 Firefly 107 cv", 4,
     "Sedã compacto com porta-malas grande e câmbio CVT econômico.",
     ["Multimídia 7\"", "Câmera de ré", "Piloto automático", "Chave presencial"], 0),
    ("Volkswagen", "Virtus", "Highline 200 TSI", 2023, 117900, 22500, "Flex", "Automático", "Cinza Platinum", "#6B7280", "Sedã", "1.0 TSI 128 cv", 4,
     "Sedã turbo espaçoso, painel digital e porta-malas de 521 litros.",
     ["Painel digital", "Multimídia VW Play", "ACC", "Sensor de estacionamento"], 0),
    ("Volkswagen", "Nivus", "Highline 200 TSI", 2024, 132900, 9600, "Flex", "Automático", "Azul Titan", "#1D4E89", "SUV", "1.0 TSI 128 cv", 4,
     "SUV cupê seminovo, visual moderno e pacote completo de tecnologia.",
     ["Painel digital", "ACC", "Multimídia VW Play", "Carregador por indução"], 1),
    ("Fiat", "Pulse", "Impetus 1.0 Turbo", 2023, 112900, 26400, "Flex", "Automático CVT", "Cinza Strato", "#4B5563", "SUV", "1.0 Turbo 130 cv", 4,
     "SUV compacto turbo com visual esportivo e ótimo custo-benefício.",
     ["Multimídia 10,1\"", "Câmera de ré", "Freio de mão eletrônico", "Rodas de liga leve"], 0),
    ("Chevrolet", "S10", "High Country 2.8 Diesel", 2022, 249900, 48700, "Diesel", "Automático", "Preto Ouro Negro", "#171A21", "Picape", "2.8 Turbo Diesel 200 cv", 4,
     "Picape diesel topo de linha, 4x4, revisada e pronta para qualquer terreno.",
     ["Tração 4x4", "Bancos em couro", "Alerta de colisão", "Capota marítima"], 1),
    ("Volkswagen", "Saveiro", "Extreme CD 1.6", 2023, 104900, 19800, "Flex", "Manual", "Branco Cristal", "#EDEFF2", "Picape", "1.6 MSI 116 cv", 2,
     "Picape compacta cabine dupla, versátil para trabalho e lazer.",
     ["Multimídia", "Capota marítima", "Sensor de estacionamento", "Rodas de liga leve"], 0),
]


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(SCHEMA)
        seeded = conn.execute("SELECT value FROM meta WHERE key = 'seeded'").fetchone()
        if not seeded:
            count = conn.execute("SELECT COUNT(*) AS total FROM vehicles").fetchone()["total"]
            if count == 0:
                conn.executemany(
                    """
                    INSERT INTO vehicles
                        (brand, model, version, year, price, km, fuel, transmission,
                         color, color_hex, category, engine, doors, description,
                         features, featured)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    [
                        (*row[:14], json.dumps(row[14], ensure_ascii=False), row[15])
                        for row in SEED_VEHICLES
                    ],
                )
            conn.execute("INSERT OR REPLACE INTO meta (key, value) VALUES ('seeded', '1')")


def vehicle_to_dict(row: sqlite3.Row) -> dict:
    data = dict(row)
    try:
        data["features"] = json.loads(data.get("features") or "[]")
    except json.JSONDecodeError:
        data["features"] = []
    data["featured"] = bool(data.get("featured"))
    return data


# --------------------------------------------------------------------------
# Modelos de entrada (validação)
# --------------------------------------------------------------------------
class VehicleIn(BaseModel):
    brand: str = Field(min_length=1, max_length=60)
    model: str = Field(min_length=1, max_length=60)
    version: str = Field(default="", max_length=80)
    year: int = Field(ge=1950, le=2100)
    price: float = Field(gt=0)
    km: int = Field(default=0, ge=0)
    fuel: str = Field(min_length=1, max_length=30)
    transmission: str = Field(min_length=1, max_length=40)
    color: str = Field(min_length=1, max_length=40)
    color_hex: str = Field(default="#3B4252", pattern=r"^#[0-9a-fA-F]{6}$")
    category: str = Field(min_length=1, max_length=30)
    engine: str = Field(default="", max_length=60)
    doors: int = Field(default=4, ge=2, le=6)
    description: str = Field(default="", max_length=600)
    features: list[str] = Field(default_factory=list)


class FinancingIn(BaseModel):
    price: float = Field(gt=0)
    down_payment: float = Field(ge=0)
    months: int = Field(ge=1, le=120)
    monthly_rate: float = Field(ge=0, le=10, description="Taxa mensal em % (ex.: 1.49)")


class TestDriveIn(BaseModel):
    vehicle_id: int
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=8, max_length=30)
    date: str = Field(min_length=10, max_length=10)
    time: str = Field(min_length=5, max_length=5)

    @field_validator("date")
    @classmethod
    def validate_date(cls, value: str) -> str:
        datetime.date.fromisoformat(value)
        return value

    @field_validator("time")
    @classmethod
    def validate_time(cls, value: str) -> str:
        if not re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", value):
            raise ValueError("Horário inválido; use o formato HH:MM")
        return value


class LeadIn(BaseModel):
    vehicle_id: Optional[int] = None
    name: str = Field(min_length=2, max_length=100)
    contact: str = Field(min_length=5, max_length=120)
    message: str = Field(default="", max_length=1000)


# --------------------------------------------------------------------------
# API
# --------------------------------------------------------------------------
@app.get("/api/health")
def health():
    with get_db() as conn:
        total = conn.execute("SELECT COUNT(*) AS total FROM vehicles").fetchone()["total"]
    return {"ok": True, "vehicles": total}


@app.get("/api/filters")
def filters():
    with get_db() as conn:
        brands = [r["brand"] for r in conn.execute(
            "SELECT DISTINCT brand FROM vehicles ORDER BY brand")]
        categories = [r["category"] for r in conn.execute(
            "SELECT DISTINCT category FROM vehicles ORDER BY category")]
        fuels = [r["fuel"] for r in conn.execute(
            "SELECT DISTINCT fuel FROM vehicles ORDER BY fuel")]
        agg = conn.execute(
            "SELECT MIN(price) AS min_price, MAX(price) AS max_price, "
            "MIN(year) AS min_year, MAX(year) AS max_year FROM vehicles"
        ).fetchone()
    return {
        "brands": brands,
        "categories": categories,
        "fuels": fuels,
        "min_price": agg["min_price"],
        "max_price": agg["max_price"],
        "min_year": agg["min_year"],
        "max_year": agg["max_year"],
    }


SORT_OPTIONS = {
    "featured": "featured DESC, price DESC",
    "price_asc": "price ASC",
    "price_desc": "price DESC",
    "year_desc": "year DESC, price ASC",
    "year_asc": "year ASC, price ASC",
    "km_asc": "km ASC",
}


@app.get("/api/vehicles")
def list_vehicles(
    search: str = "",
    brand: str = "",
    category: str = "",
    fuel: str = "",
    min_price: Optional[float] = Query(default=None, ge=0),
    max_price: Optional[float] = Query(default=None, ge=0),
    min_year: Optional[int] = None,
    max_year: Optional[int] = None,
    sort: str = "featured",
):
    clauses: list[str] = []
    params: list = []

    if search.strip():
        clauses.append("(brand LIKE ? OR model LIKE ? OR version LIKE ?)")
        term = f"%{search.strip()}%"
        params.extend([term, term, term])
    if brand:
        clauses.append("brand = ?")
        params.append(brand)
    if category:
        clauses.append("category = ?")
        params.append(category)
    if fuel:
        clauses.append("fuel = ?")
        params.append(fuel)
    if min_price is not None:
        clauses.append("price >= ?")
        params.append(min_price)
    if max_price is not None:
        clauses.append("price <= ?")
        params.append(max_price)
    if min_year is not None:
        clauses.append("year >= ?")
        params.append(min_year)
    if max_year is not None:
        clauses.append("year <= ?")
        params.append(max_year)

    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    order = SORT_OPTIONS.get(sort, SORT_OPTIONS["featured"])

    with get_db() as conn:
        rows = conn.execute(
            f"SELECT * FROM vehicles {where} ORDER BY {order}", params
        ).fetchall()
    return {"vehicles": [vehicle_to_dict(r) for r in rows], "total": len(rows)}


@app.get("/api/vehicles/{vehicle_id}")
def get_vehicle(vehicle_id: int):
    with get_db() as conn:
        row = conn.execute(
            "SELECT * FROM vehicles WHERE id = ?", (vehicle_id,)
        ).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Veículo não encontrado")
    return vehicle_to_dict(row)


@app.post("/api/vehicles", status_code=201, dependencies=[Depends(require_admin)])
def create_vehicle(payload: VehicleIn):
    with get_db() as conn:
        cursor = conn.execute(
            """
            INSERT INTO vehicles
                (brand, model, version, year, price, km, fuel, transmission,
                 color, color_hex, category, engine, doors, description, features)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                payload.brand, payload.model, payload.version, payload.year,
                payload.price, payload.km, payload.fuel, payload.transmission,
                payload.color, payload.color_hex, payload.category,
                payload.engine, payload.doors, payload.description,
                json.dumps(payload.features, ensure_ascii=False),
            ),
        )
        row = conn.execute(
            "SELECT * FROM vehicles WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()
    return vehicle_to_dict(row)


@app.delete("/api/vehicles/{vehicle_id}", dependencies=[Depends(require_admin)])
def delete_vehicle(vehicle_id: int):
    with get_db() as conn:
        cursor = conn.execute("DELETE FROM vehicles WHERE id = ?", (vehicle_id,))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Veículo não encontrado")
    return {"ok": True, "deleted": vehicle_id}


@app.post("/api/financing/simulate")
def simulate_financing(payload: FinancingIn):
    """Simulação Price (parcelas fixas), calculada no back-end Python."""
    financed = payload.price - payload.down_payment
    if financed <= 0:
        raise HTTPException(
            status_code=422,
            detail="A entrada precisa ser menor que o preço do veículo",
        )
    rate = payload.monthly_rate / 100.0
    if rate == 0:
        installment = financed / payload.months
    else:
        installment = financed * rate / (1 - math.pow(1 + rate, -payload.months))
    total_paid = payload.down_payment + installment * payload.months
    return {
        "price": round(payload.price, 2),
        "down_payment": round(payload.down_payment, 2),
        "financed": round(financed, 2),
        "months": payload.months,
        "monthly_rate": payload.monthly_rate,
        "installment": round(installment, 2),
        "total_paid": round(total_paid, 2),
        "total_interest": round(total_paid - payload.price, 2),
    }


@app.post("/api/test-drives", status_code=201)
def create_test_drive(payload: TestDriveIn):
    with get_db() as conn:
        vehicle = conn.execute(
            "SELECT id, brand, model FROM vehicles WHERE id = ?",
            (payload.vehicle_id,),
        ).fetchone()
        if vehicle is None:
            raise HTTPException(status_code=404, detail="Veículo não encontrado")
        cursor = conn.execute(
            """
            INSERT INTO test_drives (vehicle_id, name, phone, date, time)
            VALUES (?, ?, ?, ?, ?)
            """,
            (payload.vehicle_id, payload.name, payload.phone, payload.date, payload.time),
        )
    return {
        "ok": True,
        "id": cursor.lastrowid,
        "vehicle": f"{vehicle['brand']} {vehicle['model']}",
        "date": payload.date,
        "time": payload.time,
    }


@app.get("/api/test-drives", dependencies=[Depends(require_admin)])
def list_test_drives():
    with get_db() as conn:
        rows = conn.execute(
            """
            SELECT td.id, td.name, td.phone, td.date, td.time,
                   v.brand, v.model, v.version
            FROM test_drives td
            JOIN vehicles v ON v.id = td.vehicle_id
            ORDER BY td.date, td.time
            """
        ).fetchall()
    return {"test_drives": [dict(r) for r in rows]}


@app.post("/api/leads", status_code=201)
def create_lead(payload: LeadIn):
    with get_db() as conn:
        if payload.vehicle_id is not None:
            exists = conn.execute(
                "SELECT id FROM vehicles WHERE id = ?", (payload.vehicle_id,)
            ).fetchone()
            if exists is None:
                raise HTTPException(status_code=404, detail="Veículo não encontrado")
        cursor = conn.execute(
            """
            INSERT INTO leads (vehicle_id, name, contact, message)
            VALUES (?, ?, ?, ?)
            """,
            (payload.vehicle_id, payload.name, payload.contact, payload.message),
        )
    return {"ok": True, "id": cursor.lastrowid}


@app.get("/api/leads", dependencies=[Depends(require_admin)])
def list_leads():
    with get_db() as conn:
        rows = conn.execute(
            """
            SELECT l.id, l.name, l.contact, l.message, l.created_at,
                   v.brand, v.model
            FROM leads l
            LEFT JOIN vehicles v ON v.id = l.vehicle_id
            ORDER BY l.id DESC
            """
        ).fetchall()
    return {"leads": [dict(r) for r in rows]}


# --------------------------------------------------------------------------
# Front-end (build do React servido pelo FastAPI)
# --------------------------------------------------------------------------
if FRONTEND_DIST.exists():
    assets_dir = FRONTEND_DIST / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    def serve_frontend(full_path: str):
        if full_path.startswith("api/"):
            return JSONResponse(status_code=404, content={"detail": "Rota não encontrada"})
        dist_root = FRONTEND_DIST.resolve()
        candidate = (dist_root / full_path).resolve()
        if full_path and candidate.is_relative_to(dist_root) and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(dist_root / "index.html")
else:

    @app.get("/")
    def root():
        return {
            "ok": True,
            "message": "API no ar. Gere o build do front: cd frontend && npm install && npm run build",
        }
