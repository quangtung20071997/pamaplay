# PamaPlay — Hợp đồng API & DTO Chung (FE ↔ BE)

Tài liệu này khóa chuẩn hóa dữ liệu giữa **FrontEnd (Angular/TypeScript)** và **BackEnd (ASP.NET Core .NET 10)** để khi chuyển từ `dataMode: 'local'` (MVP) sang `dataMode: 'api'` không cần sửa bất kỳ Component UI nào.

## 1. Quy ước chung
- **Khóa chính (`id`):** UUID v4 / GUID dạng chuỗi (`string` trong TS ↔ `Guid` trong C#).
- **Thời gian:** Chuẩn **ISO-8601 UTC** (`string` trong TS ↔ `DateTimeOffset` trong C#).
- **Định dạng JSON:** `camelCase` cho toàn bộ property; enum serialize dạng chuỗi (`JsonStringEnumConverter`).
- **Prefix API:** `/api/v1`
- **SignalR Hub (Giai đoạn 2):** `/hubs/race`

## 2. Danh sách DTOs chuẩn hóa

### `PlayerProfileDto`
| Field | TypeScript | C# (.NET 10) | Mô tả |
|---|---|---|---|
| `id` | `string` | `Guid` | Mã hồ sơ gia đình |
| `childName` | `string` | `string` | Tên hiển thị của Con |
| `parentName` | `string` | `string` | Tên hiển thị của Bố/Mẹ |
| `childAvatar` | `string` | `string` | Biểu tượng nhân vật của Con |
| `parentAvatar` | `string` | `string` | Biểu tượng nhân vật của Bố/Mẹ |
| `totalStars` | `number` | `int` | Tổng số Sao tích lũy hiện tại |
| `createdAt` | `string` | `DateTimeOffset` | Thời điểm tạo (ISO-8601 UTC) |
| `updatedAt` | `string` | `DateTimeOffset` | Thời điểm cập nhật (ISO-8601 UTC) |

### `MatchResultDto`
| Field | TypeScript | C# (.NET 10) | Mô tả |
|---|---|---|---|
| `id` | `string` | `Guid` | Mã ván đấu |
| `mode` | `'split_screen_race' \| 'cooperative'` | `GameMode` | Chế độ chơi |
| `gameId` | `'tidy' \| 'pairs'` | `FamilyGameId?` | Chỉ ván hợp tác. Bản ghi đua cũ dùng mode để nhận diện trò đua. |
| `outcome` | `'completed'` | `FamilyOutcome?` | Cả nhà đã hoàn thành ván hợp tác |
| `completedTasks` | `number` | `int?` | Số món đã cất hoặc số đôi đã ghép trong ván hợp tác |
| `winner` | `'child' \| 'parent' \| 'draw'` | `MatchWinner` | Kết quả ván đấu |
| `childScore` | `number` | `int` | Điểm của Con |
| `parentScore` | `number` | `int` | Điểm của Bố/Mẹ |
| `childCorrectCount` | `number` | `int` | Số câu Con trả lời đúng |
| `childWrongCount` | `number` | `int` | Số câu Con trả lời sai |
| `parentCorrectCount` | `number` | `int` | Số câu Bố/Mẹ trả lời đúng |
| `parentWrongCount` | `number` | `int` | Số câu Bố/Mẹ trả lời sai |
| `hintsUsed` | `number` | `int` | Số lần mở Gợi ý sư phạm |
| `starsEarned` | `number` | `int` | Số Sao thưởng sau ván |
| `durationSeconds` | `number` | `int` | Thời lượng ván đấu (giây) |
| `playedAt` | `string` | `DateTimeOffset` | Thời điểm hoàn thành (ISO-8601 UTC) |

Ván đua dùng `winner`, điểm và bộ đếm đúng/sai theo vai. Ván hợp tác bỏ các trường này. Cả hai lưu chung mã ván, thời gian, Sao và số lượt dùng gợi ý.

### `FamilyRewardDto`
| Field | TypeScript | C# (.NET 10) | Mô tả |
|---|---|---|---|
| `id` | `string` | `Guid` | Mã phần thưởng |
| `title` | `string` | `string` | Tên phần thưởng (VD: Đi ăn kem cuối tuần) |
| `description` | `string \| null` | `string?` | Mô tả thêm |
| `icon` | `string` | `string` | Biểu tượng phần thưởng |
| `starCost` | `number` | `int` | Mốc Sao cần đổi |
| `isRedeemed` | `boolean` | `bool` | Đã đổi thưởng hay chưa |
| `redeemedAt` | `string \| null` | `DateTimeOffset?` | Thời điểm đổi thưởng |
| `createdAt` | `string` | `DateTimeOffset` | Thời điểm tạo |
| `updatedAt` | `string` | `DateTimeOffset` | Thời điểm cập nhật |

## 3. Lộ trình Endpoints (Phase 2+)
- `GET /api/v1/health` — Kiểm tra trạng thái sống của Backend *(đã bật sẵn ở Phase 1)*
- `GET /api/v1/profile` & `PUT /api/v1/profile` — Lấy / cập nhật hồ sơ gia đình
- `GET /api/v1/matches` & `POST /api/v1/matches` — Lịch sử ván đấu & ghi nhận kết quả mới
- `GET /api/v1/rewards`, `POST /api/v1/rewards`, `PUT /api/v1/rewards/{id}`, `DELETE /api/v1/rewards/{id}`, `POST /api/v1/rewards/{id}/redeem` — Quản lý phần thưởng gia đình
