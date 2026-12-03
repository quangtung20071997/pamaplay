# PamaPlay · Kế hoạch mở rộng từ một màn đua thành thư viện trò chơi cho trẻ 3–7 tuổi

**Bản phát hành đầu tiên đề xuất thêm tuổi 3 và 4 trên trang chủ, đồng thời mở hai trò Dọn nhà cùng bé và Lật thẻ tìm bạn cho cả năm độ tuổi.** Bé 3–4 tuổi có hai lựa chọn ngay ngày đầu. Bé 5–7 tuổi có thêm trò Đua tìm quy luật đang chơi được. Sau khi thử với gia đình, bổ sung lần lượt Bếp nhà mình, Chuyện gì xảy ra trước? và Đưa thư trong xóm.

## 1. Nghiên cứu sản phẩm tương tự và quyết định cho PamaPlay

**Tình trạng bản chơi thử cục bộ ngày 03/12/2026.** Trang chủ đã có đủ năm tuổi. Dọn nhà cùng bé và Lật thẻ tìm bạn có lượt mẫu, điều chỉnh mức, điều khiển riêng cho bố mẹ và bé, tổng kết, chơi lại và lưu Sao. Hai trò dùng biểu tượng sẵn có của thiết bị với nhãn tiếng Việt. Đã chuẩn bị [hai bộ thẻ A4 để thử với gia đình](the-choi-thu-3-4-tuoi.html).

Đã kiểm tra build production, 47 bài kiểm thử frontend, 4 bài kiểm thử DTO C# và luồng chơi tự động trên Chrome và Edge. Bộ kiểm thử sinh 100 bàn cho từng trò ở từng tuổi. Kiểm tra trình duyệt gồm hai điểm chạm mô phỏng, bàn sáu thẻ dùng bàn phím, đổi điều khiển khi tạm dừng, thoát ván dở, tải lại và đối chiếu số Sao. Buổi quan sát các bé và kiểm tra tablet vật lý ở mục 7 vẫn đang chờ thực hiện. Ba trò ở các đợt D–F sẽ được ưu tiên sau phản hồi của gia đình.

