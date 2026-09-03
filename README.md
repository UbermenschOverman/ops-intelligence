# Ops Intelligence

Operational intelligence dashboard for retail/F&B chains.

## 3 Cách chạy

### 🎯 Mode 1 — DEMO (synthetic data, pitching)
1 terminal duy nhất:
```
.\run.ps1 -Mode demo
```
Mở http://localhost:8000 — FE được serve thẳng từ BE (FastAPI static files).

Hoặc nếu chưa có build FE:
```
.\run.ps1 -Mode dev
```
Mở http://localhost:5173 cho FE, http://localhost:8000/api/v1 cho BE.

### 🧪 Mode 2 — DEV (code + hot-reload)
2 terminal hoặc 1 lệnh:
```
.\run.ps1 -Mode dev
```
- BE hot-reload ở localhost:8000
- FE (Vite) hot-reload ở localhost:5173
- CORS tự động cho phép cross-origin.

### 🐳 Mode 3 — DOCKER (production-like)
```
.\run.ps1 -Mode docker
```
Hoặc:
```
docker compose up --build
```
Chạy backend + serve FE static. Dùng cho deploy thử nghiệm.

---

## Cấu trúc project

```
ops-intelligence/
├── backend/
│   ├── api/              # FastAPI routers
│   ├── models/           # Pydantic schemas + SQLAlchemy ORM
│   ├── services/         # Business logic (DB-backed)
│   ├── utils/            # Error handlers
│   ├── alembic/          # DB migrations
│   ├── main.py           # App entry
│   └── seed.py           # Seed synthetic data
├── frontend/             # React + Vite + TailwindCSS
├── datasets/mock/        # CSV mẫu (sẵn sàng import)
├── Dockerfile
├── docker-compose.yml
└── run.ps1               # 1-click runner
```

## API endpoints

| Method | Path | Mô tả |
|--------|------|-------|
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/stores` | Danh sách stores |
| GET | `/api/v1/stores/{id}` | Chi tiết store |
| GET | `/api/v1/insights/anomalies` | Bất thường |
| GET | `/api/v1/insights/recommendations` | Đề xuất |
| GET | `/api/v1/reports/weekly` | Báo cáo tuần |
| GET | `/docs` | Swagger UI |

## Real-world integration

Khi có data thật:
1. Tạo database thật (PostgreSQL/MySQL) — sửa `DATABASE_URL` trong `.env`
2. Viết ETL pipeline import từ API/CSV vào DB
3. Các service sẽ tự động query từ DB thay vì synthetic data
4. Bỏ `seed.py` khỏi startup
