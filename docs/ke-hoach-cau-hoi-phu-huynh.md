# PamaPlay — Thiết kế lại câu hỏi cho bố mẹ

Ngày 03/12/2026 · Bản thử dành cho gia đình sau Phase 1.

**Trạng thái triển khai.** Làn bố mẹ đã có bốn dạng câu, ba mức riêng và nút đổi câu sau hai lần sai. Build production và 32 bài test đã đạt, gồm 12.000 lượt sinh đề phụ huynh. Đã kiểm tra vào chơi, đổi câu, điểm hai làn, thống kê, đề nghị đổi mức và chơi lại trên Chrome ở kích thước điện thoại ngang và tablet. Bộ sinh và cách phối câu nằm trong [bộ đề phụ huynh](../frontend/src/app/core/engines/parent-questions.ts).

**Khi thử với gia đình**, mở “Lượt chơi của bố mẹ” tại màn tổng kết trước khi chơi lại để ghi số liệu theo từng dạng câu. Số liệu chi tiết của ván nằm trong bộ nhớ. Hiện chưa có kết quả quan sát nhóm 3 phụ huynh và đợt so sánh 8–12 gia đình ở mục 6.

## 1. Vấn đề phụ huynh gặp trong ván đầu

Ở phiên bản đối chứng `f6da565`, bố mẹ luôn bắt đầu bằng dãy số theo quy tắc “nhân rồi cộng”. Bốn số được cho sẵn, người chơi phải tìm cả hệ số nhân lẫn số cộng rồi tính số thứ năm. Ván sau và câu tiếp theo vẫn gọi cùng bộ sinh ở mức mặc định. Hạ tham số xuống mức 1 chỉ cố định hệ số nhân là 2, vẫn còn bước suy ra số cộng.

Đếm hết 8 số mở đầu × 2 hệ số nhân × 5 số cộng cho **80 tổ hợp**. Đáp án nhỏ nhất là 31, lớn nhất là 848. Có **65/80 tổ hợp** cho đáp án ba chữ số. Ví dụ, với dãy `8, 29, 92, 281, ?`, người chơi phải nhận ra quy luật “nhân 3 rồi cộng 5” và phân biệt 848 với các lựa chọn 843, 849, 851. Đây là đặc điểm của kho câu sinh được. Dữ liệu hành vi hiện có là phản hồi chơi thử của chủ dự án. Tỷ lệ phụ huynh gặp khó cần đo qua thử nghiệm.

**Quyết định đề xuất.** Mở ván bằng một nhiệm vụ nhìn là hiểu, tiếp đến một quy luật một bước. Dùng bốn họ câu để phụ huynh giỏi quan sát hoặc giỏi tính nhẩm đều có cơ hội góp điểm. Một phụ huynh nhìn sang giúp con vài giây phải đọc lại được đề và tiếp tục ngay. Giữ bốn nút đáp án, luật tiến một bước, đích 10 bước, đồng hồ 3 phút và Sao như ván hiện tại để so trực tiếp tác động của phần nội dung.

## 2. Những cơ chế đáng học từ sản phẩm đang có

