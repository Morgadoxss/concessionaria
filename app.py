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

import json
import math
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get("DATABASE_PATH", BASE_DIR / "concessionaria.db"))
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"

app = FastAPI(title="Concessionária API", version="1.0.0")


# --------------------------------------------------------------------------
# Banco de dados (SQL / SQLite)
# --------------------------------------------------------------------------
@contextmanager
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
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
]


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(SCHEMA)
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
    color_hex: str = Field(default="#3B4252", max_length=9)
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
    date: str = Field(min_length=8, max_length=10)
    time: str = Field(min_length=4, max_length=5)


class LeadIn(BaseModel):
    vehicle_id: Optional[int] = None
    name: str = Field(min_length=2, max_length=100)
    contact: str = Field(min_length=5, max_length=120)
    message: str = Field(default="", max_length=1000)


# --------------------------------------------------------------------------
# API
# --------------------------------------------------------------------------
@app.on_event("startup")
def on_startup() -> None:
    init_db()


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


@app.post("/api/vehicles", status_code=201)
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


@app.delete("/api/vehicles/{vehicle_id}")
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


@app.get("/api/test-drives")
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


@app.get("/api/leads")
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
        candidate = FRONTEND_DIST / full_path
        if full_path and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(FRONTEND_DIST / "index.html")
else:

    @app.get("/")
    def root():
        return {
            "ok": True,
            "message": "API no ar. Gere o build do front: cd frontend && npm install && npm run build",
        }
