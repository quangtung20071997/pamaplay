# Hai người chơi cùng lúc trong màn “Đua tìm quy luật”

**Phương án cho Phase 1** — Trên máy tính, bé dùng chuột để chọn hình bên trái. Bố mẹ nhấn một trong bốn phím số để chọn ô bên phải. Mỗi người có thể trả lời ngay khi đã nghĩ ra, kể cả lúc người kia đang thao tác hoặc đang xem phản hồi. Trên máy tính bảng, hai người vẫn có thể chạm trực tiếp vào hai nửa màn hình.

**Bản chơi thử ngày 03/12/2026.** Chế độ **Chuột + bàn phím** đã có tại sảnh và trong mục **Tạm dừng → Đổi cách điều khiển**. Gia đình chủ động chọn chế độ này. Khi chơi lại, ứng dụng giữ lựa chọn vừa dùng. Ván mới từ trang chủ bắt đầu với **Chạm hoặc nhấp** trong thời gian chờ đánh giá với gia đình.

Bản production đã qua 35 kiểm thử tự động. Kịch bản trình duyệt trên Chrome và Edge đã chạy từ sảnh đến 10 bước, lưu Sao và chơi lại. Các tình huống đã kiểm tra gồm giữ chuột trong lúc bố mẹ trả lời, đảo thứ tự hai thao tác, giữ chuột qua lúc mở gợi ý, đổi thiết bị khi tạm dừng, hai điểm chạm mô phỏng và màn hình ngang 667 × 375. Buổi thử với sáu gia đình ở mục 6, touchpad vật lý, Safari và tablet thật vẫn cần thực hiện trước quyết định bật mặc định trên máy tính.

## 1. Vấn đề quan sát được và kết quả thử trước khi triển khai

Trong ảnh, bé và bố mẹ đều ở bước 1/10. Mỗi bên có bốn đáp án riêng, nhưng trên máy tính, cả hai phải điều khiển cùng một con trỏ. Khi bé đang rà chuột tìm hình, bố mẹ đã biết đáp án vẫn phải chờ. Khi hộp “Ván đua đang tạm dừng” mở, hai làn phía sau vẫn nhìn thấy được. Người chơi rất dễ nhấn phím theo đáp án họ đang nhìn.

Trong mã hiện tại, mỗi câu trả lời đã mang vai người chơi, mã câu hỏi và mã đáp án. Trò chơi kiểm tra ba thông tin này, tính điểm riêng cho mỗi làn và hiển thị phản hồi trong 420 ms. Các nút nhận chuột, chạm và thao tác bàn phím tiêu chuẩn khi nút được chọn bằng Tab. Màn đua chưa gán bốn phím riêng cho bố mẹ. [Vùng đáp án](../frontend/src/app/features/race-game/components/player-zone/player-zone.component.ts) · [Luật của ván đua](../frontend/src/app/features/race-game/race-session.ts)

Mình đã chạy phép thử trên bản build cục bộ bằng Chrome headless, gửi sự kiện chuột và bàn phím theo thứ tự kiểm soát được. Phép thử dùng phản hồi trên từng làn để xác nhận cả lựa chọn đúng lẫn lựa chọn sai.

| Tình huống đã thử | Kết quả quan sát được |
| --- | --- |
| Bản hiện tại. Giữ nút chuột trên đáp án bé, nhấn `4`, rồi nhả chuột | Chỉ làn bé nhận đáp án khi nhả chuột. |
| Gắn tạm phím `4` với ô thứ tư của bố mẹ ngay trong tab thử. Lặp lại thao tác trên | Làn bố mẹ nhận đáp án lúc nút chuột vẫn đang giữ. Khi nhả chuột, làn bé cũng nhận đáp án. |
| Với cùng ánh xạ tạm, cho bé nhấp xong rồi bố mẹ nhấn `4` ngay sau đó | Cả hai làn đều hiển thị phản hồi cho lựa chọn của mình. |
| Tạm dừng bằng cách đổi hướng màn hình giả lập. Trở về ngang và nhấn `4` khi hộp tạm dừng đang mở | Nội dung ván phía sau hộp giữ nguyên. |

