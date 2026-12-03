# PamaPlay — Kế hoạch triển khai một màn chơi hoàn chỉnh cho bố mẹ và bé

## Sản phẩm bàn giao cuối Phase 1

Một gia đình mở PamaPlay trên điện thoại hoặc iPad, chọn tuổi của bé trên trang chủ, vào trò **Đua tìm quy luật**, cùng chơi một ván, xem kết quả và chơi lại. Khi mở lại ứng dụng vào hôm sau, gia đình thấy tuổi đã chọn và số Sao đã kiếm được.

PRD xác định đối tượng là trẻ 5–7 tuổi và phụ huynh Việt Nam, hai vai cùng chơi trên một thiết bị, câu hỏi tự sinh, gợi ý sư phạm sau hai lần sai liên tiếp và Sao gia đình. Yêu cầu mới đưa trang chủ, chọn tuổi và toàn bộ ván đầu vào cùng Phase 1. Bản kế hoạch này dùng thứ tự mới thay cho cách chia việc tại mục 6 của PRD. Các con số về thời gian, số bước và Sao dưới đây là thông số thử nghiệm đề xuất. [Yêu cầu sản phẩm](../PRD.md)

## 1. Hành trình của gia đình

| Điểm chạm | Gia đình thấy và làm gì | Ứng dụng phải làm gì |
| --- | --- | --- |
| Trang chủ `/` | Thấy tên PamaPlay, trò “Đua tìm quy luật”, dòng “Bé tìm hình, bố mẹ tìm số” và câu hỏi “Bé mấy tuổi?”. Có ba lựa chọn 5, 6, 7 tuổi và một nút “Vào chơi”. | Hiển thị tốt khi cầm dọc hoặc ngang. Lần đầu để trống tuổi, hướng dẫn chọn trước khi vào. Lần sau đánh dấu tuổi đã lưu và cho đổi ngay tại đây. |
| Sau khi chọn tuổi | Ví dụ, chọn “6 tuổi” thì thấy một dãy hình minh họa cho mức đó. Bấm “Vào chơi”. | Lưu tuổi trên thiết bị và truyền mức tương ứng vào bộ sinh đề. Chỉ cần một thao tác chọn và một thao tác vào chơi từ trang chủ. |
| Chuẩn bị tại `/race` | Màn hình chỉ rõ “Bé bên trái”, “Bố/Mẹ bên phải”. Mỗi người chạm “Sẵn sàng” ở phần của mình. | Nếu điện thoại đang dọc, nhắc xoay tại màn này. Khi cả hai sẵn sàng và đủ không gian chơi thì đếm 3–2–1, hai nhân vật cùng xuất phát ở 0. |
| Đang đua | Bé chọn hình, bố mẹ chọn số. Mỗi bên thấy nhân vật của mình tiến khi trả lời đúng. | Chấm độc lập từng bên. Đúng thì tiến một bước và đổi câu bên đó. Sai thì giữ câu, phản hồi nhẹ và cho thử lại. |
| Bé cần giúp | Sau hai lần sai liên tiếp ở cùng một câu, nút “Gợi ý cho Bố/Mẹ” xuất hiện. Bố mẹ đọc một câu hỏi, trò chuyện với bé rồi bấm “Tiếp tục” để bé tự chọn. | Trong lúc mở gợi ý, giữ nguyên dãy hình, dừng đồng hồ và khóa trả lời ở cả hai làn. Khi trở lại, bé tiếp tục chính câu đang giải. |
| Tổng kết | Thấy người về đích hoặc kết quả hòa, số câu đúng của mỗi bên, Sao vừa nhận và tổng Sao. Có “Chơi lại” và “Về trang chủ”. | Lưu kết quả một lần. “Chơi lại” về bước sẵn sàng với cùng tuổi, đề mới và điểm 0. Về trang chủ có thể chọn tuổi khác cho ván tiếp theo. |

**Luồng vào trực tiếp.** Mở `/race` trên máy chưa có tuổi hợp lệ thì về trang chủ để chọn. Nếu đã có tuổi, vào màn sẵn sàng. Tải lại giữa ván cũng về màn sẵn sàng, bỏ ván dở và giữ nguyên số Sao trước đó. Tải lại sau khi kết quả đã lưu phải đọc đúng số dư mới.

## 2. Một trò chơi, ba mức cho bé và một làn riêng cho bố mẹ

