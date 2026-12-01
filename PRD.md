# PROJECT CONTEXT: PamaPlay (Web App Tư Duy Logic Bố Mẹ & Con Cùng Chơi)

## 1. Tổng quan sản phẩm (Product Overview)
* **Tên dự án (tạm tính):** PamaPlay (có thể đổi sang Đồng Đội Nhí).
* **Sứ mệnh:** Biến 15 phút dùng màn hình mỗi tối thành thời gian gắn kết chất lượng giữa bố mẹ và con thông qua các trò chơi tư duy logic tương tác (Co-play).
* **Điểm khác biệt cốt lõi (USP):** Không để trẻ tự bấm một mình. Mọi trò chơi đều thiết kế vai trò tương tác bắt buộc giữa 2 người (thi đấu cân bằng độ khó hoặc phối hợp giải đố).
* **Đối tượng mục tiêu:** Trẻ em 5–7 tuổi (chuẩn bị vào lớp 1 / đầu tiểu học) và phụ huynh tại Việt Nam.
* **Ngôn ngữ hiển thị:** 100% Tiếng Việt tự nhiên, thân thiện với trẻ nhỏ.

---

## 2. Phạm vi phiên bản MVP (Giai đoạn 1)
Chỉ tập trung làm thật mượt 3 tính năng cốt lõi sau:

### Tính năng 1: Đua giải đố chia đôi màn hình (Split-screen Logic Race)
* Màn hình chia 2 nửa (Trái cho Con – Phải cho Bố/Mẹ) tối ưu cho iPad/điện thoại xoay ngang và máy tính.
* Hai người cùng trả lời câu hỏi để đẩy nhân vật của mình về đích.
* **Cân bằng độ khó (Asymmetric Difficulty):**
  * **Bên của Con:** Tìm quy luật hình khối/màu sắc, đếm nhanh, ghép cặp, phân loại đơn giản.
  * **Bên của Bố/Mẹ:** Quy luật logic phức tạp hơn, tính nhẩm nhanh, tìm hình khác biệt cấp độ cao (đảm bảo bố mẹ phải tập trung thật sự, không thắng áp đảo và không cần giả vờ thua).
* **Thuật toán tự sinh đề (Procedural Generation):** Toàn bộ câu hỏi được sinh tự động bằng code để không bị lặp lại và không tốn công nhập liệu thủ công.

### Tính năng 2: Nút Cứu Trợ Sư Phạm (Pedagogical Hint)
* Khi con chọn sai 2 lần liên tiếp, hiện nút **"Gợi ý cho Bố/Mẹ"**.
* Khi bấm vào, hệ thống hiển thị một **câu hỏi gợi mở** để bố mẹ đọc và dẫn dắt con tự suy luận (ví dụ: *"Bố/mẹ hãy hỏi con: Hình tròn và hình vuông đang đứng xen kẽ nhau như thế nào?"*).
* **Tuyệt đối không hiển thị thẳng đáp án.**

### Tính năng 3: Phần thưởng gia đình (Family Rewards)
* Mỗi ván thắng/hoàn thành sẽ tích lũy **Sao**.
* Bố mẹ có thể tự nhập danh sách phần thưởng ngoài đời thực gắn với mốc Sao (ví dụ: *50 sao = Đi ăn kem cuối tuần*).

### Ngoài phạm vi MVP (KHÔNG làm ở giai đoạn này)
* Không làm đăng nhập, đăng ký, phân quyền.
* Không làm Backend, Database, thanh toán.
* Không làm kết nối 2 máy qua mã QR / WebSocket (để sang Giai đoạn 2).

---

## 3. Tech Stack & Quy tắc viết code (Coding Standards)
* **Frontend:** Angular (phiên bản mới nhất), TypeScript (strict mode), Tailwind CSS.
* **Quy tắc Angular bắt buộc:**
  * Dùng **Standalone Components** (KHÔNG dùng `NgModule`).
  * Dùng cú pháp Control Flow mới (`@if`, `@for`, `@switch` thay cho `*ngIf`, `*ngFor`).
  * Dùng **Angular Signals** cho quản lý trạng thái UI (local state) và **RxJS (`Observable`)** cho lớp dữ liệu (Data Services).
