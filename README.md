# AutoPrime Veículos — Concessionária

> **No ar, testável agora (GitHub Pages):** https://morgadoxss.github.io/concessionaria/ · **Portfólio:** https://morgadoxss.github.io/portfolio/ · **Autor:** Guilherme Broggio Sousa ([@Morgadoxss](https://github.com/Morgadoxss))

![Tela real do AutoPrime Veículos](docs/preview.jpg)

Site de concessionária de veículos seminovos que refiz a partir de um projeto
meu de faculdade, com visual profissional e arquitetura multi-linguagem,
usando as tecnologias que estudo e coloco no meu currículo: React e
TypeScript no front-end, Python no back-end e SQL no banco de dados.

**Demonstração:** catálogo com busca e filtros, detalhe do veículo, simulador de
financiamento, agendamento de test drive, formulário de interesse e área de
estoque com cadastro e remoção de veículos.

## Estudo de caso

- **Problema:** um projeto de concessionária da faculdade (ADS/UMC) era apenas um conjunto de telas estáticas, sem filtragem combinável, simulação de financiamento, persistência SQL ou gestão de estoque.
- **O que eu fiz:** refiz o sistema de forma full-stack: front-end em React + TypeScript (catálogo, filtros, simulador de financiamento e agendamento de test drive) integrado a back-end em Python/FastAPI e banco SQL (SQLite).
- **Resultado:** concessionária interativa no ar no GitHub Pages, testável agora no catálogo, simulador e estoque — comprovando integração full-stack entre React/TypeScript, Python e SQL.

## Arquitetura

| Camada | Tecnologia | Onde fica |
| --- | --- | --- |
| Front-end | **React + TypeScript** (Vite + Tailwind CSS) | `frontend/` |
| API | **Python + FastAPI** | `app.py` |
| Banco de dados | **SQL** — SQLite com consultas SQL reais | `concessionaria.db` (gerado na primeira execução) |

O FastAPI serve a API em `/api/*` e também o build do front-end
(`frontend/dist`), então o site inteiro roda num único serviço.

```
Navegador ── React/TypeScript ──► /api/* ── FastAPI (Python) ──► SQLite (SQL)
```

## Funcionalidades

- **Catálogo** com 27 veículos de demonstração (seed fictício), busca por texto e
  filtros combináveis de marca, categoria, combustível, faixa de preço e ano,
  com ordenação por preço, ano e quilometragem — tudo filtrado no SQL.
- **Detalhe do veículo** com especificações completas e equipamentos.
- **Simulador de financiamento** pela tabela Price, calculado no back-end Python
  (entrada, parcelas e taxa mensal → valor da parcela, juros e total).
- **Agendamento de test drive** salvo no banco, com confirmação na tela.
- **Formulário de interesse/contato** salvo no banco.
- **Área de estoque**: adicionar e remover veículos (CRUD via API), listar test
  drives agendados e interesses recebidos.

## Como rodar

Pré-requisitos: Python 3.10+ e Node.js 18+.

```bash
# 1. Dependências do back-end
pip install -r requirements.txt

# 2. Build do front-end
cd frontend && npm install && npm run build && cd ..

# 3. Servidor (API + site)
uvicorn app:app --reload
# http://localhost:8000
```

Para desenvolver o front com hot reload, rode o Vite em outro terminal
(`cd frontend && npm run dev`); ele faz proxy de `/api` para a porta 8000.

## API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/health` | Saúde do serviço e total de veículos |
| GET | `/api/vehicles` | Lista com busca, filtros e ordenação |
| GET | `/api/vehicles/{id}` | Detalhe de um veículo |
| POST | `/api/vehicles` | Cadastra veículo no estoque |
| DELETE | `/api/vehicles/{id}` | Remove veículo do estoque |
| GET | `/api/filters` | Marcas, categorias, combustíveis e faixas |
| POST | `/api/financing/simulate` | Simulação de financiamento (Price) |
| POST | `/api/test-drives` | Agenda um test drive |
| GET | `/api/test-drives` | Lista os agendamentos |
| POST | `/api/leads` | Registra interesse/contato |
| GET | `/api/leads` | Lista os interesses recebidos |

## Deploy

O site ativo está publicado no **GitHub Pages** em https://morgadoxss.github.io/concessionaria/.

Para rodar a API Python/FastAPI com servidor próprio, o repositório mantém `render.yaml` opcional (plano free): o build instala as dependências Python, compila o front-end e sobe o `uvicorn` na porta `$PORT`, com health check em `/api/health`.

> Observação: no plano free do Render o disco é efêmero, então o SQLite volta
> ao estoque de demonstração a cada restart do serviço.

## Autor

Desenvolvido por **Guilherme Broggio Sousa** ([@Morgadoxss](https://github.com/Morgadoxss)),
estudante de Análise e Desenvolvimento de Sistemas (ADS) na UMC.

**Site (GitHub Pages):** https://morgadoxss.github.io/concessionaria/