Bé và bố mẹ cùng tìm phần tử còn thiếu của một dãy. Với bé, đề dùng hình lớn và một yêu cầu ngắn có thể hiểu qua minh họa. Với bố mẹ, đề dùng số và phép biến đổi. Ba mức dưới đây là cấu hình ban đầu để đem chơi thử. Sự phù hợp sẽ được đánh giá qua cách bé thực sự giải câu và sử dụng gợi ý.

| Lựa chọn | Quy luật và ví dụ hiển thị | Lời gợi mở mẫu |
| --- | --- | --- |
| **5 tuổi** | Hai hình lặp xen kẽ, tìm hình tiếp theo. Ví dụ `● ▲ ● ▲ ?`. Đáp án là hình tròn. | “Con thử chỉ tay vào từng hình và đọc tên cùng bố/mẹ nhé. Con nghe thấy hai hình nào cứ lặp lại?” |
| **6 tuổi** | Một nhóm ba hình có hai hình giống nhau. Ví dụ `● ● ▲ / ● ● ▲ / ● ● ?`. Đáp án là tam giác. | “Mình nhìn ba hình đầu nhé. Con tìm được nhóm nào giống thế ở phía sau?” |
| **7 tuổi** | Tìm một hình khuyết ở giữa một nhóm lặp. Ví dụ `● ▲ ■ / ● ? ■ / ● ▲ ■`. Đáp án là tam giác. | “Con thử so vị trí ở giữa của nhóm đầu và nhóm cuối. Con nhận ra điều gì?” |
| **Bố/Mẹ** | Dãy số theo quy tắc hai phép tính. Ví dụ `3, 7, 15, 31, ?`. Đáp án 63 theo quy tắc nhân 2 rồi cộng 1. Điều chỉnh tham số riêng cho người lớn. | Khi bé cần giúp, bố mẹ sử dụng gợi ý dành cho câu hiện tại của bé. |

Dấu `/` biểu thị khoảng cách giữa các nhóm hình trong ví dụ. Mỗi câu có bốn lựa chọn dễ phân biệt. Bộ sinh thay hình, đổi vị trí đáp án, chọn tham số trong giới hạn của từng mức và tránh lặp nguyên câu liền nhau. Dùng cả hình dạng để bé vẫn giải được khi các màu trông gần giống nhau. Hai ván khác tuổi dùng cùng luật đua, mức khó bên bé thay đổi ngay từ câu đầu.

## 3. Luật ván thử đầu tiên

- **Về đích.** Đề xuất 10 bước, tối đa 3 phút chơi thực tế. Người đầu tiên đạt 10 bước thắng. Khi hết giờ, bên đi xa hơn thắng, cùng số bước thì hòa. Một buổi chơi 15 phút theo PRD có thể gồm vài ván và thời gian trò chuyện.
- **Phản hồi.** Chọn đúng thì nhân vật tiến và phát âm ngắn. Chọn sai thì giữ nhân vật tại chỗ, hiện phản hồi “Thử lại nhé”. Có nút tắt âm. Khi tắt âm, người chơi vẫn nhận biết kết quả qua hình và chữ.
- **Gợi ý.** Sai lần đầu cho thử lại. Sai lần hai liên tiếp trên cùng câu thì hiện nút. Chỉ ghi một lần dùng gợi ý cho câu đó khi thực sự mở. Sau khi giải đúng, câu kế tiếp bắt đầu lại với chuỗi sai bằng 0.
- **Tạm dừng và rời ván.** Mở gợi ý, xoay máy về dọc khiến vùng chơi bị che, hoặc đưa ứng dụng ra nền đều dừng thời gian. Chỉ tiếp tục khi hai làn nhìn thấy được và người chơi bấm tiếp. Khi bấm về trang chủ giữa ván, cho chọn tiếp tục hoặc kết thúc ván dở. Ván dở nhận 0 Sao.
- **Sao gia đình.** Bản thử đề xuất 5 Sao chung cho một ván hoàn tất mà cả hai người đều đã trả lời ít nhất một lần. Thắng, thua và hòa có cùng mức thưởng. Nếu hết giờ hoặc về đích khi chỉ một bên tham gia, hiển thị lời mời cả hai cùng thử lại và 0 Sao. Hồ sơ mới bắt đầu từ 0.

## 4. Thứ tự triển khai và nghiệm thu từng bước

Ước lượng **10–12 buổi**, mỗi buổi khoảng 2 giờ cho một người đã quen Angular. Các buổi 11–12 dành cho sửa lỗi và cân bằng sau quan sát trên thiết bị thật. Thời gian chờ gia đình tham gia thử được tính riêng.