Ánh xạ tạm chỉ tồn tại trong phiên thử. Kết quả xác nhận tính khả thi trong Chromium. Khả năng dùng touchpad thật, độ dễ nhớ của bốn phím và sự thuận tay của trẻ cần được kiểm tra với gia đình.

## 2. Những gì có thể học từ các trò chơi và nền tảng

| Nguồn | Điều quan sát được | Quyết định cho PamaPlay |
| --- | --- | --- |
| Mousey’s Micro Games | Tác giả thiết kế các trò nhỏ trên cùng một màn hình cho một người cầm chuột, một người dùng bàn phím. [Trang của tác giả](https://maxikyu.itch.io/mouseys-micro-games) | Giao một thiết bị rõ ràng cho mỗi người ngay ở màn “Sẵn sàng”. Bé có thể nhìn hình và bấm trực tiếp. |
| Double Agents | Hai người dùng chung máy, mỗi người có thiết bị và việc riêng, cùng hoạt động trong giới hạn ba phút. [Trang của nhóm phát triển](https://jesseblueberry.itch.io/double-agents) | Bé và bố mẹ có thể suy nghĩ theo nhịp riêng. Bố mẹ chỉ cần nhấn một lần cho mỗi lựa chọn. |
| Hướng dẫn bàn phím và hộp thoại của W3C | Các phím tắt ký tự đơn, gồm cả số, cần có cơ chế tắt, đổi tổ hợp hoặc giới hạn phù hợp theo tiêu điểm. Khi mở hộp thoại, tiêu điểm bàn phím đi vào hộp và Tab di chuyển giữa các nút của hộp. [Phím tắt ký tự](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) · [Hộp thoại](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Cho phép tắt phím tắt khi chọn cách chơi. Trong hộp tạm dừng, đặt tiêu điểm vào “Tiếp tục” và chặn đường gửi đáp án. |
| Microsoft Precision Touchpad | Windows có thể tạm bỏ qua một số di chuyển hoặc chạm touchpad ngay sau thao tác bàn phím, tùy thiết bị, vùng chạm và cấu hình. [Tài liệu của Microsoft](https://learn.microsoft.com/en-us/windows-hardware/design/component-guidelines/touchpad-tuning-guidelines) | Dùng chuột rời làm cấu hình tham chiếu. Đo riêng hiệu quả khi bé dùng touchpad, nhất là kiểu chạm nhẹ để nhấp. |

Hai trò chơi trên cung cấp tiền lệ chia thiết bị. Việc chọn bé cầm chuột và chọn bộ phím nào cho người lớn là giả thuyết thiết kế riêng cho nhóm 5–7 tuổi của PamaPlay.

## 3. Cách một gia đình sẽ chơi

### Trước khi xuất phát

1. Gia đình chọn tuổi như hiện tại. Tại màn “Sẵn sàng”, hiển thị hai lựa chọn **Chuột + bàn phím** và **Chạm hoặc nhấp**. Gợi ý cách đầu trên máy có con trỏ chính xác, cách sau trên máy cảm ứng. Gia đình tự đổi được, nhất là với laptop màn hình cảm ứng.
2. Khi chọn chuột + bàn phím, thẻ trái ghi **“Bé dùng chuột · Bấm vào hình con chọn”**. Thẻ phải ghi **“Bố/Mẹ dùng phím 1–4”**, kèm bốn ô mẫu giống hệt cách sắp xếp trong ván. Nếu có chuột rời, đặt cạnh tay thuận của bé, bàn phím trong tầm bố mẹ.
3. Bố mẹ chọn mức câu hỏi, sau đó **nhấn 1 để sẵn sàng**. Ô mẫu thứ nhất sáng lên và thẻ hiện “Bố/Mẹ đã sẵn sàng”. Bé bấm nút “Sẵn sàng” ở thẻ của mình. Hai người có thể làm theo bất kỳ thứ tự nào. Giữ nút sẵn sàng dùng được bằng Tab và Enter.
4. Đếm ngược 3–2–1 sau khi cả hai đã xác nhận. Thao tác trong lúc đếm ngược được bỏ qua. Giữ phím từ màn sẵn sàng đến lúc xuất phát sẽ không trả lời câu đầu.

### Khi đang đua

**Vị trí phím cố định suốt ván**, đọc từ trái sang phải, từ hàng trên xuống hàng dưới. Giá trị đáp án có thể thay đổi sau mỗi câu. Bảng dưới dùng đúng bốn ô trong ảnh để minh họa cách chọn sau khi tiếp tục ván.

| | Ô bên trái của bố mẹ | Ô bên phải của bố mẹ |
| --- | --- | --- |
| Hàng trên | **Phím 1** chọn **19** | **Phím 2** chọn **17** |
| Hàng dưới | **Phím 3** chọn **18** | **Phím 4** chọn **20** |

Nếu bố mẹ muốn trả lời **20**, họ nhấn **4** một lần. Bé có thể bấm hình lục giác cùng lúc. Nhãn “Phím 4” nằm ở góc ô, nhỏ hơn đáp án. Số **20** hoặc hình đáp án vẫn nằm ở giữa. Nhãn và đáp án phải cùng đọc được trong cả bốn dạng câu của bố mẹ. Dùng một lần nhấn giúp bố mẹ nhìn câu hỏi, chọn ô rồi quay sang quan sát bé ngay.

| Tình huống | Bé làm gì | Bố mẹ làm gì | Ứng dụng phản hồi thế nào |
| --- | --- | --- | --- |
| Trả lời bình thường | Nhấp chuột trái vào hình bên trái | Nhấn `1`, `2`, `3` hoặc `4` | Sáng đúng ô đã chọn và phản hồi riêng từng làn. Bấm phím vẫn tới làn bố mẹ khi con trỏ hoặc tiêu điểm đang ở nút của bé. |
| Bé rê chuột sang phần bố mẹ | Nhấp nhầm ô của người lớn | Vẫn trả lời bằng phím | Trong chế độ chia thiết bị, nhấp vật lý vào đáp án phía bố mẹ không gửi đáp án. Các nút chung như “Tạm dừng” vẫn bấm được. |
| Một bên vừa trả lời | Có thể tiếp tục nếu làn bé đang mở | Có thể tiếp tục nếu làn bố mẹ đang mở | Chỉ làn vừa trả lời chờ 420 ms. Một câu cũ, một lần giữ phím hoặc sự kiện tới muộn không được tính thành lượt mới. |
| Bé sai hai lần liên tiếp | Có thể bấm “Gợi ý cho Bố/Mẹ” | Có thể nhấn `G` khi nút gợi ý xuất hiện | Mở cùng một gợi ý, dừng cả hai làn và đồng hồ để bố mẹ hướng dẫn bé. |
| Bố mẹ sai hai lần liên tiếp | Tiếp tục câu của bé | Có thể nhấn `D` khi thấy “Đổi câu · phím D” | Chỉ thay câu của bố mẹ. Gợi ý và đổi câu hiện nhãn phím đúng lúc cần dùng. |
| Dùng màn hình cảm ứng | Chạm bên trái | Chạm bên phải | Ở chế độ “Chạm hoặc nhấp”, hai điểm chạm được xử lý riêng, phím tắt một ký tự tắt và nhãn phím được ẩn. Ở chế độ chia thiết bị, chạm có thể thay chuột ở làn bé. |

### Khi tạm dừng, rời ván và chơi lại

- Thêm nút **Tạm dừng** cạnh đồng hồ. Khi xuất hiện đúng hộp trong ảnh, chọn sẵn nút **Tiếp tục** cho bàn phím. Bé có thể nhấp, bố mẹ có thể nhấn Enter. Các phím đáp án, gợi ý và đổi câu đều bị chặn cho tới khi ván thực sự chạy lại. Lần kích hoạt “Tiếp tục” chỉ đóng hộp một lần.
- Đặt **Đổi cách điều khiển** trong hộp tạm dừng để gia đình chuyển sang chạm/nhấp nếu rút bàn phím hoặc touchpad gây khó thao tác. Đổi xong vẫn chờ người chơi chọn “Tiếp tục”. Giữ câu, điểm và thời gian tại thời điểm dừng.
- Khi đổi tab hoặc xoay dọc trên thiết bị cần xoay ngang, áp dụng quy tắc dừng hiện có. Hộp “Rời ván?” chọn sẵn **Ở lại**. Tab và Shift+Tab chỉ di chuyển trong hộp. Khi đóng, trả tiêu điểm về chỗ vừa thao tác hoặc vùng đua nếu nút đó đã biến mất. [Mẫu tương tác hộp thoại của W3C](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- Khi có người đạt 10 đáp án đúng, kết thúc theo sự kiện hợp lệ về đích trước mà trò chơi nhận được. Nếu hết 180 giây, so điểm hiện tại, bằng điểm thì hòa. Ở màn kết quả, phím số không gửi đáp án. Bấm “Chơi lại” quay về sảnh với cách điều khiển vừa chọn và xác nhận lại hai người.

## 4. Các bước triển khai và đầu ra

Ước tính **3–4 ngày công frontend** cho một người đã quen dự án, sau đó một buổi chơi thử khi đã mời được gia đình. Có thể duyệt cách đánh số ô và lời hướng dẫn ngay khi hoàn thành bước 1.

| Bước | Công việc cụ thể | Điều kiện chuyển bước |
| --- | --- | --- |
| **1 · Sảnh và hướng dẫn** · ½ ngày | Thêm lựa chọn cách điều khiển vào sảnh của `/race`. Dựng hai thẻ hướng dẫn, lưới mẫu 2×2 và quy trình sẵn sàng. Quy định cùng một thứ tự cho nhãn mẫu, lưới thật và xử lý phím. | Hai người xác nhận được bằng đúng thiết bị của mình. Từ sảnh đã nhìn ra phím nào ứng với ô dưới bên phải. |
| **2 · Trả lời đồng thời** · 1 ngày | Thêm bộ xử lý phím ở cấp trang đua. Nhận số hợp lệ, tìm ô trong câu bố mẹ đang thấy và gọi đường gửi đáp án của trang. Ở thành phần vùng chơi, thêm nhãn, tách nhấp/chạm vật lý với thao tác kích hoạt nút bằng công cụ trợ năng. | Thử hai thứ tự chuột–phím và phím–chuột đều tác động đúng hai làn. Bố mẹ trả lời được khi bé còn giữ chuột. Điểm, âm thanh và thống kê đi cùng lựa chọn đã được ván chấp nhận. |
| **3 · Các trạng thái chuyển tiếp** · ½–1 ngày | Gắn G/D vào hành động hiện có. Xử lý hộp tạm dừng, gợi ý, rời ván, đổi điều khiển, kết thúc và chơi lại. Sửa chú thích thống kê từ “lần chạm đầu tiên” thành “lần trả lời đầu tiên”. | Không lọt phím qua hộp thoại. Có thể chơi từ sảnh tới kết quả mà bố mẹ không cần mượn chuột. Đổi thiết bị giữa ván không làm mất tiến độ. |
| **4 · Kiểm thử trước khi đưa cho gia đình** · 1–1½ ngày | Bổ sung kiểm thử ánh xạ, trạng thái và trình duyệt. Chạy bộ kiểm thử sẵn có, kiểm tra build, sau đó chạy các tình huống ở mục 5 trên thiết bị thật. | Các lỗi tính nhầm người, tính hai lần, mất thao tác hợp lệ hoặc cộng Sao nhiều lần đều phải được xử lý trước buổi thử. |
| **5 · Quan sát gia đình** · 1 buổi | So sánh cách dùng chung chuột và cách chia thiết bị. Ghi lần phải chuyền chuột, nhấn nhầm vị trí và thao tác trên touchpad bị mất. | Dùng kết quả ở mục 6 để quyết định bật mặc định trên máy tính, sửa nhãn hoặc điều chỉnh cách hướng dẫn. |

### Điểm sửa trong dự án

- **Trang đua** quản lý cách điều khiển, phím tắt và tiêu điểm. Khi nhận phím hợp lệ, lấy mã câu và mã đáp án theo vị trí **đang hiển thị**, gọi `answer('parent', { questionId, optionId })` của trang. Hành động G/D gọi `hint()` và `swapParent(questionId)`. Hủy đăng ký nhận phím khi rời trang. [Mã trang đua](../frontend/src/app/features/race-game/pages/race-game-page/race-game-page.component.ts) · [Sảnh và các hộp thoại](../frontend/src/app/features/race-game/pages/race-game-page/race-game-page.component.html)
- **Vùng đáp án** hiển thị huy hiệu “Phím 1” đến “Phím 4” trên lưới bố mẹ. Dùng cùng thứ tự mảng để hiển thị và ánh xạ. Giữ nút HTML có tên truy cập được, đọc được cả giá trị và phím, có viền tiêu điểm rõ. Bảo toàn cách xử lý hai điểm chạm, phân biệt kích hoạt bằng công cụ trợ năng với nhấp chuột thật. [Giao diện vùng đáp án](../frontend/src/app/features/race-game/components/player-zone/player-zone.component.html) · [Xử lý chuột và chạm](../frontend/src/app/features/race-game/components/player-zone/player-zone.component.ts)
- **Luật nhận phím** dùng `keydown` và giá trị `event.key` thực tế. Nhận ký tự `1`–`4` từ hàng số hoặc bàn phím số khi Num Lock bật. Bỏ qua phím giữ lặp, tổ hợp Ctrl/Alt/Meta, phiên nhập liệu IME và ô đang nhập chữ. Cho phép Shift trên bố cục cần Shift để tạo ký tự số. Khi Num Lock tắt, phím điều hướng giữ chức năng thông thường. [MDN về KeyboardEvent.key](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)
- **Phạm vi phím** chỉ gồm sảnh hoặc vùng chơi đang hoạt động trong đúng chế độ. Lúc chơi, nhấp vào bên bé hoặc giao diện vừa thay nút sau một câu vẫn cho phép bố mẹ trả lời. Khi tiêu điểm ở thanh điều hướng, trong phần cài đặt, khi tab bị ẩn hoặc hộp thoại mở, bỏ qua phím của ván. Giữ Enter/Space cho nút đang có tiêu điểm. Chỉ chặn hành vi mặc định của trình duyệt khi đã xử lý đúng một phím tắt.
- **Tính điểm và lưu ván** dùng tiếp `RaceSession.answer` để kiểm tra trạng thái, thời gian, mã câu và phản hồi của từng bên. Phím số và chuột đều đi qua cùng luật. Thống kê lần trả lời đầu của bố mẹ tính cho cả hai thiết bị. Các thay đổi nằm ở frontend. [Phiên chơi](../frontend/src/app/features/race-game/race-session.ts) · [Thống kê của bố mẹ](../frontend/src/app/features/race-game/parent-round.ts)

## 5. Ma trận nghiệm thu

| Ca kiểm tra | Cách thử | Kết quả cần đạt |
| --- | --- | --- |
| Hai người gần như cùng lúc | Xen kẽ chuột và phím trong khoảng 0–50 ms, đảo thứ tự, thử cả đúng và sai. Giữ chuột trên ô bé, nhấn phím bố mẹ rồi nhả chuột. | Mỗi thao tác hợp lệ nhận đúng một phản hồi đúng làn khi ván còn diễn ra. |
| Ghi nhận đúng ô | Thử lần lượt cả bốn phím sau khi câu đổi thứ tự đáp án. Lặp với đáp án bằng hình, phép tính và con số. | Ô có nhãn tương ứng sáng lên. Điểm và thống kê khớp với đáp án của chính ô đó. |
| Giữ hoặc bấm nhanh | Giữ phím hơn một giây qua mốc 420 ms. Nhấp nhanh hai lần trên bé trong khi bố mẹ đang trả lời. | Giữ phím không tự trả lời câu kế. Hai lần bấm trong cùng khoảng phản hồi không nhân đôi kết quả. |
| Mốc chuyển trạng thái | Giữ phím từ đếm ngược sang đang chơi. Nhấn lúc gợi ý, tạm dừng, hỏi rời ván, vừa hết giờ. Thử bấm và giữ chuột qua lúc mở hộp. | Không nhận lại thao tác cũ sau chuyển trạng thái. Muốn trả lời phải thực hiện thao tác mới. |
| Tiêu điểm và trợ năng | Nhấp ô bé rồi bố mẹ nhấn 1–4. Dùng Tab/Shift+Tab, Enter để tiếp tục, chuyển tiêu điểm lên thanh điều hướng, tắt phím tắt và thử lại. | Chuột của bé không buộc bố mẹ nhấp lấy lại tiêu điểm. Trong hộp thoại, chỉ nút của hộp nhận kích hoạt. Khi tắt phím tắt vẫn dùng được các nút tiêu chuẩn. |
| Thiết bị | Windows Chrome/Edge với chuột rời và với touchpad (chạm nhẹ và nhấn cơ học). Thử hàng số, cụm số và Num Lock tắt. Thử Safari trên Mac, hai điểm chạm trên tablet ngang và laptop lai khi đổi chế độ. | Chuột rời và hai điểm chạm qua được ca đồng thời. Ghi riêng mẫu máy và thao tác touchpad bị bỏ qua để xác định cấu hình phù hợp. |
| Gợi ý và đổi câu | Chủ động trả lời sai hai lần ở từng bên. Dùng G giúp bé, đóng gợi ý bằng Enter, dùng D đổi câu bố mẹ khi đủ điều kiện. | Gợi ý dừng đồng hồ cả nhà. Đổi câu chỉ tác động làn bố mẹ. Bấm G/D khi chưa có nút tương ứng không thay đổi ván. |
| Về đích và chơi lại | Đưa hai bên tới 9/10 rồi gửi hai đáp án sát nhau, đảo thứ tự thử. Thử thêm hết giờ bằng điểm, chơi lại và về trang chủ. | Xác định đúng người thắng hoặc hòa theo luật, lưu một kết quả và một lần thưởng theo điều kiện hiện có. Không còn phím đua hoạt động sau khi rời trang. |

## 6. Quyết định sau buổi chơi thử

Đề xuất mời **6 cặp bố mẹ – bé**, cố gắng có hai bé ở mỗi tuổi 5, 6 và 7. Mỗi cặp chơi hai ván cùng mức câu hỏi bố mẹ và cùng tuổi bé. Ba cặp chơi ván dùng chung chuột trước, ba cặp chơi ván chia thiết bị trước để giảm ảnh hưởng của việc đã quen trò. Ghi rõ máy nào dùng chuột rời, máy nào dùng touchpad. Đây là buổi tìm lỗi và quan sát cách sử dụng trong nhóm nhỏ.

| Cần biết | Cách quan sát | Mốc đề xuất để quyết định |
| --- | --- | --- |
| Gia đình có tự hiểu cách chơi? | Chỉ cho xem hướng dẫn trong sảnh. Ghi nhận cả hai có tự sẵn sàng và trả lời ít nhất một lần trong 30 giây đầu của ván chia thiết bị hay không. | Ít nhất 5/6 cặp làm được. Nếu thấp hơn, chỉnh sảnh và thử lại. |
| Có giải quyết việc phải chờ chuột? | Đếm số lần đưa chuột cho nhau hoặc phải chờ người kia nhả chuột để trả lời trong mỗi ván. | Mục tiêu là 0 lần chuyền chuột để trả lời ở chế độ chia thiết bị. Nếu có, ghi đúng màn hoặc nút khiến bố mẹ phải mượn chuột. |
| Nhãn phím có dễ hiểu? | Sau ván, đưa lại một lưới mẫu, chỉ vào từng ô và mời bố mẹ bấm phím tương ứng. Ghi riêng lỗi chọn vị trí và lỗi giải câu hỏi. | Ít nhất 5/6 phụ huynh chọn đúng cả bốn vị trí. Nếu hay đảo ô 2 và 3, sửa nhãn và lưới mẫu trước khi đổi bộ phím. |
| Có cần cho phép bé dùng bàn phím? | Hỏi bé thích cầm gì và quan sát khả năng trỏ và việc phải với tay. Ghi nhận riêng trường hợp mất chạm do touchpad. | Nếu nhiều gia đình muốn đổi vai, thử mẫu “Bé dùng phím, bố mẹ dùng chuột” ở vòng sau. Nếu lỗi tập trung ở touchpad, ưu tiên hướng dẫn chuột rời hoặc chế độ chạm. |

Sau buổi thử, có thể đưa **bé dùng chuột, bố mẹ dùng phím 1–4** thành lựa chọn gợi ý trên máy tính khi vượt qua ma trận kỹ thuật và các mốc chơi thử. Máy tính bảng ưu tiên **chạm hai bên**. Gia đình luôn có thể chọn cách phù hợp ở sảnh hoặc khi tạm dừng.