| Sản phẩm đối chiếu | Cơ chế nhà phát hành mô tả | Quyết định thiết kế cho PamaPlay |
| --- | --- | --- |
| **Big Brain Academy: Brain vs. Brain** | Trong Party, mỗi người tự chọn mức phù hợp. Nhóm phát triển lấy chính ví dụ bố mẹ và con chơi cùng nhau, đồng thời ghi nhận mọi người có thế mạnh khác nhau theo dạng bài. [Phỏng vấn nhóm Nintendo](https://www.nintendo.com/en-ca/whatsnew/ask-the-developer-vol-3-big-brain-academy-brain-vs-brain-part-3/) | Cho bố mẹ chọn riêng mức ở khu vực “Sẵn sàng”. Khi đổi tuổi bé, bộ đề bên bố mẹ vẫn theo lựa chọn của người lớn. |
| **Hit the Button** | Topmarks chia thao tác tính nhẩm thành nhóm dễ hiểu như bù số, gấp đôi và chia đôi. Có ván ngắn tính giờ và cách luyện tập theo nhịp riêng. Đây là sản phẩm cho trẻ, dùng ở đây để tham khảo cấu trúc câu. [Mô tả ứng dụng của Topmarks](https://www.topmarks.co.uk/apps/hit-the-button) | Thử một phép tính quen thuộc trong ngữ cảnh ngắn. Ví dụ “Đã có 14 nghìn, thêm mấy nghìn thì đủ 20?”. Cho xem một ví dụ trước khi bấm sẵn sàng. |
| **Chalkboard Challenge** | Lumosity cho người chơi so sánh giá trị hai biểu thức và chạm phía lớn hơn, có lựa chọn bằng nhau. [Hướng dẫn chơi của Lumosity](https://help.lumosity.com/hc/en-us/articles/12899111061143-Chalkboard-Challenge) | Mượn thao tác so sánh. Ở làn bốn nút hiện có, hỏi “Giá trị nào lớn nhất?” và sinh một cực đại duy nhất. Độ khó tăng bằng cách thay một số bằng một phép tính ngắn. |
| **Dobble** | Hai thẻ có đúng một biểu tượng chung. Người chơi nhìn hai thẻ để tìm hình trùng. Đây là tham chiếu từ trò thẻ gia đình cho phần quan sát. [Luật chơi của Asmodee](https://www.asmodee.co.uk/blogs/news/how-to-play-dobble) | Dùng hai nhóm hình học nhỏ do PamaPlay tự sinh. Bố mẹ chỉ cần nhìn, so và chạm. Hình luôn còn trên màn hình khi bố mẹ quay lại sau gợi ý của con. |

Các nguồn mô tả luật chơi. Dải số, thứ tự ra câu, ngưỡng thời gian và tiêu chí chơi thử dưới đây là giả thuyết thiết kế dành riêng cho PamaPlay.

## 3. Ma trận nội dung

**Lần đầu chọn sẵn “Thư thả”.** Đặt lựa chọn mức ngay dưới nút sẵn sàng của bố mẹ, kèm một câu minh họa đổi theo mức. Đổi lời giới thiệu ở trang chủ và phòng chờ thành “Bé tìm hình, bố mẹ thử tài quan sát và tính nhẩm”. Mức khó chỉ điều khiển nội dung bên bố mẹ.

| Họ câu | Thư thả · mặc định | Vừa sức · tự chọn | Thử thách · tự chọn |
| --- | --- | --- | --- |
| **A. Tìm hình chung** | Hai nhóm 2 hình. Bốn nút là bốn hình khác nhau. | Một nhóm 2, một nhóm 3. Đổi thứ tự hình. | Hai nhóm 3 hình. Đổi vị trí của hình chung trong từng nhóm. Vẫn thấy đầy đủ hai nhóm cùng lúc. |
| **B. Tìm số tiếp theo** | Bốn số, một bước cộng đều 1, 2 hoặc 5, toàn dãy trong 0–20. Lời dẫn “Đếm tiếp”. | Một bước cộng hoặc trừ đều 2, 3 hoặc 5, toàn dãy trong 0–50. | Luân phiên hai bước cộng nhỏ, hiện ít nhất hai chu kỳ đầy đủ trước ô khuyết. Toàn dãy trong 0–100. |
| **C. Tính nhẩm đời thường** | Một phép cộng, trừ hoặc bù đủ 10 hay 20. Ngữ cảnh có thể là quả, ghế hoặc tiền với cùng một đơn vị. | Một phép cộng hoặc trừ trong 50, có thể qua chục. Tối đa một câu tiếng Việt ngắn. | Tối đa hai phép tính trong 100. Tối đa một lần qua chục nếu phối hợp hai phép. |
| **D. So sánh giá trị** | Chọn số lớn nhất trong bốn số 0–20. | Một lựa chọn là phép cộng hoặc trừ, ba lựa chọn là số, giá trị trong 0–50. | Tối đa hai lựa chọn có phép tính, các giá trị trong 0–100. Mỗi lựa chọn chỉ cần một phép tính. |

**Quy tắc biên tập.** Mỗi đề nói rõ hành động cần làm. Với tiền, dùng “nghìn” xuyên suốt và ghi cùng đơn vị ở đáp án. Với hình, dùng hình dạng phân biệt được khi bỏ màu. Với hai thuộc tính khó như nhiều hình hơn và thêm điều kiện, mỗi lần chỉ tăng một thuộc tính. Quy tắc nhân rồi cộng của bản cũ tạm rút khỏi cả ba mức của đợt thử đầu. Sau thử nghiệm mới cân nhắc bổ sung một loại câu nâng cao riêng.

### 12 câu mẫu có thể đưa thẳng ra chơi thử

Các ví dụ do PamaPlay tự soạn. Bốn lựa chọn dưới đây là thứ tự minh họa. Trò chơi sẽ xáo vị trí. Dấu gạch chéo giữa hai nhóm hình thể hiện ranh giới hai thẻ.

| Mức • dạng | Câu trên màn hình | Bốn lựa chọn | Đáp án và cách suy luận |
| --- | --- | --- | --- |
| Thư thả • A | Hình nào có ở cả hai nhóm? `● ▲ / ■ ●` | ▲ · ■ · ● · ★ | **●** xuất hiện ở cả hai nhóm. |
| Thư thả • B | Đếm tiếp từ dãy `4, 6, 8, 10, ?` | 11 · 14 · 13 · 12 | **12**, mỗi lượt thêm 2. |
| Thư thả • C | Đã có 14 nghìn, thêm mấy nghìn thì đủ 20 nghìn? | 8 nghìn · 6 nghìn · 4 nghìn · 5 nghìn | **6 nghìn**, vì 14 + 6 = 20. |
| Thư thả • D | Số nào lớn nhất? | 14 · 8 · 17 · 12 | **17**. |
| Vừa sức • A | Hình nào có ở cả hai nhóm? `◆ ★ / ● ◆ ■` | ★ · ◆ · ■ · ● | **◆**. |
| Vừa sức • B | Số nào tiếp theo? `28, 25, 22, 19, ?` | 18 · 15 · 16 · 17 | **16**, mỗi lượt bớt 3. |
| Vừa sức • C | Có 24 chiếc ghế, đã xếp 8 chiếc. Còn mấy chiếc cần xếp? | 14 · 18 · 15 · 16 | **16** chiếc. |
| Vừa sức • D | Giá trị nào lớn nhất? | 23 · 18 + 7 · 21 · 24 | **18 + 7**, bằng 25. |
| Thử thách • A | Hình nào có ở cả hai nhóm? `● ★ ◆ / ▲ ■ ★` | ◆ · ▲ · ★ · ● | **★**. |
| Thử thách • B | Số nào tiếp theo? `4, 6, 9, 11, 14, ?` | 17 · 16 · 15 · 18 | **16**, nhịp tăng 2 rồi 3 lặp lại. |
| Thử thách • C | Có 30 quả cam, thêm 8 rồi dùng 5. Còn mấy quả? | 33 · 35 · 32 · 34 | **33** quả. |
| Thử thách • D | Giá trị nào lớn nhất? | 40 − 8 · 34 · 29 + 7 · 35 | **29 + 7**, bằng 36. |

## 4. Một ván sẽ ra câu thế nào?

**Hai câu đầu của lần chơi đầu** lần lượt là tìm hình chung 2–2 và đếm tiến một bước cộng đều, ở mức Thư thả mặc định. Cả hai dùng ví dụ khác với ví dụ trong phòng chờ. Sau đó xen kẽ bốn họ câu. Một lịch minh họa cho mười câu bên bố mẹ là **A → B → C → D → A → C → B → D → B → A**. Ván có thể kết thúc sớm khi bé về đích. Khi sinh các ván tiếp theo, xáo thứ tự theo khối, giữ khoảng 2–3 câu mỗi họ trong mười câu và tránh hai câu cùng họ liền nhau.

| Tình huống | Hành vi đề xuất |
| --- | --- |
| Bố mẹ chạm sai lần đầu | Giữ nguyên đề và đáp án, cho thử lại. Mỗi lựa chọn hợp lệ chỉ tính một lần trong khoảng phản hồi. |
| Sai lần hai trên cùng câu | Hiện nút nhỏ **“Đổi câu”** ngay trong làn bố mẹ. Bấm thì nhận một câu Thư thả thuộc họ khác, giữ nguyên số bước, ghi nhận câu cũ là đã đổi. Câu sau đó quay về mức đã chọn. Bên bé tiếp tục chơi như cũ. |
| Bố mẹ giải nhanh và thường về trước | Sau hai ván tại cùng một mức, nếu mỗi ván bố mẹ hoàn thành ít nhất 5 câu, đúng ngay lần đầu ít nhất 80% và về trước bé ít nhất 3 bước cả hai lần, đề nghị **“Thử mức tiếp theo?”** ở tổng kết. Phụ huynh quyết định cho ván sau. |
| Bố mẹ gặp khó | Nếu có ít nhất hai câu phải đổi trong ván ở mức Vừa sức hoặc Thử thách, đề nghị hạ một mức ở màn tổng kết. Ở Thư thả, ghi nhận họ câu gây vướng để sửa nội dung. |
| Bố mẹ đang đọc gợi ý cho bé | Giữ nguyên câu người lớn, dừng đồng hồ chung. Khoảng dừng và thời gian phản hồi của trò chơi được loại khỏi thời gian giải câu. Nếu phụ huynh đang nhìn sang giúp con, tốc độ chậm riêng lẻ không kích hoạt hạ mức. |

**Hướng dẫn sinh đáp án.** A chọn tập hình sao cho giao của hai nhóm có đúng một phần tử. Với sáu hình sẵn có có thể xếp hai nhóm 3 hình chia sẻ một hình. B sinh toàn dãy từ một quy tắc rồi chọn nhiễu lệch một bước hoặc một đơn vị. C tính đáp án theo đúng đơn vị và dùng nhiễu từ nhầm lẫn đơn giản. D tính giá trị của cả bốn lựa chọn rồi kiểm tra có đúng một cực đại. Với mọi dạng, xáo vị trí đúng, loại lựa chọn trùng cả về hiển thị lẫn ý nghĩa, giữ các giá trị trong giới hạn đã đặt và tránh lặp nguyên đề trong cùng ván. Nếu tập ứng viên không đủ, chuyển sang một mẫu hợp lệ có sẵn trong cùng mức.

## 5. Thứ tự triển khai đề xuất

Ước lượng cho một người đã quen codebase, mỗi buổi khoảng 2 giờ. Có thể dựng và đo một bản mặc định dễ trước, rồi mới đầu tư vào mức nâng cao.

| Giai đoạn | Phần việc và phụ thuộc | Bàn giao và nghiệm thu |
| --- | --- | --- |
| **1. Duyệt nội dung · 1 buổi** | Dùng 12 câu ở trên làm bộ mẫu. Đưa riêng bốn câu Thư thả cho 3 phụ huynh làm trên nửa màn hình điện thoại, để họ nói lại cách hiểu đề. | Ghi lại nguyên văn chỗ đọc nhầm, lựa chọn gây tranh cãi và câu cần hỏi lại. Sửa lời dẫn trước khi sinh hàng loạt. |
| **2. Bản dễ chơi đầu tiên · 2–3 buổi** | Làm bốn dạng Thư thả. Trong `core/engines/`, dùng một đầu mối sinh đề phụ huynh thực hiện `IPuzzleGenerator` hoặc điều phối các bộ sinh theo loại. Dùng lại `PuzzleQuestion`, `PuzzleOption` và các loại `matching`, `logic_sequence`, `mental_math`. Ở dạng A, thêm cách phân nhóm có nhãn cho hai thẻ hình. Ở dạng D, mỗi biểu thức là nội dung của một nút. | Từ màn chơi chính vào được câu hình và câu số. Bốn đáp án nằm gọn ở điện thoại ngang. Trang chủ, phòng chờ và nhãn đọc bằng giọng nói mô tả đúng nội dung. |
| **3. Độ khó và xử lý mắc kẹt · 2–3 buổi** | Bổ sung hai mức tùy chọn, nút đổi câu và phối trộn theo ván. `RaceSession` nhận mức bố mẹ khi tạo ván và khi chơi lại. Giữ xử lý gợi ý của bé độc lập. Thu số câu xuất hiện, đúng lần đầu, đổi câu và thời gian hoạt động trong bộ nhớ cho đợt thử. | Chọn bé 5 hoặc 7 tuổi đều chơi được cùng mức phụ huynh. Đổi câu không đẩy nhân vật. Đề và điểm của bé không đổi khi bố mẹ dùng hỗ trợ. |
| **4. Kiểm thử · 1–2 buổi** | Chạy 1.000 đề có thể tái lập cho mỗi cặp dạng × mức, tổng 12.000. Tính đáp án bằng bộ kiểm tra độc lập. Sửa test cũ giả định mọi câu người lớn là dãy “nhân rồi cộng”. Thử thêm chuyển mức, chơi lại, hết giờ, đóng/mở gợi ý và bấm đồng thời hai làn. | Không có câu sai, thiếu, đa đáp án hoặc vượt giới hạn số. Câu mở đầu và phân bố họ câu đúng thiết kế. Dữ liệu Sao và kết quả ván cũ vẫn đọc được. |
| **5. Chơi thử với gia đình · 2 buổi quan sát và tổng hợp** | Thực hiện phương án ở mục 6. Chỉ thêm đề nghị đổi mức tự động khi số liệu từng ván đã đủ để áp dụng quy tắc ở mục 4. | Mỗi họ câu có một quyết định cụ thể về việc giữ nguyên, sửa lời dẫn, giảm tham số hoặc đưa lên mức cao hơn. |

Các vị trí sửa chính gồm [hợp đồng câu đố và đáp án](../frontend/src/app/core/models/puzzle.model.ts), [bộ sinh phụ huynh](../frontend/src/app/core/engines/parent-sequence.generator.ts), [luật ván](../frontend/src/app/features/race-game/race-session.ts), [vùng trả lời hai người](../frontend/src/app/features/race-game/components/player-zone/player-zone.component.html) và [test bộ sinh](../frontend/src/app/core/engines/generators.spec.ts).

## 6. Kiểm chứng “vừa sức” bằng chơi thật

1. **Mẫu thử.** Mời khoảng 8–12 gia đình có bé trong nhóm 5–7 tuổi. Có cả người ít chơi câu đố, người chơi thỉnh thoảng và người thích tính nhẩm. Mỗi gia đình thử hai ván trên cùng thiết bị, một ván bản hiện tại và một ván bản mới ở Thư thả. Đổi thứ tự giữa các gia đình để giảm ảnh hưởng do quen thao tác. Nếu bản cũ làm người chơi muốn dừng thì ghi nhận thời điểm và lý do. Sau hai ván, cho họ tự chọn mức nếu muốn chơi thêm.
2. **Đo ở từng câu.** Tỷ lệ đúng ngay lần đầu lấy số câu đúng ở lần chạm đầu chia cho số câu có lần chạm đầu. Ghi riêng câu đã hiện nhưng chưa kịp trả lời khi ván kết thúc, câu đổi và câu sai từ hai lần. Thời gian phản hồi đầu tiên tính từ khi đề có thể chạm đến lần chạm hợp lệ đầu tiên, trừ thời gian dừng. Ghi trung vị theo phụ huynh rồi so hai bản trên cùng gia đình và xem thêm theo từng họ câu khi số lượt đủ.
3. **Ngưỡng ra quyết định ban đầu.** Mong muốn ít nhất 8/10 phụ huynh, hoặc khoảng 80% mẫu thực tế, tự hiểu cả hai câu mở đầu. Ở Thư thả, hướng tới đúng lần đầu từ 80% và trung vị khoảng 3–7 giây cho một câu. Nếu nhanh hơn nhưng bé và bố mẹ vẫn đua gần nhau, giữ nguyên mức. Nếu bố mẹ thường về đích khi bé chưa đi được nửa đường, xem lại tỷ lệ dạng quá nhanh hoặc đề nghị tăng mức riêng của bố mẹ.
4. **Đo mục đích cùng chơi.** Ghi số bước mỗi bên lúc ván kết thúc, số lần gợi ý cho bé xuất hiện/được mở, và quan sát bố mẹ có thể dừng để giúp rồi quay lại đề của mình hay không. Sau mỗi bản, mời bố mẹ trả lời hai câu hỏi “Câu nào làm anh/chị bị khựng lại?” và “Lúc con cần giúp, anh/chị có dễ quay sang rồi chơi tiếp không?”.
5. **Quyết định phát hành.** Ưu tiên bản mới khi đa số gia đình thấy dễ vào chơi hơn bản cũ, số người mắc kẹt giảm và khoảng cách về đích không xấu đi rõ rệt. Nếu một dạng có từ 20 lượt trả lời và dưới 70% đúng lần đầu ở Thư thả, đọc lại từng câu trước khi tăng số lượng. Nếu chưa đủ lượt theo dạng, tiếp tục thu thập thay vì kết luận từ một gia đình. Các ngưỡng dùng để điều chỉnh phiên bản thử của PamaPlay. Cần mẫu rộng hơn để ước lượng cho phụ huynh Việt Nam nói chung.