| Bước | Buổi | Việc thực hiện theo thứ tự | Nghiệm thu ngay sau bước này |
| --- | --- | --- | --- |
| **1. Trang chủ và điều hướng** | 1 | Dựng trang chủ tiếng Việt. Chuyển route gốc và logo về `/`. Đưa lớp nhắc xoay vào phạm vi màn chơi. Giữ một trò nổi bật và một hành động chính. | Mở link lần đầu ở điện thoại dọc thấy đủ ba lựa chọn tuổi và nút vào chơi. Các đường vào màn đua đều đi qua kiểm tra tuổi. |
| **2. Chọn và nhớ tuổi** | 2 | Định nghĩa ba giá trị hợp lệ. Làm trạng thái chưa chọn, đã chọn, đổi tuổi và ví dụ trực quan. Lưu lựa chọn qua lớp dữ liệu. Khi vào màn chơi, chụp lại tuổi dùng cho cả ván. | Chọn 5 rồi đổi 7, mở lại vẫn thấy 7. Giá trị cũ thiếu hoặc ngoài khoảng sẽ yêu cầu chọn lại và giữ số Sao sẵn có. |
| **3. Hai bộ sinh câu hỏi** | 3–4 | Viết bộ sinh dãy hình với ba mẫu tuổi và bộ sinh dãy số cho người lớn. Tính đáp án trước khi tạo lựa chọn nhiễu, xáo vị trí và tạo gợi ý từ quy luật. Nối vào hai vùng chơi có sẵn. | Với từng tuổi, câu hiển thị khớp cấu hình. Đề xuất chạy 1.000 đề có thể tái lập cho mỗi mức, kiểm tra đáp án tính lại, bốn lựa chọn phân biệt theo nội dung và gợi ý tiếng Việt. |
| **4. Ván đua từ đầu đến cuối** | 5–6 | Dựng trạng thái sẵn sàng, đếm ngược, đang chơi và kết thúc. Thay vị trí mẫu 3/10, 4/10 bằng kết quả thật. Chỉ nhận một lần chạm hợp lệ cho một lựa chọn trong lúc phản hồi, cho phép hai làn nhận thao tác độc lập. | Hai người cùng chạm được. Một người đúng chỉ đẩy làn của mình. Chạy được ba kết cục bé thắng, bố mẹ thắng, hòa khi hết giờ. Sau khi kết thúc, lần chạm muộn giữ nguyên kết quả. |
| **5. Gợi ý và phản hồi** | 7 | Nối chuỗi sai, nội dung gợi ý, tạm dừng và âm thanh. Cập nhật test cũ đang mong đợi nút gợi ý xuất hiện ngay từ đầu. | Ban đầu và sau một lần sai, nút gợi ý ẩn. Sau lần sai thứ hai, bố mẹ mở gợi ý, có thể chỉ vào hình cùng con, đóng lại và bé tiếp tục đúng câu. |
| **6. Tổng kết, Sao và chơi lại** | 8–9 | Dùng mã UUID cho mỗi ván và thời gian ISO hiện có trong DTO. Khi kết thúc, ghi lịch sử và số Sao trong một lần cập nhật dữ liệu cục bộ. Đồng bộ số dư trên màn tổng kết và thanh đầu trang. Hoàn thiện chơi lại, đổi tuổi, về nhà và xử lý khi lưu lỗi. | Một ván hợp lệ của gia đình mới cho đúng 5 Sao. Tải lại vẫn là 5. Chơi lại tạo một mã khác. Nhấn liên tục hoặc gửi lại kết quả cũ vẫn chỉ có một lần cộng. Nếu ghi lỗi, thông báo rõ và cho thử lưu lại cùng mã. |
| **7. Kiểm tra trọn hành trình** | 10 | Chạy build production và test. Kiểm tra đường dẫn trực tiếp trên bản thử HTTPS. Chơi thử với cả ba tuổi, thử cầm dọc rồi xoay ngang, thao tác hai người, thu nhỏ màn hình và tắt tiếng. | Đạt các ca kiểm tra ở mục 6, có thể giao một thiết bị cho gia đình tự đi từ trang đầu tới “Chơi lại”. |
| **8. Cân bằng qua chơi thật** | 11–12 dự phòng | Quan sát một buổi bố mẹ và bé chơi. Ưu tiên thử đại diện cả ba tuổi khi có thể. Ghi tuổi chọn, số câu đúng/sai mỗi bên, tình huống mở gợi ý và liệu bé có tự tìm được đáp án sau đó. Sửa chỗ vướng rồi chơi lại cùng kịch bản. | Có bằng chứng chơi trên thiết bị thật. Ghi rõ tuổi đã thử với trẻ và tuổi mới được kiểm tra bằng bộ sinh. Nếu phụ huynh thường bỏ xa, chỉnh bộ số của người lớn. Nếu bé chưa hiểu quy luật, chỉnh mẫu hoặc lời gợi mở tương ứng. |