| Nguồn đã đối chiếu | Cơ chế mà tác giả mô tả | Quyết định thiết kế đề xuất |
| --- | --- | --- |
| **GCompris** | Trong *Categorization*, người chơi phân đồ theo tiêu chí. *Memory Game with Images* yêu cầu nhớ hai thẻ có cùng hình. *Chronos* dùng tranh để dựng một câu chuyện theo trình tự. [Danh mục có hướng dẫn từng hoạt động của GCompris](https://gcompris.net/screenshots-en.html) | Tách phân loại, nhớ vị trí và kể chuyện thành ba trò riêng. Mỗi trò cần một bàn chơi, một hành động chính và một cách kết thúc mà bé nhận ra được. |
| **Khan Academy Kids** | Bộ hoạt động đếm dùng những đồ vật có thể chỉ vào như mũ, tất, đồ chơi và cá. Trẻ nhìn một nhóm vật rồi cùng đếm. [Hoạt động đếm của Khan Academy Kids](https://blog.khanacademy.org/khan-kids-learn-to-count-with-khan-academy-kids/) | Trong Bếp nhà mình, mỗi lần bé chạm, đúng một vật chuyển sang đĩa. Gia đình nhìn được vì sao số lượng đã thay đổi. |
| **DREME Family Math, Stanford** | Hoạt động dọn bàn cùng người lớn dùng ghép một–một, số lượng và vị trí trong tình huống gia đình. [Learning Math During Mealtime](https://familymath.stanford.edu/for-educators/learning-math-during-mealtime/) | Dùng việc chia đồ cho từng khách và câu hỏi “Bạn nào còn thiếu?” để bố mẹ tham gia tự nhiên. |
| **VMonkey** | Nhà phát triển mô tả truyện tranh tương tác tiếng Việt, nghe kể và các hoạt động đi kèm truyện. [Hướng dẫn tính năng của VMonkey](https://monkey.edu.vn/tin-tuc/cach-su-dung-cac-tinh-nang-cua-vmonkey) | Dùng tranh do PamaPlay chuẩn bị, lời Việt ngắn có thể nghe lại và một việc để hai người cùng làm sau khi nghe. |
| **ScratchJr** | Thẻ hoạt động lái xe qua thành phố mời trẻ tạo chuyển động và thử thay đổi quãng đường xe đi. [Thẻ hoạt động gốc của ScratchJr](https://www.scratchjr.org/activities/card01-car.pdf) | Trong Đưa thư, cho bé dự đoán đường đi, cùng bố mẹ chạy thử rồi sửa một bước. |
| **Center on the Developing Child, Harvard** | Hướng dẫn dành cho người lớn chia các hoạt động chơi theo nhóm tuổi, trong đó có nhóm 3–5 và 5–7. [Hướng dẫn hoạt động theo độ tuổi](https://developingchild.harvard.edu/resources/handouts-tools/activities-guide-enhancing-and-practicing-executive-function-skills/) | Dùng tuổi để chọn điểm bắt đầu. Gia đình có quyền chọn “Dễ hơn” hoặc “Thử thêm” theo trải nghiệm của chính bé. |

Các nguồn trên mô tả hoạt động và cách tương tác. Số đồ vật, số cặp thẻ, thời lượng và các mốc nghiệm thu dưới đây là **thông số để thử cho PamaPlay**. Chúng cần được điều chỉnh bằng quan sát trẻ Việt Nam chơi với bố mẹ.

## 2. Trang chủ mới và hành trình của gia đình

1. **Chọn tuổi.** Trang chủ mang tên PamaPlay và hỏi “Bé mấy tuổi?”. Hiện đủ năm nút **3 · 4 · 5 · 6 · 7**. Lần sau mở lại thì chọn sẵn tuổi gần nhất. Một gia đình có hai bé đổi tuổi ngay tại đây.
2. **Chọn việc muốn làm cùng nhau.** Dưới “Hôm nay cả nhà chơi gì?”, hiển thị thẻ của các trò đã hoàn thiện cho tuổi vừa chọn. Mỗi thẻ có một hình nhận diện, tên trò, một câu hành động và nút “Vào chơi”. Chẳng hạn với tuổi 3, thẻ Dọn nhà ghi “Đưa bóng và tất về đúng giỏ”, thẻ Lật thẻ ghi “Mỗi người mở một thẻ, cùng tìm hai hình giống nhau”. Khi đổi tuổi, ví dụ trên thẻ cũng đổi.
3. **Thử trước khi bắt đầu.** Mỗi sảnh có một lượt mẫu có thể bỏ qua. Bố mẹ thấy ngay phần của mình, bé thấy vật hoặc thẻ đầu tiên có thể chạm. Ví dụ bố mẹ chọn quả bóng trên bàn, bé chạm vào giỏ có hình bóng và nhìn quả bóng lăn vào.
4. **Chơi trên thiết bị gia đình đã có.** Máy tính tiếp tục cho chọn bé dùng chuột, bố mẹ dùng bàn phím. Trên tablet mỗi người chạm vào vùng của mình. Giữ nút tạm dừng, nghe lại và đổi cách điều khiển trong tầm tay. Luật của từng trò xác định khi nào hai người có thể thao tác cùng lúc và khi nào cần chờ bạn chơi.
5. **Kết thúc bằng lựa chọn có ý nghĩa.** Hiện thành quả chung, chẳng hạn “Cả nhà đã tìm đủ 3 đôi bạn”, kèm “Chơi lại” và “Chọn trò khác”. Nút thứ hai đưa về danh mục đúng tuổi. Có thể gợi ý một hoạt động quen thuộc như “Bây giờ mình tìm một đôi tất thật nhé”.

**Ví dụ hai gia đình trong bản đầu.** Bé 3 tuổi vào Dọn nhà, hoàn thành ba món rồi chuyển sang Lật thẻ mà vẫn ở tuổi 3. Bé 6 tuổi mở lại ứng dụng, thấy hai trò mới cùng trò đua quen thuộc. Đường dẫn cũ vào màn đua vẫn phục vụ bé 5–7 tuổi. Nếu gia đình đã chọn 3–4 tuổi nhưng mở đường dẫn đua, đưa về danh mục đúng tuổi với hai trò chơi được ngay.

## 3. Chọn độ khó riêng cho từng trò và từng tuổi

| Trò | 3 tuổi | 4 tuổi | 5 tuổi | 6 tuổi | 7 tuổi |
| --- | --- | --- | --- | --- | --- |
| **Dọn nhà cùng bé** | 2 giỏ có hình mẫu, 3 món, ghép đồ giống mẫu | 2 nhóm quen thuộc, 4 món, nhiều hình khác nhau trong một nhóm | 3 giỏ, 5 món, giữ một tiêu chí suốt lượt | 3 giỏ, đổi tiêu chí giữa hai lượt, có lượt mẫu khi đổi | Chọn đúng ngăn theo hai dấu hiệu rõ ràng, chẳng hạn loại đồ và kích thước |
| **Lật thẻ tìm bạn** | 2 cặp, bên bố mẹ ngửa làm mẫu, bé được xem lại | 2 cặp úp sau khi cùng xem, có thể mở lại mẫu | 3 cặp úp, hai người cùng nhớ | 4 cặp, vị trí cố định suốt ván | 6 cặp trên bàn rộng. Màn hình hẹp dùng 4 cặp với hình cùng chủ đề dễ nhầm hơn |
| **Bếp nhà mình** | Đặt 1–2 món theo hình mẫu trên đĩa | Giao 1–3 món theo thẻ chấm | Làm đơn tối đa 5 món, gồm hai loại | Xem đĩa đã có gì rồi bổ sung phần thiếu trong phạm vi 8 | Chia tổng tối đa 10 món cho hai khách theo hai đơn cụ thể |
| **Chuyện gì xảy ra trước?** | 2 tranh, nghe một câu, chọn cảnh cuối từ hai tranh đã xem | 3 tranh, có sẵn cảnh đầu, bé chọn cảnh kế | Tự xếp 3 cảnh quen thuộc | Xếp 4 cảnh có quan hệ nguyên nhân và kết quả | Xếp 4 cảnh, chọn một kết thúc hợp lý và kể lý do với bố mẹ |
| **Đưa thư trong xóm** | Chưa đưa vào danh mục tuổi 3 ở đợt này | Bản thử có người lớn hướng dẫn, một bước tới đích, hai lựa chọn bằng hình | Đường 2–3 bước, thấy toàn bộ bản đồ | Đường 3–4 bước, có một vật cản | Ghé một trạm rồi tới đích trong 4–6 bước, được chạy thử và sửa |
| **Đua tìm quy luật** | Gợi ý Dọn nhà hoặc Lật thẻ | Gợi ý Dọn nhà hoặc Lật thẻ | Mức đua hiện tại của tuổi 5 | Mức đua hiện tại của tuổi 6 | Mức đua hiện tại của tuổi 7 |

**Cách chỉnh trong một gia đình.** Tuổi 3–4 bắt đầu bằng một chỉ dẫn, hình lớn, một hành động mỗi lần, có thể thực hiện bằng một cú chạm. Cho xem mẫu tùy ý và bỏ đồng hồ đếm lùi ở các trò hợp tác. Mục tiêu thiết kế một ván khoảng 2–3 phút với bé nhỏ, 3–5 phút với bé lớn, được dừng sớm. Khi bé gặp cùng lỗi hai lần, bố mẹ nhận một câu gợi mở và lựa chọn xem lại mẫu. Khi bé chơi thành thạo, gia đình có thể tăng **một** yếu tố ở ván sau, chẳng hạn thêm một cặp thẻ. Tuổi đã lưu và mức câu hỏi riêng của bố mẹ trong trò đua vẫn giữ nguyên.

## 4. Luật chơi, vai trò và nội dung mẫu của năm trò mới

### Trò 1 · Dọn nhà cùng bé

- **Mục tiêu và một lượt mẫu.** Cả nhà cùng dọn một chiếc kệ. Bố mẹ thấy hai món để chọn, nhấn phím có nhãn dưới quả bóng. Quả bóng chuyển sang bàn của bé. Bé chạm giỏ có hình bóng, vật lăn vào giỏ. Lượt kế có thể là chiếc tất. Sau ba lần xếp đúng ở mức tuổi 3, cả nhà thấy căn phòng đã gọn.
- **Vai trò bố mẹ.** Quyết định đưa món nào tiếp theo và có thể hỏi “Con nhìn hình trên hai giỏ xem, giỏ nào có đồ giống món mình đang cầm?”. Bé quyết định đích đến. Khi đã gửi một món, bấm tiếp không được thay món bé đang suy nghĩ.
- **Nếu bé thử sai.** Vật trở về bàn, nhãn hai giỏ vẫn hiện, gia đình thử tiếp. Có cách chạm chọn giỏ bên cạnh cách kéo thả nếu làm thêm kéo thả.
- **Bộ nội dung đầu.** Chuẩn bị 12 tranh do dự án có quyền dùng, thuộc ba nhóm quen như quần áo, đồ chơi, đồ ăn. Dùng bóng và tất cho lượt làm mẫu. Mỗi bộ đang chơi phải gán được một đích hợp lệ cho từng vật, tránh vật mơ hồ như trái cây đồ chơi. Ở mức hai tiêu chí, kiểm tra đủ ngăn cho mọi món đã sinh.

### Trò 2 · Lật thẻ tìm bạn

- **Mục tiêu và một lượt mẫu.** Hai người có hai nửa bàn. Mỗi hình xuất hiện đúng một lần ở mỗi nửa. Bố mẹ mở một thẻ thấy cá, bé mở một thẻ bên mình. Nếu cũng là cá, hai thẻ sáng và được giữ ngửa. Nếu là thỏ, cả nhà quan sát rồi úp lại. Tìm đủ các đôi là xong ván.
- **Vai trò bố mẹ.** Tự chọn thẻ ở phần mình, nhớ vị trí và chia sẻ “Lúc nãy mình nhìn thấy bạn thỏ ở đâu nhỉ?”. Người nào có ý tưởng có thể mở trước. Hai thao tác đến gần như đồng thời vẫn chỉ tạo một lần so đôi. Ở tuổi 3, thẻ ngửa của bố mẹ cho bé một hình để đối chiếu.
- **Điều khiển và nhịp.** Tối đa bốn thẻ mỗi bên thì bố mẹ dùng phím 1–4 theo đúng vị trí có nhãn. Với bàn sáu thẻ dùng phím mũi tên để di chuyển viền chọn và Enter để lật, có hướng dẫn ngay trong lượt mẫu. Cho bấm “Xem tiếp” để úp cặp sai ở mức nhỏ, không ép bé nhớ theo một khoảng thời gian ngắn.
- **Bộ nội dung đầu.** 12 biểu tượng có đường nét dễ phân biệt, chia theo chủ đề con vật và đồ dùng. Khóa vị trí trong ván, trộn lại khi chơi ván mới. Hình phải phân biệt được khi tắt màu. Một thẻ đã ghép không được mở lại hoặc cộng Sao lần nữa.

### Trò 3 · Bếp nhà mình

- **Một lượt mẫu.** Bố mẹ nhận hai phiếu bằng hình, chọn phục vụ khách muốn 2 lát chuối trước. Bé chạm hai lát đưa sang đĩa. Hai người đối chiếu với phiếu, bố mẹ bấm “Dọn món”. Đủ món thì khách nhận đĩa, thừa hoặc thiếu thì đĩa ở lại để bé thêm hoặc lấy bớt.
- **Phần chơi riêng của mỗi người.** Bố mẹ chọn khách và kiểm tra đơn, bé quyết định lấy loại nào và bao nhiêu. Ở tuổi 6 có thể giao đĩa đã có 2 lát trong đơn 5 lát. Câu gợi mở là “Mình đặt mỗi lát cạnh một chấm xem còn chấm nào trống?”.
- **Sản xuất và nghiệm thu.** Làm trước sáu loại thực phẩm dễ nhận ra và ba mẫu phiếu. Luôn có đủ nguyên liệu để hoàn thành đơn. So đáp án theo số lượng từng loại, chấp nhận các thứ tự đặt món khác nhau. Thử riêng trường hợp bấm thêm và bấm dọn món cùng lúc.

### Trò 4 · Chuyện gì xảy ra trước?

- **Một lượt mẫu.** Ba tranh thể hiện một chiếc cốc trống, nước đang được rót và cốc đã đầy. Bố mẹ chọn và phát manh mối “Cốc đang trống. Chuyện gì xảy ra tiếp nhỉ?”. Bé chọn tranh rót nước. Khi tranh đã vào vị trí, gia đình xem cả bộ và có thể tự kể lại.
- **Hai vai và hỗ trợ.** Bố mẹ chọn manh mối hoặc nhân vật được nghe tiếp bằng phím có nhãn. Bé quyết định tranh hoặc vị trí. Có nút nghe lại, biểu tượng và lời ngắn để bố mẹ đọc khi tắt âm. Lời kể tự do cuối ván dành cho cuộc trò chuyện, ứng dụng không chấm lời nói.
- **Sản xuất và nghiệm thu.** Bắt đầu với sáu truyện ngắn trong bối cảnh Việt Nam như rót nước, bóc chuối, gieo hạt. Viết quan hệ trước–sau trước khi vẽ, giữ nhân vật và vật thể nhất quán giữa các tranh. Với chuyện mở ở tuổi 7, ghi rõ các kết thúc chấp nhận được. Thử với gia đình xem họ có cách sắp xếp hợp lý khác mà bộ đáp án đã bỏ sót hay không.

### Trò 5 · Đưa thư trong xóm

- **Một lượt mẫu.** Bé nhận phong bì có hình cây, chỉ vào ngôi nhà cạnh cây. Bố mẹ chọn mũi tên để lập đường đi. Bé dự đoán sẽ dừng ở đâu rồi bấm “Đi thử”. Nếu xe dừng trước vũng nước, hai người xem lại từng bước, sửa một mũi tên và chạy lại.
- **Vai trò lớn dần theo tuổi.** Tuổi 4 nhìn xe đi một bước và chọn đích bằng hình. Từ tuổi 5, bé chọn thêm ô cần ghé hoặc chỉ bước cần sửa. Bố mẹ điều khiển mũi tên trên bàn phím hay bảng nút cảm ứng. Câu hỏi gợi mở là “Nếu đi bước này, xe sẽ đứng cạnh vật gì?”.
- **Sản xuất và nghiệm thu.** Dùng mũi tên theo hướng trên màn hình nhất quán, có dấu chỉ điểm xuất phát và giới hạn số bước. Tạo 12 bản đồ nhỏ từ mẫu đã kiểm tra. Mỗi bản đồ có ít nhất một đường hợp lệ trong giới hạn. Mọi đường đáp ứng nhiệm vụ đều được công nhận. Chỉ mở cho tuổi 4 khi lượt một bước qua thử nghiệm với nhóm tuổi này.

## 5. Thứ tự triển khai và điều kiện bàn giao

Ước tính dưới đây tính theo **ngày công của một lập trình viên frontend đã quen dự án**, có người duyệt nội dung tiếng Việt. Thời gian chờ mời gia đình, thu giọng đọc và sản xuất tranh riêng cần được xếp lịch theo nhân lực thực tế.

| Đợt | Các bước làm theo thứ tự | Bàn giao và điều kiện đi tiếp |
| --- | --- | --- |
| **A · Thiết kế và thử trên giấy, 2–3 ngày** | 1. Chốt ma trận tuổi. 2. Làm hai bộ thẻ giấy cho Dọn nhà và Lật thẻ, trước hết ở mức 3 và 4. 3. Thử hai cặp gia đình mỗi tuổi. 4. Ghi lại tên hình trẻ gọi khác, thao tác bố mẹ phải làm hộ, điểm bé muốn dừng. | Có hai kịch bản từ đầu đến cuối, danh sách hình cần vẽ và thay đổi sau quan sát. Nếu bé chưa hiểu nhiệm vụ, sửa lượt mẫu trước khi lập trình. |
| **B · Trang chủ và Dọn nhà, 5–7 ngày** | 1. Bổ sung năm tuổi và danh mục khả dụng theo tuổi. 2. Tạo trang chọn trò và xử lý đường dẫn cũ. 3. Hoàn thiện một ván Dọn nhà từ sảnh, điều khiển, gợi ý đến lưu Sao. 4. Kiểm thử bằng hồ sơ gia đình cũ. | Bản nội bộ chơi được từ trang chủ tới kết quả cho cả năm tuổi. Bé 3 tuổi không bao giờ bị đưa vào bộ sinh quy luật của tuổi 5. |
| **C · Lật thẻ và bản đầu cho gia đình, 5–7 ngày** | 1. Làm bàn đôi, chế độ xem mẫu và thao tác lật của từng vai. 2. Thêm chống lật lặp, hai người bấm đồng thời và dừng giữa cặp. 3. Kiểm tra lựa chọn trò trên thiết bị nhỏ. 4. Chạy buổi thử ở mục 7 và chỉnh lỗi. | Đợt đầu cần khoảng **12–17 ngày công** tính từ A. Tuổi 3–4 có 2 trò hoàn chỉnh, tuổi 5–7 có 3 trò. Chỉ phát hành khi mỗi thẻ hiển thị đều đi được đến kết quả và các ngưỡng dùng thử đạt yêu cầu. |
| **D · Bếp nhà mình, 4–6 ngày** | 1. Làm ba loại phiếu. 2. Làm thao tác thêm, bớt và kiểm đơn hai người. 3. Thử khả năng phân biệt số lượng với thao tác bấm nhầm. | Giao trọn ván, chấp nhận mọi thứ tự đặt món hợp lệ, từng tuổi có đơn vừa sức qua chơi thử. |
| **E · Chuyện gì xảy ra trước?, 5–8 ngày** | 1. Duyệt kịch bản và tranh mẫu trước khi làm cả bộ. 2. Làm trình tự tranh, nghe lại và chấp nhận nhiều kết thúc. 3. Thử khi tắt tiếng. | Sáu truyện đã duyệt dùng được trên thiết bị mục tiêu. Trẻ có thể hoàn thành với tranh và một người lớn đọc cùng. |
| **F · Đưa thư trong xóm, 5–8 ngày** | 1. Làm ba bản đồ mẫu. 2. Thêm chạy thử, tua từng bước và sửa lệnh. 3. Kiểm tra tự động toàn bộ bản đồ. 4. Thử riêng trẻ 4 tuổi trước khi mở cho nhóm này. | Có 12 bản đồ hợp lệ. Ở nhóm chưa qua thử thực tế, giữ trò ngoài danh mục của tuổi đó. |

Sau đợt C, ưu tiên đợt D nếu gia đình muốn thêm hoạt động với số lượng. Nếu lý do nhàm chán được ghi nhận là “trò nào cũng toàn hình và số”, đưa đợt E lên trước D để gia đình sớm có hoạt động kể chuyện.

## 6. Những thay đổi cần có trong dự án

| Hạng mục | Quyết định khi triển khai |
| --- | --- |
| **Tuổi và màn chủ** | Hiện mã chỉ cho 5, 6, 7 và tính mức bằng `age - 4`. Nếu chỉ thêm nút, tuổi 3 cho ra −1 và tuổi 4 cho ra 0, trong khi bộ sinh chỉ có ba mẫu. Đổi sang cấu hình theo cặp trò–tuổi, giới hạn rõ tuổi được phép vào đua và bỏ việc luôn dựng câu mẫu quy luật ở trang chủ. Đọc lại cùng khóa tuổi đã lưu để gia đình cũ vào đúng lựa chọn. [Mô hình tuổi](../frontend/src/app/core/models/child-age.ts) · [Trang chủ](../frontend/src/app/features/home/pages/home-page/home-page.component.ts) · [Bộ sinh quy luật](../frontend/src/app/core/engines/child-pattern.generator.ts) |
| **Danh mục và đường dẫn** | Mỗi trò có mã ổn định, tên, tranh thẻ, câu mô tả hành động, danh sách tuổi đã mở và đường dẫn. Trang chủ và kiểm tra trước khi vào trò dùng cùng danh mục. Đổi tuổi làm mới danh sách ngay. Giữ `/race` cho các liên kết đã có. Thử URL nhập trực tiếp, tuổi trống, tuổi không hợp lệ và vừa đổi tuổi. [Định tuyến hiện tại](../frontend/src/app/app.routes.ts) · [Lưu tùy chọn tuổi](../frontend/src/app/core/services/age-preference.service.ts) |
| **Luật riêng cho từng trò** | Tái dùng bộ sinh thuần TypeScript cho bài có đáp án đơn. Tạo trạng thái riêng cho bàn thẻ, phiếu món, truyện và đường đi. Một cặp có hai lượt lật, một đơn có nhiều thao tác và một bản đồ có thể có nhiều lời giải. Mỗi thao tác cần xác định vai, mã ván và lượt đang mở để bỏ qua lần bấm cũ. [Mô hình câu hỏi hiện tại](../frontend/src/app/core/models/puzzle.model.ts) · [Hợp đồng bộ sinh](../frontend/src/app/core/engines/puzzle-generator.interface.ts) |
| **Điều khiển và giao diện chung** | Dùng lại bộ chọn chuột/bàn phím hoặc chạm, nguyên tắc chặn phím khi mở hộp thoại và quy trình tiếp tục. Tách phần chung thật sự cần dùng sau khi hoàn thiện Dọn nhà. Từng trò tự vẽ bàn chơi, gắn nhãn phím với hành động thật và giữ quyền điều khiển riêng của bé. [Bộ chọn điều khiển](../frontend/src/app/features/race-game/components/control-picker/control-picker.component.ts) · [Màn đua đã hoạt động](../frontend/src/app/features/race-game/pages/race-game-page/race-game-page.component.ts) |
| **Kết quả và Sao** | Kiểu kết quả hiện chỉ có chế độ đua và bắt buộc có người thắng hoặc hòa. Thêm kiểu kết quả hợp tác có mã trò và trạng thái hoàn thành chung. Bản ghi đua cũ thiếu mã trò được đọc như Đua tìm quy luật. Đề xuất giữ mức 5 Sao cho một ván hoàn thành có thao tác thực sự của cả hai, ván mẫu và ván bỏ dở nhận 0. Dùng lại mã ván để lưu một lần. Khi đổi kiểu dữ liệu, cập nhật hợp đồng frontend và DTO C# tương ứng. Thử tải lại, nhấn lưu hai lần và đọc lẫn lịch sử cũ/mới. [Kiểu kết quả](../frontend/src/app/core/models/match.dto.ts) · [Kho tiến độ](../frontend/src/app/core/repositories/local/local-progress.repository.ts) · [Hợp đồng dữ liệu](api-contracts.md) |
| **Duyệt học liệu tiếng Việt** | Lập bảng cho từng món, thẻ, tranh và bản đồ gồm tuổi, tên gọi, hình, lời hướng dẫn, gợi ý, đáp án chấp nhận, nguồn hoặc quyền sử dụng. Một người duyệt nội dung và một phụ huynh đọc thử lời nhắc trước khi nhân rộng. Ưu tiên vật quen thuộc, dấu hiệu hình dáng bên cạnh màu sắc và âm thanh có thể phát lại. |

## 7. Kiểm thử và biết được trò mới có bớt chán hay không

**Thử kỹ thuật trước.** Duyệt tất cả cặp trò–tuổi đang mở và các đường dẫn bị giới hạn. Với bộ sinh, chạy nhiều hạt giống cố định để tái hiện lỗi. Kiểm tra vật luôn có giỏ, thẻ luôn có đôi, đơn luôn đủ nguyên liệu, truyện chấp nhận phương án hợp lý và bản đồ có đường đến đích. Chơi trọn ván trên máy tính dùng chuột + phím và tablet hai điểm chạm. Thử mất tiêu điểm, giữ phím, tắt tiếng, xoay máy, thoát giữa lượt, hoàn thành rồi tải lại. Kiểm tra tuổi, Sao và lịch sử cũ trên một bản sao hồ sơ.

**Thử đợt đầu với 14 cặp gia đình**, gồm 4 bé tuổi 3, 4 bé tuổi 4 và 2 bé ở mỗi tuổi 5, 6, 7. Mỗi cặp thử hai trò mới trong một buổi ngắn, đổi thứ tự trò giữa các cặp. Người quan sát để bố mẹ và bé tự làm theo hướng dẫn trên màn hình, chỉ hỗ trợ khi gia đình yêu cầu. Cuối buổi, trở lại danh mục và để bé chọn chơi tiếp hoặc dừng. Ghi lý do bằng lời của gia đình. Các ngưỡng sau là tiêu chí quyết định bản thử, không dùng để xếp hạng trẻ.

| Câu hỏi cần trả lời | Ghi nhận và quyết định |
| --- | --- |
| **Bé nhỏ có hiểu và tự thao tác?** | Ghi thời gian tới hành động có chủ đích đầu tiên sau lượt mẫu và lần bố mẹ phải cầm chuột làm hộ. Với từng trò, cần ít nhất 3/4 bé tuổi 3 và 3/4 bé tuổi 4 tự thực hiện được lượt đầu với tối đa một lời nhắc. Nếu trượt ở riêng tuổi 3, sửa mức tuổi 3 rồi thử lại. |
| **Hai người có thực sự cùng chơi?** | Trong mỗi ván hoàn thành phải có hành động của cả hai vai. Quan sát thêm việc bố mẹ có trao đổi về lựa chọn của bé hay liên tục chỉ sẵn đáp án. Nếu bố mẹ thường làm thay, sửa gợi ý hoặc cách chia thông tin rồi thử lại. |
| **Lỗi đến từ tư duy hay điều khiển?** | Tách “bé chọn nhầm giỏ” khỏi “bé chỉ đúng nhưng chạm trượt”. Nếu hai gia đình gặp cùng một lỗi giao diện, sửa trước khi chỉnh độ khó nội dung. Các lỗi mất lượt, cộng Sao trùng hoặc dẫn tới trò sai tuổi đều chặn phát hành. |
| **Những trò mới có đem lại lựa chọn thực sự?** | Sau một ván hỏi “Con muốn chơi gì tiếp, hay mình nghỉ?”. Ghi bé chọn trò khác, chơi lại hay nghỉ và lý do. Hỏi phụ huynh vì sao bé thích một trò hơn. Nếu ít nhất một nửa các cặp mô tả hai trò như cùng một việc, sửa thao tác hoặc vai trò trước khi sản xuất trò thứ ba. |
| **Sự thích thú có còn sau lần đầu?** | Mời các gia đình muốn tham gia mở lại sau 3–7 ngày. Ghi trò bé tự tìm lại và trò muốn đổi sang. Nếu bé chỉ chọn một trò, quan sát một lượt của trò còn lại để xác định vấn đề ở hình minh họa, độ khó hay chính luật chơi. Trường hợp gia đình không có dịp chơi được ghi riêng. |

**Điểm chốt đầu tư.** Bàn giao đầu tiên là một gia đình có bé 3 hoặc 4 tuổi có thể tự chọn giữa hai trò, chơi từ đầu đến cuối, cùng nhận Sao rồi quay về đổi trò. Chỉ sau khi chứng minh được hành trình đó mới đầu tư đầy đủ vào thu âm truyện và bộ bản đồ.