* **Hiệu ứng & Âm thanh:** Dùng CSS Animations / Tailwind hoặc thư viện nhẹ (Lottie / Canvas Confetti) cho hiệu ứng chúc mừng. Có âm thanh phản hồi nhẹ nhàng khi bấm đúng/sai (có nút tắt tiếng).

---

## 4. Kiến trúc sẵn sàng mở rộng sang Backend C# (Future-Proof Architecture)
Dự án chạy thuần client-side ở MVP nhưng bắt buộc thiết kế sẵn để sau này cắm **ASP.NET Core Web API + Entity Framework Core + SignalR** mà không phải đập đi xây lại:

1. **Tách biệt hoàn toàn Logic sinh đề khỏi UI:**
   * Đặt toàn bộ thuật toán sinh câu đố trong thư mục `src/app/core/engines/` dưới dạng các pure TypeScript functions/classes.
   * Mỗi dạng game phải tuân theo một interface chung (`IPuzzleGenerator`) để dễ dàng thêm game mới sau này.
   * Mọi đề sinh ra bắt buộc có 1 đáp án đúng duy nhất và kèm sẵn chuỗi `pedagogicalHint` (câu gợi ý cho bố mẹ).
2. **Repository / Service Pattern cho dữ liệu:**
   * KHÔNG gọi trực tiếp `localStorage` trong Component.
   * Mọi thao tác đọc/ghi (tiến độ sao, lịch sử ván chơi, danh sách phần thưởng) phải đi qua Service (ví dụ: `ProgressService`, `RewardService`) và trả về `Observable<T>`.
   * Giai đoạn MVP: Service đọc/ghi vào `localStorage` và trả về `of(data)`. Sau này chỉ cần thay ruột Service bằng `HttpClient` gọi API C#.
3. **Chuẩn hóa DTO:**
   * Tất cả các model dữ liệu (`MatchResultDto`, `FamilyRewardDto`, `PlayerProfileDto`) phải dùng `id: string` (định dạng UUID/GUID) và timestamp chuẩn ISO-8601 để khớp 100% với Database của C#.

---

## 5. Nguyên tắc UI/UX
* **Touch-first:** Nút bấm to, khoảng cách giữa các đáp án rộng rãi để trẻ 5–7 tuổi bấm không bị nhầm trên màn hình cảm ứng.
* **Màu sắc:** Tươi sáng, độ tương phản tốt, không gây rối mắt. Phân biệt rõ màu nền của khu vực Con và khu vực Bố/Mẹ.
* **Không cần đọc nhiều chữ ở phía Con:** Ưu tiên biểu tượng (SVG/Emoji/Icon trực quan) cho các câu đố của trẻ.

---

## 6. Lộ trình triển khai (Implementation Phases)
* **Phase 1:** Khởi tạo dự án Angular + Tailwind CSS, cấu trúc thư mục (`core/engines`, `core/services`, `core/models`, `features/race-game`, `features/rewards`), dựng layout chia đôi màn hình chuẩn responsive.
* **Phase 2:** Xây dựng bộ sinh đề (`LogicRaceEngine`) cho cả 2 độ khó (Con & Bố/Mẹ) kèm Unit Test đảm bảo không sinh đề lỗi hoặc trùng đáp án.
* **Phase 3:** Hoàn thiện luồng chơi game (đếm ngược, thanh tiến trình đua, hiệu ứng đúng/sai, nút Gợi ý sư phạm, màn hình tổng kết).
* **Phase 4:** Hoàn thiện màn hình Cài đặt phần thưởng gia đình & lưu trữ qua `localStorage` (bọc trong `Observable`).

---

## 7. Quy tắc làm việc dành cho AI Agent
* **Plan-first:** Trước khi viết code cho mỗi Phase hoặc tính năng lớn, luôn trình bày kế hoạch (file cần tạo/sửa, cấu trúc interface) để người dùng duyệt trước.
* **Ngắn gọn, đi thẳng vào code:** Không viết lại toàn bộ file nếu chỉ sửa một đoạn nhỏ; tuân thủ chặt chẽ cấu trúc thư mục và quy tắc Angular mới nhất ở mục 3.
* **Chủ động kiểm tra edge-case:** Đảm bảo thuật toán sinh đề không bao giờ tạo ra vòng lặp vô hạn hoặc 2 đáp án giống hệt nhau.