## 5. Phần mã cần tạo hoặc sửa khi bắt đầu lập trình

| Hạng mục | Vị trí và quyết định kỹ thuật đề xuất |
| --- | --- |
| **Trang chủ** | Tạo `frontend/src/app/features/home/pages/home-page/`. Sửa `app.routes.ts`, `app.html` và header để trang chủ mở được ở hai hướng màn hình. Tái sử dụng component hiển thị hình cho ví dụ chọn tuổi. [Route hiện tại](../frontend/src/app/app.routes.ts) · [Khung ứng dụng](../frontend/src/app/app.html) |
| **Tuổi và cấu hình** | Đề xuất kiểu `ChildAge` nhận 5, 6 hoặc 7 trong frontend. Lưu tuổi chơi gần nhất như một tùy chọn trên thiết bị. Lớp dữ liệu cung cấp `getSelectedAge()` và `setSelectedAge(age)` trả Observable. Component dùng Signals để hiển thị. Giữ ánh xạ tuổi sang mức 1, 2, 3 tại một nơi. |
| **Bộ sinh đề** | Tạo `child-pattern.generator.ts` và `parent-sequence.generator.ts` trong `core/engines/`. Cả hai triển khai `IPuzzleGenerator.generate(difficultyLevel?)` và trả về `PuzzleQuestion`. Kiểm tra tính duy nhất theo nội dung hiển thị và quy luật toán học. [Interface đang có](../frontend/src/app/core/engines/puzzle-generator.interface.ts) · [Mô hình câu hỏi](../frontend/src/app/core/models/puzzle.model.ts) |
| **Trạng thái ván** | Đặt trạng thái phiên trong `features/race-game/`, tách khỏi component vẽ đường đua. Lưu tuổi đầu ván, mã ván, thời gian còn lại và câu, số bước, thống kê cho từng người. Dùng lại `PlayerZoneComponent` và `RaceTrackComponent`. Nối gợi ý tại trang đua và phát âm qua `SoundService`. [Trang đua hiện tại](../frontend/src/app/features/race-game/pages/race-game-page/race-game-page.component.ts) |
| **Lưu kết quả** | Đi qua `ProgressService.recordMatchResult(result)`. Sửa `LocalProgressRepository` để đọc/ghi hồ sơ và lịch sử, kiểm tra mã ván đã ghi và chỉ cập nhật giao diện sau khi lưu thành công. Tuổi là tùy chọn cục bộ trong Phase 1. Khi triển khai đồng bộ tài khoản ở giai đoạn sau mới bổ sung tuổi vào hợp đồng API nếu có nhu cầu. [Lớp lưu tiến độ hiện tại](../frontend/src/app/core/repositories/local/local-progress.repository.ts) · [Hợp đồng DTO](api-contracts.md) |
| **Kiểm thử** | Cập nhật `app.spec.ts` cho màn chủ và hành vi gợi ý mới. Bổ sung test tập trung ở bộ sinh, trạng thái ván và ghi kết quả. Dùng một ca đi xuyên suốt từ trang chủ đến tổng kết để kiểm tra các phần hoạt động cùng nhau. [Test giao diện hiện tại](../frontend/src/app/app.spec.ts) |

## 6. Các ca quyết định Phase 1 đã hoàn thành

