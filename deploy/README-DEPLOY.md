# Sổ Tay Deploy Nhanh — PamaPlay (Solo Dev Mỗi Tối)

## 1. Giai đoạn MVP (Chỉ deploy FrontEnd — Miễn phí 100%)

Mục tiêu: **Chỉ cần `git push origin main` là tự động live HTTPS trong ~45 giây để mở iPad chơi cùng con.**

### Cách A: Cloudflare Pages (Khuyên dùng)
1. Đẩy code lên GitHub (`git push -u origin main`).
2. Vào [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Chọn repository `Pamaplay` và điền thông số:
   - **Production branch:** `main`
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist/pamaplay/browser`
4. Bấm **Save and Deploy**. File `frontend/public/_redirects` đã được cấu hình sẵn cho Angular SPA routing.

### Cách B: Vercel
1. Vào [Vercel](https://vercel.com/new) → Import GitHub repo `Pamaplay`.
2. Đặt **Root Directory:** `frontend` (file `frontend/vercel.json` đã cấu hình sẵn SPA rewrite).
3. Bấm **Deploy**.

---

## 2. Giai đoạn Mở Rộng (Bật Backend .NET 10 + SignalR)

### Cách A: Cloud PaaS (Railway / Render / Fly.io — Không cần quản trị server)
1. Kết nối cùng GitHub repo `Pamaplay`, đặt **Root Directory = `backend`** (hệ thống tự nhận `backend/Dockerfile`).
2. Cấu hình biến môi trường:
   - `ASPNETCORE_URLS=http://+:8080`
   - `Cors__AllowedOrigins__0=https://<domain-frontend-cua-ban>`
3. Ở FrontEnd (`frontend/src/environments/environment.ts`), đổi `dataMode: 'api'` và trỏ `apiBaseUrl` sang domain Backend rồi `git push`.

### Cách B: Chạy trọn gói trên VPS cá nhân bằng Docker Compose
```bash
git pull origin main
docker compose -f deploy/docker-compose.yml up -d --build
```
- FrontEnd chạy tại cổng `8081`
- BackEnd chạy tại cổng `5050` (`GET /api/v1/health`)
