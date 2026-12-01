# PamaPlay — Web App Tư Duy Logic Bố Mẹ & Con Cùng Chơi

Biến 15 phút dùng màn hình mỗi tối thành thời gian gắn kết chất lượng giữa bố mẹ và con (5–7 tuổi) qua các trò chơi tư duy logic tương tác (Co-play).

## Cấu trúc Monorepo

```text
Pamaplay/
├── frontend/               # Angular (Standalone, Signals, Tailwind CSS)
├── backend/                # ASP.NET Core (.NET 10) + EF Core + SignalR (Clean-Lite)
├── deploy/                 # Docker Compose & hướng dẫn deploy 1 bước
├── docs/                   # Tài liệu hợp đồng API & DTO chung FE <-> BE
├── .github/workflows/      # CI tự động build & test cho FE và BE
└── PRD.md                  # Tài liệu yêu cầu sản phẩm
```

## Chạy nhanh trên máy (Development)

### 1. FrontEnd (Angular)
```powershell
cd frontend
npm install
npm start
# Mở http://localhost:4200
```

### 2. BackEnd (.NET 10)
```powershell
cd backend
dotnet run --project src/Pamaplay.Api
# Kiểm tra Health Check: http://localhost:5050/api/v1/health
```

### 3. Chạy test
```powershell
# FrontEnd
cd frontend && npm test

# BackEnd
cd backend && dotnet test
```

## Deploy nhanh mỗi tối
Xem hướng dẫn chi tiết tại [deploy/README-DEPLOY.md](./deploy/README-DEPLOY.md):
- **Giai đoạn MVP (chỉ FE):** Kết nối GitHub với **Cloudflare Pages** hoặc **Vercel** (Root Directory = `frontend`) — mỗi lần `git push origin main` tự động live HTTPS sau ~45 giây.
- **Giai đoạn Full-Stack (FE + BE + DB):** Deploy `backend/Dockerfile` lên Railway / Render / Fly.io (hoặc chạy `docker compose -f deploy/docker-compose.yml up -d --build` trên VPS).