| Ca | Thao tác kiểm tra | Kết quả phải quan sát được |
| --- | --- | --- |
| 1. Gia đình mới | Mở `/` khi điện thoại dọc, chọn 5 tuổi rồi vào chơi. | Thao tác chọn tuổi không bị che. Khi vào trò mới được nhắc xoay. Hai bên cùng sẵn sàng trước khi đồng hồ chạy. |
| 2. Mức tuổi có tác dụng | Chơi ba lần với 5, 6, 7 tuổi. So câu thật với mẫu ở mục 2, kể cả sau khi chơi lại. | Tuổi quyết định cấu trúc bài của bé. Bố mẹ vẫn nhận dãy số. Chơi lại giữ tuổi, đổi tuổi tại trang chủ áp dụng từ ván sau. |
| 3. Cha mẹ cùng tham gia | Hai người chạm đúng gần như đồng thời, rồi một người bấm nhanh hai lần. | Mỗi làn tiến đúng số câu hợp lệ. Câu và số bước bên kia không bị ghi đè. |
| 4. Bé sai và tự sửa | Cho bé sai hai lần ở cùng câu. Bố mẹ mở gợi ý một lúc, đóng lại, để bé tự trả lời. | Gợi ý là câu hỏi gợi mở, không nêu đáp án. Thời gian đứng yên lúc đọc. Bé giải đúng thì tiến một bước và câu tiếp theo có chuỗi sai bằng 0. |
| 5. Kết thúc và chơi lại | Thử về đích trước, hết giờ hơn điểm, hết giờ bằng điểm và khi chỉ một người tham gia. | Kết quả và Sao đúng luật ở mục 3. “Chơi lại” đưa cả hai về bước 0, bắt đầu bằng đề mới. |
| 6. Thoát, tải lại và lưu | Đóng ván chưa xong, rồi hoàn thành một ván mới. Tải lại hoặc thử lưu cùng mã thêm một lần. | Ván dở cộng 0 Sao. Ván mới chỉ ghi một kết quả. Tuổi và số dư được giữ qua lần đóng/mở trình duyệt trên cùng thiết bị. |
| 7. Thiết bị thật | Chơi trên iPad/tablet ngang và điện thoại ngang, kiểm tra thêm trên máy tính. Thử gợi ý lúc màn hình thấp, xoay dọc giữa ván và tắt âm. | Hai người chạm được đồng thời trên màn cảm ứng. Bốn lựa chọn của mỗi bên và nút tiếp tục đều dùng được. Thời gian chơi được bảo toàn khi tạm dừng. |

## 7. Thứ tự sau màn chơi đầu tiên

1. **Phase 2 — Quà gia đình.** Dùng số Sao thật từ Phase 1 để bố mẹ thêm, sửa và đổi quà trên trang phần thưởng hiện có. Nghiệm thu bằng việc tạo quà giá 8, tích 10 Sao, đổi một lần còn 2 và tải lại vẫn đúng.
2. **Phase 3 — Mở rộng nội dung.** Dùng kết quả thử theo tuổi để thêm đếm, ghép cặp, phân loại cho bé và tính nhẩm, tìm phần tử khác biệt cho bố mẹ. Mỗi dạng mới đi qua cùng quy trình kiểm tra đáp án, gợi ý và chơi thật.
3. **Sau MVP — Đồng bộ hoặc chơi hai máy.** Khi gia đình có nhu cầu chuyển thiết bị hoặc chơi qua hai màn hình, triển khai nhánh API hoặc phòng chơi tương ứng. Phase 1 chạy frontend ở chế độ local như thiết kế hiện tại.

## Kết quả triển khai ngày 02/12/2026

- Đã triển khai trang chủ, ba mức tuổi, hai làn chơi, gợi ý, âm thanh, tạm dừng, tổng kết, lưu Sao và chơi lại. Bản build production thành công. Cả 14 bài test frontend đạt, bao gồm kiểm tra 1.000 câu cho mỗi mức của bé và 1.000 câu cho bố mẹ.
- Đã kiểm tra bản production qua HTTPS cục bộ bằng Chrome với các kích thước 390×844, 844×390, 667×375, 1024×768 và 1280×800. Bài thử gửi hai điểm chạm đồng thời, kiểm tra đồng hồ khi mở gợi ý, xoay máy, rời ván, chơi lại và đổi tuổi. Hoàn thành một ván rồi tải lại cho đúng một kết quả và 5 Sao.
- Phần cần nghiệm thu với gia đình là cảm ứng trên iPad hoặc điện thoại thật và mức khó của từng tuổi. Khi quan sát, ghi tuổi bé, thiết bị, tình huống cần gợi ý và liệu sau câu hỏi của bố mẹ bé có tự chọn được hình hay không.

Sau phản hồi chơi thử ngày 03/12/2026, xem [nghiên cứu và kế hoạch điều chỉnh câu hỏi cho phụ huynh](ke-hoach-cau-hoi-phu-huynh.md) để chuẩn bị phiên bản thử tiếp theo.
