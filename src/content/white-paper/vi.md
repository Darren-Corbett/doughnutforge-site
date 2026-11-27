---
title: Sách trắng về bảo mật của Doughnut Forge
description: Cách Doughnut Forge bảo vệ tệp, khóa và danh tính, trước bằng lời lẽ đơn giản, sau đó với đầy đủ chi tiết kỹ thuật, kèm cách kiểm tra từng phần.
lead: Cách Doughnut Forge bảo vệ tệp, khóa và danh tính. Mỗi phần mở đầu bằng lời lẽ đơn giản, rồi đưa ra đầy đủ chi tiết.
pdf: Tải sách trắng (PDF)
reference: Đây là bản dịch. Bản tiếng Anh là bản tham chiếu.
lang: vi
---

## Tổng quan

**Doughnut Forge bảo vệ những gì.** Doughnut Forge mã hóa tệp, thư mục và ghi chú để chỉ những người được chọn mới mở được chúng. Ứng dụng chạy trên Android, iPhone và iPad, Mac và Windows. Ứng dụng không có máy chủ, không có tài khoản và không có lưu trữ đám mây. Khóa được tạo trên thiết bị, tệp được mã hóa trên thiết bị, và không có gì rời khỏi thiết bị trừ khi người dùng chia sẻ nó.

**Cách thực hiện.** Mỗi người có một danh tính: một bí mật gồm 32 byte ngẫu nhiên, được viết ra thành 24 từ khôi phục. Mọi khóa của người đó đều được tạo từ bí mật này. Khi một tệp được mã hóa, tệp được khóa bằng một khóa mới của riêng nó, rồi khóa đó lại được khóa riêng cho từng người được phép mở tệp. Mỗi lần khóa như vậy dùng cùng lúc hai phương pháp: một phương pháp cổ điển đã được tin dùng từ lâu, và một phương pháp hậu lượng tử được thiết kế để chống lại các cuộc tấn công của máy tính lượng tử trong tương lai. Các phương pháp hậu lượng tử là tiêu chuẩn của NIST (NIST là Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ). Kẻ tấn công sẽ phải phá được cả hai, với một giới hạn: đối với một danh tính có tên công khai (DID của danh tính) từ trước v3 đã được chia sẻ, một máy tính lượng tử trong tương lai vẫn có thể dựng lại mọi khóa (mục 8, “Một điểm yếu được phát hiện và sửa trước khi phát hành”). Mỗi tệp mới cũng được người tạo ra tệp ký hai lần, cũng bằng một phương pháp cổ điển và một phương pháp hậu lượng tử, và các chữ ký bao trùm toàn bộ tệp. Trên thiết bị, danh tính được giữ ở trạng thái khóa dưới mật khẩu của người dùng; mật khẩu được kéo giãn bằng một hàm cố ý chậm và tốn nhiều bộ nhớ, để việc đoán mật khẩu trở nên tốn kém.

**Người dùng thấy gì.** Một tệp ở định dạng mới đã bị thay đổi, bị cắt ngắn, bị đảo thứ tự hoặc bị trộn với một tệp khác sẽ không mở được, và không có gì từ tệp đó được giữ lại, trừ khi người dùng dừng việc mở một thư mục giữa chừng: khi đó các tệp đã xong được giữ lại (mục 7.4).

Trên máy tính Mac hoặc Windows, nếu chính ứng dụng bị dừng trong lúc một tệp đang được mở (do ứng dụng bị sập hoặc bị buộc thoát), một bản sao tạm thời của phần đã mở có thể bị để lại trong thư mục mà tệp đang được mở vào, cho đến lần khởi động tiếp theo của ứng dụng. Ứng dụng ghi lại từng bản sao như vậy trước khi tạo nó và xóa nó ở lần khởi động tiếp theo; nếu không truy cập được thư mục đó, ứng dụng cho người dùng biết bản sao nằm ở đâu, sau khi mở khóa, ở mỗi lần khởi động cho đến khi bản sao không còn nữa (mục 4.8 và 8.2). Trên iPhone, iPad và Android, ứng dụng mở tệp vào thư mục riêng tư của chính nó, thư mục mà ứng dụng làm trống mỗi lần khởi động.

Ứng dụng chỉ ghi tên một liên hệ là người gửi khi tệp được ký bằng các khóa trên thẻ mới của liên hệ đó. Nếu không, ứng dụng cho thấy người gửi là không rõ. Tên đó chỉ đáng tin cậy đến mức thẻ đáng tin cậy: hãy so sánh mã liên hệ.

**Những gì ứng dụng không bảo vệ được.**

- Một thiết bị đã bị xâm nhập từ trước (phần mềm độc hại, hoặc ai đó kiểm soát thiết bị trong khi ứng dụng đang mở khóa).
- Bất kỳ ai có 24 từ khôi phục, hoặc có mật khẩu cùng với thiết bị; trên iPhone và iPad khi bật Face ID hoặc Touch ID, cả bất kỳ ai có thiết bị và mật mã của thiết bị.
- Những gì người nhận làm với một tệp sau khi đã mở. Người nhận cũng có thể cho người khác thấy ai đã ký một tệp.
- Những gì có thể thấy được từ bên ngoài một tệp: kích thước, tên của tệp trên ổ đĩa, các ngày giờ của tệp, nơi tệp được lưu và cách tệp được gửi.
- Một mật khẩu bị mất khi các từ khôi phục cũng bị mất. Không có máy chủ và không có cách nào khác để lấy lại.
- Một máy tính lượng tử trong tương lai, đối với một danh tính có DID hoặc thẻ liên hệ từ trước v3 đã được chia sẻ, đối với mọi tệp ở định dạng cũ hơn (engine 1) có phần đầu ghi DID đó, và đối với một tệp gửi cho một liên hệ chỉ được biết qua thẻ cũ, vì khóa của tệp đó được khóa theo DID cũ của liên hệ đó (mục 3.2). Từ khôi phục mới (một danh tính mới) là cách khắc phục duy nhất cho một danh tính đã bị lộ. Việc cập nhật một liên hệ bằng thẻ mới của họ không giúp được gì: DID cũ của họ nằm trên thẻ cũ, nên hạt giống của họ, và cùng với nó là các khóa mới của họ, vẫn bị lộ. Chỉ khi liên hệ đó tạo một danh tính mới và chia sẻ thẻ của danh tính đó thì các tệp về sau mới được bảo vệ (mục 8).
- Bất kỳ ai sau này có được từ khôi phục hoặc hạt giống của một danh tính. Không có bảo mật chuyển tiếp và không có thu hồi: tệp được niêm phong cho các khóa dài hạn của từng người nhận, được tạo từ hạt giống (chỉ phía người gửi của mỗi ô là mới), nên bất kỳ ai sau này có được 24 từ khôi phục hoặc hạt giống đều có thể mở mọi tệp đã gửi cho danh tính đó mà họ đã thu được bản sao. Một danh tính bị lộ không thể bị thu hồi hay thay bằng khóa mới, trừ khi tạo một danh tính mới, và các tệp cũ vẫn đọc được dưới danh tính cũ.
- Những điểm yếu trong các thuật toán mà chưa ai phát hiện ra. Việc dùng cùng lúc hai phương pháp hạn chế thiệt hại nếu một trong hai bị phá (đối với các danh tính không thuộc giới hạn nêu trên); nó không thể loại trừ lỗi ở cả hai.

**Điểm mới trong định dạng mật mã v3.** v3 là một định dạng tệp mới, một thẻ liên hệ mới, một mã liên hệ mới và một cách mới để lưu danh tính dưới mật khẩu. v3 bổ sung ML-KEM-1024 và ML-DSA-87 (các thiết lập mạnh nhất của các tiêu chuẩn ML-KEM và ML-DSA của NIST) cho mọi danh tính, ký toàn bộ tệp bằng cả một chữ ký cổ điển lẫn một chữ ký hậu lượng tử, gắn mọi phần của tệp với mọi phần khác, chỉ cho thấy một khoảng ước lượng về số người mà tệp dành cho và độ dài tên tệp (số người nhận chỉ được biết qua thẻ cũ thì vẫn hiển thị chính xác), và lưu danh tính với các thiết lập mật khẩu mạnh hơn nhiều. v3 cũng tạo các khóa X25519 và Ed25519 của mỗi danh tính từ hạt giống thông qua các nhãn riêng, nên DID và mã liên hệ của mỗi danh tính thay đổi một lần (mục 2.3). Mọi tệp `.vlt2` do một phiên bản trước tạo ra vẫn tiếp tục mở được.

**Về tài liệu này.** Tài liệu mô tả Doughnut Forge 3.0.0, bản phát hành giới thiệu định dạng mật mã v3. Doughnut Forge chưa trải qua đợt kiểm toán bảo mật từ bên ngoài nào: chưa có đợt kiểm toán nào do các chuyên gia mật mã là con người thực hiện. Các đợt đánh giá mô tả ở mục 11.7 do các trình đánh giá AI thực hiện. Mỗi mục mở đầu bằng một tóm tắt ngắn bằng lời lẽ đơn giản, sau đó đưa ra đầy đủ chi tiết kỹ thuật, và kết thúc bằng “Cách kiểm tra điều này”: những gì đã được kiểm thử, và kiểm thử như thế nào. Phần thuật ngữ nằm ở cuối. Trong tài liệu này, mở một tệp nghĩa là việc mà chức năng Giải mã của ứng dụng làm.

---

## 1. Nguyên tắc thiết kế

**Tóm tắt.** Doughnut Forge hoạt động hoàn toàn trên thiết bị, tạo mọi khóa từ một bí mật duy nhất, và dùng cùng lúc một phương pháp đã có từ lâu (“cổ điển”) và một phương pháp hậu lượng tử cho mọi tệp và thẻ liên hệ mới. Ứng dụng được xây dựng từ các tiêu chuẩn đã công bố, được dùng rộng rãi, và từ chối mọi tệp, thẻ hoặc danh tính có cấu trúc không khớp chính xác với định dạng của nó.

1. **Luôn ngoại tuyến.** Ứng dụng không tự tạo kết nối mạng nào: không tài khoản, không đăng nhập, không phân tích, không báo cáo sự cố, không kiểm tra cập nhật. (Apple, Google và Microsoft có thể thu thập báo cáo sự cố qua hệ điều hành khi người dùng cho phép trong thiết lập của chính hệ thống; bản thân ứng dụng không gửi gì. Để có thể đọc được các báo cáo đó, mỗi bản dựng cho iPhone và iPad đi kèm tên các hàm của chính ứng dụng, chỉ được gửi tới Apple, cùng với lần tải lên. Bản dựng 3.0.0 cho Mac không kèm các tên này.) Không có máy chủ nào có thể giữ khóa, thấy ai trao đổi với ai, hoặc bị buộc phải giao nộp bất cứ thứ gì. Trên iPhone, iPad và Android, bạn có thể tải xuống và sử dụng Doughnut Forge miễn phí, bao gồm mã hóa văn bản và mở mọi thứ được gửi cho bạn. Mã hóa tệp, ảnh và video là giao dịch mua một lần. Giao dịch mua do App Store hoặc Google Play xử lý hoàn toàn: ứng dụng của chính cửa hàng và hệ điều hành trao đổi với cửa hàng. Ứng dụng hỏi hệ thống về giá, về bảng mua hàng của cửa hàng và về việc giao dịch mua có đang được sở hữu hay không; trên Android, ứng dụng còn xác nhận giao dịch mua. Trên iPhone và iPad, ứng dụng chỉ tính những giao dịch mua mà App Store đã ký và StoreKit đã kiểm tra trên thiết bị. Trên Android, ứng dụng kiểm tra mọi giao dịch mua ngay trên thiết bị với chữ ký của Google Play, dùng khóa công khai của ứng dụng lấy từ Google Play. Ứng dụng làm việc này trước khi bật mã hóa tệp hoặc trước khi xác nhận giao dịch mua với Google Play. Giao dịch mua không qua được bước kiểm tra này thì không được tính. Trên iPhone, iPad và Android, giao dịch mua đã lưu được niêm phong bằng một khóa giữ trong bộ nhớ an toàn của thiết bị. Nếu dấu niêm phong không khớp, mã hóa tệp sẽ chờ đến khi cửa hàng xác nhận giao dịch mua. Mã hóa văn bản và mở mọi thứ được gửi cho người dùng vẫn hoạt động. Apple hoặc Google thấy rằng tài khoản cửa hàng đó đã mua, như với mọi giao dịch mua; không bên nào thấy tệp, khóa, liên hệ hay danh tính, và ứng dụng không gửi gì cho bên nào. Trên iPhone và iPad, bản ghi đã qua kiểm tra của App Store về lần tải xuống đầu tiên trước 3.0.0 cũng được tính là giao dịch mua. Mã hóa tệp chỉ bị khóa lại khi chính cửa hàng báo rằng giao dịch mua đã được hoàn tiền hoặc không còn được sở hữu; khi không liên lạc được với cửa hàng, không có gì thay đổi. Mã hóa văn bản và mở mọi thứ được gửi cho người dùng không bao giờ bị khóa. Mac và Windows là ứng dụng trả phí, được mua một lần trong cửa hàng của từng nền tảng, không có giao dịch mua trong ứng dụng. Điều gì cho thấy việc này thì khác nhau tùy nền tảng. Trên mọi nền tảng, mã của chính ứng dụng không chứa lệnh gọi mạng nào và không dùng plugin mạng nào, và chính sách nội dung của ứng dụng chỉ cho phép các màn hình của nó kết nối với lõi của chính ứng dụng. Trên Android, các bản phát hành còn bỏ quyền sử dụng internet và quyền xem các kết nối mạng. Vì vậy chính Android chặn mọi kết nối của ứng dụng, kể cả của thư viện mua hàng. Trên Mac, iPhone, iPad và Windows, hệ thống không chặn kết nối (thiết lập sandbox của ứng dụng Mac cho phép kết nối ra ngoài), nên ở đó điều này chỉ dựa vào mã của ứng dụng.
2. **Một danh tính, từ một bí mật.** Danh tính của một người là một bí mật ngẫu nhiên 256 bit, gọi là hạt giống (seed). Mọi khóa riêng đều được tạo từ hạt giống, nên 24 từ khôi phục mang lại mọi khóa, trên bất kỳ thiết bị nào.
3. **Lai theo mặc định.** “Lai” nghĩa là hai phương pháp được dùng cùng nhau. Mọi lần trao đổi khóa (bước cho phép một người nhận, và chỉ người nhận đó, lấy lại khóa của một tệp) dùng cùng lúc một thuật toán cổ điển và một thuật toán hậu lượng tử, và mọi chữ ký v3 được tạo hai lần, mỗi lần với một loại. Kẻ tấn công phải phá được cả hai, trừ trường hợp một danh tính có DID từ trước v3 đã được chia sẻ: mục 8 nêu giới hạn đó.
4. **Thành phần tiêu chuẩn, không có nguyên hàm mới.** Nguyên hàm (primitive) là một khối xây dựng mật mã cơ bản, chẳng hạn một thuật toán mã hóa. Doughnut Forge dùng AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF và Argon2id, từ các thư viện Rust mã nguồn mở đang được duy trì. Ứng dụng kết hợp chúng; ứng dụng không tự phát minh thuật toán mã hóa.
5. **Mỗi khóa một việc.** Mỗi khóa chỉ dùng cho một mục đích, được tách biệt khỏi mọi khóa khác bằng nhãn riêng của nó trong HKDF (một hàm tiêu chuẩn biến một bí mật thành nhiều khóa độc lập).
6. **Từ chối, không đoán.** Một gói v3, thẻ v2 hoặc danh tính có cấu trúc không khớp chính xác với định dạng của nó sẽ bị từ chối. (Siêu dữ liệu đã niêm phong và danh tính đã lưu là JSON: trình đọc của chúng yêu cầu các trường của chúng và bỏ qua mọi trường khác; mục 4.2 và 5.2.) Không có gì từ một tệp được hiển thị trên màn hình, được đặt tên hoặc được giữ lại cho đến khi mọi bước kiểm tra đều đạt (mục 4.8 nêu các ngoại lệ).
7. **Tệp được tạo bằng các phiên bản trước mở được mãi mãi.** Mọi định dạng mà ứng dụng từng ghi trong một tệp `.vlt2`, kể cả v3, đều vẫn đọc được. Không từ khôi phục nào thay đổi. v3 có một ngoại lệ về khóa: các khóa X25519 và Ed25519, và cùng với chúng là DID và mã liên hệ, thay đổi một lần để sửa một điểm yếu (mục 8); các tệp được niêm phong cho các khóa cũ vẫn mở được.
8. **Lõi tự kiểm tra mọi thứ.** Lõi của ứng dụng, viết bằng Rust, không tin những gì các màn hình của ứng dụng gửi đến: lõi tự đọc danh tính đã lưu khi mở khóa, và kiểm tra mọi đường dẫn, khóa và chữ ký. Lõi lưu một danh tính do chính nó tạo ra vào bốn thời điểm: khi một danh tính được tạo (sau bước kiểm tra từ khôi phục, hoặc khi người dùng bỏ qua bước này), được khôi phục, được đặt mật khẩu mới, hoặc được ghi lại khi mở khóa (mục 5.3). Ngoài việc xóa danh tính khi người dùng xóa nó (Xóa danh tính, việc mà lõi chỉ cho phép khi danh tính đó đang mở khóa), thay đổi duy nhất khác mà lõi lưu là một tên mới cho danh tính đã lưu. Tên là phần duy nhất của một danh tính đã lưu đến từ các màn hình; lõi kiểm tra tên theo quy tắc đặt tên khi một danh tính được tạo, được khôi phục hoặc được đổi tên. Lõi không bao giờ lưu một danh tính do các màn hình gửi đến, và không bao giờ lưu đè lên một danh tính đã lưu khác.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động đọc thiết lập của ứng dụng Android để kiểm tra rằng các bản phát hành bỏ quyền sử dụng internet và quyền xem các kết nối mạng. Thư viện mua hàng sẽ thêm cả hai quyền này. Chính sách nội dung của ứng dụng, được đặt trong cấu hình của ứng dụng, chỉ cho phép các màn hình của nó kết nối với lõi của chính ứng dụng; không bài kiểm thử tự động nào đọc chính sách này. Các bài kiểm thử tự động kiểm tra rằng các lệnh mở khóa không nhận danh tính nào từ các màn hình mà đọc danh tính đã lưu. Các bài kiểm thử khác kiểm tra rằng không lệnh nào lưu một danh tính do các màn hình gửi đến, rằng việc tạo danh tính lưu đúng danh tính mà lõi đã tạo, và chỉ sau bước kiểm tra từ khôi phục hoặc sau khi người dùng chọn bỏ qua bước này, rằng việc khôi phục đè lên một danh tính đã lưu khác bị từ chối và không mở gì, và rằng việc tạo và khôi phục từ chối một tên mà quy tắc đặt tên của ứng dụng từ chối (không tính dấu cách, tab và ngắt dòng ở hai đầu: dài hơn 64 ký tự, không có gì nhìn thấy được, hoặc có một ký tự điều khiển hay ký tự hướng) trước khi tạo bất kỳ khóa nào hoặc dùng bất kỳ từ khôi phục nào. Các bài kiểm thử tự động kiểm tra rằng mã hóa tệp bị từ chối trong lõi của ứng dụng khi đang bị khóa, bất kể các màn hình gửi gì, rằng văn bản không bao giờ bị khóa, và rằng Mac và Windows không bao giờ bị khóa. Trên iPhone và iPad, các bài kiểm thử kiểm tra rằng một bản ghi đã qua kiểm tra của App Store về lần tải xuống đầu tiên trước 3.0.0 được tính là giao dịch mua. Các bài kiểm thử cũng kiểm tra rằng mã hóa tệp chỉ bị khóa lại khi có câu trả lời rõ ràng của chính cửa hàng (trên Android chỉ khi Google Play trả lời và giao dịch mua không có trong danh sách; không bao giờ khi có lỗi, khi ngoại tuyến hoặc khi câu trả lời không rõ ràng), và rằng một giao dịch mua chỉ được xác nhận sau khi Google Play báo là đã thanh toán. Các bài kiểm thử khác kiểm tra rằng giao dịch mua đã lưu và bản sao được niêm phong của nó luôn được ghi cùng nhau. Một khóa tạm thời không đọc được không bao giờ khóa thứ gì. Nếu khóa bị mất hoặc giao dịch mua đã lưu bị thay đổi bên ngoài ứng dụng, mã hóa tệp sẽ chờ câu trả lời của cửa hàng. Các bài kiểm thử khác kiểm tra rằng mọi giao dịch mua trên Android đều được kiểm tra với chữ ký của Google Play trước khi được tính hoặc được xác nhận. Giao dịch mua không qua được bước kiểm tra này không bao giờ bật mã hóa tệp, và cũng không bao giờ tắt lại mã hóa tệp. Trên iPhone và iPad, bước kiểm tra là của chính StoreKit; các bài kiểm thử bao quát cách lõi của ứng dụng áp dụng câu trả lời của StoreKit, không bao quát mã Swift đọc câu trả lời đó. Mỗi nguyên tắc còn lại được kiểm tra trong mục mô tả nguyên tắc đó.

</details>

---

## 2. Khóa từ các từ khôi phục

**Tóm tắt.** Danh tính của một người là một bí mật gồm 32 byte ngẫu nhiên. 24 từ khôi phục chính là bí mật đó được viết thành chữ, nên chúng mang lại mọi khóa. v3 bổ sung hai khóa mới được tạo từ cùng bí mật đó, và từ nay tạo hai khóa cổ điển từ bí mật thông qua các nhãn riêng thay vì dùng chính bí mật làm khóa. Không ai cần sao lưu mới. Tên công khai của danh tính (DID của nó) và mã liên hệ của nó thay đổi một lần, trong v3.

### 2.1 Hạt giống

Một danh tính là một hạt giống 32 byte được lấy từ nguồn ngẫu nhiên an toàn của hệ điều hành khi danh tính được tạo. 24 từ khôi phục là hạt giống đó được viết bằng danh sách từ tiếng Anh của BIP-39 (một danh sách tiêu chuẩn đã công bố gồm 2.048 từ): các từ biểu diễn chính hạt giống, kèm tổng kiểm (checksum) của BIP-39, nên khôi phục từ các từ sẽ cho lại đúng 32 byte đó.

Hạt giống không bao giờ được lưu ở dạng rõ. Trên thiết bị, hạt giống chỉ được giữ bên trong blob danh tính, được niêm phong dưới mật khẩu của người dùng (mục 5). Trong khi ứng dụng đang mở khóa, hạt giống được giữ trong vùng bộ nhớ được khóa và bảo vệ (do thư viện libsodium cung cấp) và bị xóa sạch khi ứng dụng khóa lại.

### 2.2 Những gì được tạo từ hạt giống

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Mọi khóa được tạo từ hạt giống, và hạt giống chính là 24 từ khôi phục</title>
<defs><marker id="k-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#94a3b8"/></marker></defs>
<g fill="none" stroke="#94a3b8" stroke-width="2">
<rect x="10" y="10" width="200" height="40" rx="10"/>
<path d="M110 50V98" marker-end="url(#k-arrow)"/>
<rect x="10" y="100" width="200" height="40" rx="10"/>
<path d="M110 140V440"/>
<path d="M110 176H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="160" width="300" height="32" rx="8"/>
<path d="M110 220H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="204" width="300" height="32" rx="8"/>
<path d="M110 264H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="248" width="300" height="32" rx="8"/>
<path d="M110 308H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="292" width="300" height="32" rx="8"/>
<path d="M110 352H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="336" width="300" height="32" rx="8"/>
<path d="M110 396H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="380" width="300" height="32" rx="8"/>
<path d="M110 440H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="424" width="300" height="32" rx="8"/>
<path d="M770 176H790V486H772" marker-end="url(#k-arrow)"/>
<path d="M770 264H790"/>
<rect x="470" y="470" width="300" height="32" rx="8"/>
</g><g font-size="14" fill="#334155">
<text x="110" y="35" text-anchor="middle">24 từ khôi phục</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: cùng 32 byte đó</text>
<text x="110" y="125" text-anchor="middle">Hạt giống (32 byte)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Cặp khóa X25519 (đổi trong v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Khóa ký Ed25519 (đổi trong v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Cặp khóa ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Cặp khóa ML-KEM-1024 (mới trong v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Cặp khóa ML-DSA-87 (mới trong v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge contact-store v1</text>
<text x="480" y="401">Khóa kho liên hệ</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, nhãn: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Tên tệp kho liên hệ</text>
<text x="480" y="491">DID (tên công khai của danh tính)</text>
</g></svg>
</figure>

| Khóa | Cách tạo | Có từ | Thay đổi trong v3? |
|---|---|---|---|
| **Cặp khóa X25519** | HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge v3 x25519 secret`) ra 32 byte, dùng làm bí mật X25519 (thư viện X25519 kẹp (clamp) giá trị này, như RFC 7748 quy định). Trước v3: chính hạt giống là bí mật X25519 | **v3** | Đã đổi |
| **Khóa ký Ed25519** | HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge v3 ed25519 seed`) ra 32 byte, dùng làm khóa bí mật Ed25519 (RFC 8032). Trước v3: chính hạt giống là khóa bí mật Ed25519 | **v3** | Đã đổi |
| Cặp khóa ML-KEM-768 | HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge ml-kem-768 seed`) ra 64 byte, dùng làm hạt giống FIPS 203 (d, rồi z) | bản phát hành đầu tiên | Không |
| DID | `did:forge:z` + base58 (bảng chữ cái Bitcoin) của 1.218 byte (0x12 0x01, khóa công khai X25519, khóa công khai ML-KEM-768) | bản phát hành đầu tiên | Cùng cấu trúc; đổi một lần trong v3, vì khóa công khai X25519 trong đó là khóa mới |
| Khóa kho liên hệ | HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge contact-store v1`) ra 32 byte | 0.4.x | Không |
| Tên tệp kho liên hệ | 8 byte của HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge contact-store id v1`) | 0.4.x | Không |
| **Cặp khóa ML-KEM-1024** | HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge v3 ml-kem-1024 seed`) ra 64 byte, dùng làm hạt giống FIPS 203 (d, rồi z) | **v3** | Mới |
| **Cặp khóa ML-DSA-87** | HKDF-SHA256 (không muối, hạt giống, nhãn `doughnut-forge v3 ml-dsa-87 seed`) ra 32 byte, dùng làm hạt giống FIPS 204 (ξ) | **v3** | Mới |

DID (định danh phi tập trung) là tên công khai của danh tính: một chuỗi mà ai cũng có thể giữ, chỉ ra hai trong số các khóa công khai của người đó (X25519 và ML-KEM-768). Một cặp khóa gồm một khóa riêng, được giữ bí mật, và khóa công khai tương ứng, có thể chia sẻ.

### 2.3 Điều này có nghĩa là gì

- **Những gì giữ nguyên.** Khóa ML-KEM-768, khóa kho liên hệ và tên tệp kho liên hệ giống hệt từng byte với những gì mọi phiên bản đã phát hành có các giá trị này tạo ra.
- **Không khóa nào mà v3 công bố hoặc dùng cho tệp mới là chính hạt giống.** Trước v3, chính hạt giống là bí mật X25519 và khóa bí mật Ed25519. Trong v3, mọi khóa được tạo từ hạt giống thông qua HKDF với một nhãn riêng. Mục 8 giải thích lý do (“Một điểm yếu được phát hiện và sửa trước khi phát hành”).
- **Không ai phải sao lưu lại.** Các khóa X25519, Ed25519, ML-KEM-1024 và ML-DSA-87 mới đến từ cùng hạt giống đó thông qua các nhãn riêng, nên những từ khôi phục mà mọi người đã có sẽ khôi phục được các khóa này.
- **Mỗi nhãn mới chỉ dùng một lần.** Mỗi nhãn mới xuất hiện đúng một lần trong ứng dụng và khác với mọi nhãn khác.
- **Cố định mãi mãi.** Bốn nhãn mới, dạng hạt giống ML-KEM 64 byte và dạng hạt giống ML-DSA 32 byte không thể thay đổi sau khi v3 phát hành, vì thay đổi chúng sẽ làm thay đổi khóa của mọi danh tính.
- **DID và mã liên hệ thay đổi một lần.** Một DID vẫn chỉ chỉ ra một khóa công khai X25519 và khóa công khai ML-KEM-768, theo cùng cấu trúc. Trong v3, khóa công khai X25519 trong DID là khóa mới, được tạo qua HKDF, còn khóa ML-KEM-768 không đổi, nên DID của mọi danh tính, và cùng với nó là mã liên hệ, thay đổi một lần, trong v3. Ở lần mở khóa đầu tiên trong v3, danh tính đã lưu được ghi lại để mang DID mới (mục 5.3). Các khóa ML-KEM-1024 và ML-DSA-87 đi kèm trên thẻ liên hệ v2 (mục 6), không nằm trong DID.
- **Tệp cũ vẫn mở được.** Các tệp tạo trước v3 được niêm phong cho khóa X25519 cũ. Ứng dụng vẫn tạo khóa cũ từ hạt giống (chính hạt giống, dùng làm bí mật X25519), chỉ trong bộ nhớ, để mở các tệp được niêm phong cho khóa đó (tệp tạo trước v3, và tệp mới từ những người vẫn còn giữ thẻ cũ) và để nhận ra DID cũ, rồi bỏ khóa đó đi sau khi dùng. Khóa cũ không bao giờ được công bố: không bao giờ được đưa vào một DID, thẻ liên hệ, mã liên hệ hay tệp nào, và ứng dụng từ chối tạo thẻ hoặc mã liên hệ cho DID cũ.
- **Giới hạn.** Một DID hoặc thẻ đã chia sẻ trước v3 không thể thu hồi lại được. Đối với một danh tính có DID cũ đã được chia sẻ, bản sửa không loại bỏ được điểm yếu; chỉ từ khôi phục mới (một danh tính mới) mới loại bỏ được (mục 8).

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các danh tính thử nghiệm do các bản phát hành trước tạo ra được giữ dưới dạng tệp cố định, và các bài kiểm thử tự động kiểm tra rằng mọi khóa không thay đổi vẫn giống hệt như trước và DID cũ vẫn được nhận ra là DID của chính danh tính đó. Các khóa công khai X25519 và Ed25519 mới và DID mới được so sánh với các giá trị được tính riêng, bằng một trình tạo tự chạy HKDF thay vì thông qua mã của ứng dụng. Các bài kiểm thử khác kiểm tra rằng không giá trị được công bố nào (DID, thẻ v2, các khóa mà mã liên hệ bao gồm, một gói) có chung bất kỳ chuỗi 8 byte liên tiếp nào với hạt giống, các bí mật mới hoặc các khóa công khai cũ; rằng mã của ứng dụng chỉ dùng trực tiếp hạt giống làm khóa trong một mô-đun duy nhất, mô-đun mở và nhận ra những gì được tạo trước v3; và các bài kiểm thử này mô phỏng cuộc tấn công mô tả ở mục 8: từ một DID cũ, các hạt giống ứng viên tìm ra hạt giống thật, và từ một DID mới, không ứng viên nào tìm ra. Hai khóa hậu lượng tử mới được ghim vào các giá trị kỳ vọng cố định. Một bản triển khai ML-KEM và ML-DSA thứ hai, độc lập (chỉ dùng để kiểm thử, không bao giờ có trong ứng dụng) tự tạo các khóa mới từ cùng các hạt giống, và phải ra các khóa giống hệt. Một bài kiểm thử cũng đọc mã của ứng dụng để kiểm tra rằng mỗi nhãn mới được dùng đúng một lần và khác với mọi nhãn khác.

</details>

---

## 3. Thuật toán, và lý do chọn từng thuật toán

**Tóm tắt.** Tệp được khóa bằng AES-256, thuật toán mã hóa hiện đại được dùng rộng rãi nhất. Khóa của mỗi tệp được bảo vệ hai lần, một lần bằng một phương pháp đã được tin dùng từ lâu và một lần bằng một phương pháp mới hơn được thiết kế để chống lại máy tính lượng tử trong tương lai, và mọi tệp được ký theo cùng hai cách đó. Mật khẩu được kéo giãn bằng một hàm khiến mỗi lần đoán đều tốn thời gian và bộ nhớ. Tên chính xác nằm trong bảng dưới đây.

| Công việc | Thuật toán | Tham số |
|---|---|---|
| Mã hóa nội dung, siêu dữ liệu, ô khóa, phần đuôi (trailer) và danh tính | AES-256-GCM | khóa 256 bit, nonce 96 bit, tag 128 bit |
| Trao đổi khóa với một người nhận | X25519 + ML-KEM-1024 (ML-KEM-768 cho các liên hệ được biết qua thẻ cũ) | ML-KEM-1024: NIST hạng 5 (ML-KEM-768: hạng 3); X25519 khoảng 128 bit cổ điển |
| Chữ ký trên tệp và thẻ | Ed25519 + ML-DSA-87, bắt buộc cả hai | NIST hạng 5 cho ML-DSA-87 |
| Từ mật khẩu ra khóa | Argon2id | 256 MiB, 3 lượt, 1 luồng (danh tính mới, và mọi danh tính sau lần mở khóa đầu tiên trong 3.0.0) |
| Dẫn xuất và gắn nhãn khóa | HKDF-SHA256 | RFC 5869 |
| Băm | SHA-512 (giá trị băm phần đầu, bản kê nội dung), SHA-256 (bên trong HKDF, ràng buộc ô, mã liên hệ) | |

Các hạng bảo mật của NIST đi từ 1 đến 5; hạng 5 là cao nhất, có độ mạnh tương đương AES-256.

### 3.1 AES-256-GCM

AES-GCM là thuật toán mã hóa loại này được triển khai rộng rãi nhất, chạy nhanh trên mọi nền tảng mà ứng dụng chạy, và tự kiểm tra đầu ra của chính nó: mọi thông điệp đã mã hóa đều mang một tag 16 byte, và bất kỳ thay đổi nào đối với các byte đã mã hóa hoặc đối với dữ liệu bổ sung được gắn với chúng (dữ liệu liên kết) đều khiến việc giải mã thất bại. Khóa 256 bit để lại một biên an toàn rộng, kể cả trước một máy tính lượng tử chạy thuật toán tìm kiếm của Grover, cuộc tấn công lượng tử tốt nhất được biết đến đối với các thuật toán mã hóa như AES.

AES-GCM có hai điểm yếu đã biết, và v3 khép lại cả hai ngay từ thiết kế:

- **Nonce bị lặp lại là chí mạng.** Nonce là một “số chỉ dùng một lần”: một giá trị không bao giờ được lặp lại dưới cùng một khóa. Trong v3, mọi khóa dùng nonce cố định chỉ mã hóa đúng một thông điệp (mỗi ô khóa, siêu dữ liệu và phần đuôi); blob danh tính dùng một nonce ngẫu nhiên mới và một muối mới mỗi lần bọc; kho liên hệ dùng một nonce ngẫu nhiên 96 bit mới mỗi lần lưu dưới một khóa dài hạn duy nhất, khi đó khả năng lặp lại là không đáng kể với số lần lưu mà một người thực hiện; và khóa khối dùng một bộ đếm 64 bit từ chối quay vòng về đầu (mục 4.6).
- **AES-GCM không cam kết với khóa của nó.** Có thể dựng một bản mã giải mã được dưới hai khóa khác nhau. v3 lưu một cam kết đối với khóa của tệp trong phần đầu, bên trong phần được ký, và trình đọc kiểm tra cam kết đó trước khi tin bất cứ thứ gì đã giải mã (mục 4.5).

### 3.2 X25519 + ML-KEM-1024 (và ML-KEM-768)

Bản sao khóa của tệp dành cho mỗi người nhận được bảo vệ cùng lúc bằng hai lần trao đổi khóa: X25519 (Diffie-Hellman trên đường cong elliptic, được nghiên cứu kỹ và triển khai rộng rãi) và ML-KEM (cơ chế đóng gói khóa dựa trên lưới mà NIST đã chuẩn hóa trong FIPS 203). Hai bí mật chung được kết hợp sao cho kết quả được thiết kế để vẫn bí mật chừng nào một trong hai vẫn an toàn (mục 4.4). X25519 bảo vệ trước một lỗi có thể được phát hiện sau này trong một thuật toán hậu lượng tử còn non trẻ; ML-KEM bảo vệ trước một máy tính lượng tử trong tương lai có khả năng phá X25519. Kể từ v3, điều đó đúng vì phá được khóa X25519 của một danh tính chỉ cho ra khóa đó, vốn được tạo từ hạt giống qua HKDF, chứ không phải chính hạt giống. Điều đó không đúng với một danh tính có DID từ trước v3 đã được chia sẻ, hoặc với các tệp engine 1 có phần đầu ghi DID cũ đó: khi ấy một máy tính lượng tử có thể khôi phục hạt giống, và cùng với nó là các khóa ML-KEM (mục 8, “Một điểm yếu được phát hiện và sửa trước khi phát hành”).

v3 dùng **ML-KEM-1024** (NIST hạng bảo mật 5, bộ tham số được nêu trong bộ CNSA 2.0 của NSA Hoa Kỳ) cho mọi danh tính. **ML-KEM-768** (hạng 3) chỉ còn được dùng trong một trường hợp: gửi cho một liên hệ mà ứng dụng chỉ biết qua một thẻ cũ (v1), vì ứng dụng không có khóa ML-KEM-1024 của liên hệ đó. Khóa ML-KEM-768 của liên hệ đó lấy từ DID của họ. Khi họ chia sẻ một thẻ v2, “Cập nhật thẻ liên hệ” thay liên hệ cũ bằng thẻ đó, giữ nguyên tên của liên hệ, và sau đó các tệp gửi cho liên hệ đó dùng ML-KEM-1024. Nếu thay vào đó thẻ được thêm bằng “Thêm liên hệ” như một liên hệ riêng, liên hệ cũ vẫn còn, được đánh dấu “Thẻ cũ: hãy xin thẻ mới”, và các tệp gửi cho liên hệ cũ đó vẫn dùng loại ô này cho đến khi liên hệ cũ bị gỡ. Một ô loại này có một giới hạn riêng: ô được niêm phong cho khóa X25519 trong DID cũ của liên hệ, vốn chính là hạt giống của liên hệ đó được dùng trực tiếp (mục 8, “Một điểm yếu được phát hiện và sửa trước khi phát hành”). Một máy tính lượng tử đủ lớn, hoặc một cách phá Curve25519 bằng phương pháp cổ điển, có thể khôi phục hạt giống của liên hệ đó từ DID cũ và mở ô, nên đối với ô đó, cơ chế lai không mang lại sự bảo vệ nào trước kẻ tấn công như vậy, kể cả khi người gửi dùng v3. Việc cập nhật liên hệ bằng thẻ mới của họ không loại bỏ được điều này: DID cũ của họ nằm trên thẻ cũ, nên hạt giống của họ, và cùng với nó là các khóa mới của họ, vẫn bị lộ. Chỉ khi liên hệ đó tạo một danh tính mới (từ khôi phục mới) và chia sẻ thẻ của danh tính đó thì điều này mới được loại bỏ cho các tệp về sau.

### 3.3 Ed25519 + ML-DSA-87

Mọi tệp v3 và mọi thẻ liên hệ v2 đều mang hai chữ ký trên cùng một thông điệp: Ed25519 (RFC 8032) và ML-DSA-87 (FIPS 204, NIST hạng 5, bộ tham số của CNSA 2.0). ML-DSA-87 được dùng ở dạng ML-DSA thuần (giao diện bên ngoài của FIPS 204 với một chuỗi ngữ cảnh), không phải HashML-DSA. Cả hai đều phải hợp lệ; nếu một trong hai không hợp lệ, tệp hoặc thẻ bị từ chối. Vì vậy kẻ làm giả phải phá được cả một lược đồ cổ điển lẫn một lược đồ hậu lượng tử, với cùng giới hạn: đối với một danh tính có DID từ trước v3 đã được chia sẻ, một máy tính lượng tử khôi phục được hạt giống thì cũng có luôn cả hai khóa ký (mục 8).

- Chữ ký Ed25519 được kiểm tra ở chế độ nghiêm ngặt, chế độ này từ chối chữ ký viết ở dạng không chuẩn và khóa công khai có bậc nhỏ (small order: khóa yếu có thể khiến một chữ ký hợp lệ với nhiều hơn một thông điệp).
- ML-DSA-87 ký và kiểm tra với một chuỗi ngữ cảnh riêng cho mỗi mục đích sử dụng (`doughnut-forge v3 package`, `doughnut-forge card v2`), nên một chữ ký tạo cho một mục đích không thể được dùng lại cho mục đích khác.

### 3.4 Ký ML-DSA có rào chắn (hedged)

ML-DSA có thể ký theo cách tất định, hoặc theo cách “có rào chắn” (hedged), trộn 32 byte ngẫu nhiên mới vào mỗi chữ ký. v3 luôn ký có rào chắn, với các byte ngẫu nhiên lấy từ nguồn ngẫu nhiên duy nhất của ứng dụng (mục 10), không bao giờ từ bộ sinh ngẫu nhiên riêng của một thư viện. Ký có rào chắn là mặc định của FIPS 204 và khiến các cuộc tấn công gây lỗi và tấn công kênh phụ vào việc ký khó hơn. Việc ký Ed25519 là tất định, như RFC 8032 định nghĩa.

### 3.5 Argon2id

Mật khẩu bảo vệ danh tính được kéo giãn bằng Argon2id (RFC 9106), biến thể được khuyến nghị của Argon2, hàm tốn nhiều bộ nhớ đã thắng cuộc thi Password Hashing Competition. Tốn nhiều bộ nhớ nghĩa là mỗi lần đoán mật khẩu cần một vùng bộ nhớ lớn, điều này hạn chế mức độ mà phần cứng chuyên dụng có thể đoán nhanh hơn. Danh tính mới, và mọi danh tính sau lần mở khóa đầu tiên trong 3.0.0, dùng **256 MiB bộ nhớ, 3 lượt và 1 luồng**, với một muối 16 byte mới (một giá trị ngẫu nhiên khiến khóa của mỗi danh tính được lưu khác nhau, kể cả với cùng một mật khẩu) và đầu ra 32 byte (mục 5). Thiết lập này được chọn vì độ mạnh hơn là tốc độ, và đã được đo trên Mac, trình giả lập Android, một chiếc Pixel 6a và iOS Simulator (mục 9.6).

### 3.6 SHA-256, SHA-512 và HKDF

Hàm băm biến bất kỳ dữ liệu đầu vào nào thành một dấu vân tay ngắn, có độ dài cố định; thay đổi bất kỳ byte đầu vào nào cũng làm dấu vân tay thay đổi hoàn toàn.

- **HKDF-SHA256** biến một bí mật thành nhiều khóa độc lập, mỗi khóa gắn với nhãn riêng của nó. v3 dùng HKDF-SHA256 cho các khóa danh tính mới, các khóa con của tệp, cam kết và khóa bọc của mỗi ô.
- **SHA-512** băm toàn bộ phần đầu (`H_hdr`) và chuỗi các khối đã mã hóa (bản kê `T`); các chữ ký ký lên hai giá trị băm này. Đầu ra 64 byte của SHA-512 cho một biên an toàn rộng trước va chạm.
- **SHA-256** băm khóa công khai ML-KEM và bản mã của người nhận bên trong ràng buộc ô, và tạo ra mã liên hệ.

### 3.7 Ghi chú về các thư viện

Mã hậu lượng tử đến từ các thư viện `ml-kem` và `ml-dsa` của RustCrypto. Cả hai đều còn non trẻ: chưa thư viện nào đạt phiên bản 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Vì lý do đó, cả hai đều được kiểm tra đối chiếu với dữ liệu kiểm thử của chính NIST và với một bản triển khai thứ hai, độc lập (libcrux) trên mọi nền tảng kiểm thử (mục 11). libcrux chỉ được dùng trong kiểm thử và không bao giờ có trong ứng dụng được phát hành.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

ML-KEM-768, ML-KEM-1024 và ML-DSA-87 được kiểm tra đối chiếu với dữ liệu kiểm thử đã công bố của NIST: việc tạo khóa, đóng gói và giải đóng gói, ký và kiểm tra chữ ký đều phải cho ra đúng kết quả của NIST. Các thuật toán này cũng được đối chiếu chéo với libcrux, một bản triển khai thứ hai, độc lập: với 3 hạt giống cố định và 200 hạt giống ngẫu nhiên mới, cả hai phải cho ra khóa, bản mã, bí mật chung và chữ ký giống hệt nhau, và mỗi bên phải chấp nhận đầu ra của bên kia. Các bài kiểm thử tự động kiểm tra rằng một chữ ký Ed25519 tạo bằng khóa công khai yếu (có bậc nhỏ), thứ mà một phép kiểm tra thông thường sẽ chấp nhận cho mọi thông điệp, bị từ chối, rằng một chữ ký ML-DSA-87 tạo mà không có chuỗi ngữ cảnh bị từ chối, và rằng hai chữ ký của cùng một thông điệp khác nhau (vì việc ký có rào chắn) trong khi cả hai đều hợp lệ.

</details>

---

## 4. Định dạng tệp v3

**Tóm tắt.** Một tệp v3 có bốn phần: một phần mở đầu ngắn, một phần đầu (header) chứa các bản sao đã khóa của khóa tệp, nội dung đã mã hóa chia thành từng mảnh, và một khối kết thúc chứa các chữ ký. Mọi phần đều gắn với mọi phần khác, nên không mảnh nào có thể bị thay đổi, di chuyển, gỡ bỏ hay mượn từ một tệp khác mà tệp không bị từ chối. Phần đầu được đệm để chỉ cho thấy một khoảng ước lượng về số người mà tệp dành cho và độ dài tên tệp. Một ngoại lệ: số người nhận chỉ được biết qua thẻ cũ thì hiển thị chính xác (mục 4.3).

Một tệp v3 (dưới đây gọi là gói) là một tệp, hoặc với một ghi chú là chính các byte đó ở dạng văn bản: Base64 tiêu chuẩn có đệm (RFC 4648), trên một dòng riêng giữa `-----BEGIN FORGE ENCLAVE-----` và `-----END FORGE ENCLAVE-----`. Dữ liệu bên trong là các byte thô của tệp, một thư mục được đóng gói thành tệp lưu trữ tar, hoặc văn bản UTF-8 của một ghi chú (mục 4.6). Gói giữ magic `VLT2` (bốn byte đánh dấu loại tệp) và phần mở rộng `.vlt2`, nên việc đăng ký loại tệp trên mọi nền tảng vẫn giữ nguyên, và ghi “engine 3” trong phần mở đầu.

```
+--------------------------------------------------------------+
| Part A  preamble      12 bytes                               |
|         "VLT2", engine 3, suite 1, header length             |
+--------------------------------------------------------------+
| Part B  header                                               |
|         file salt                                            |
|         slot count (padded)                                  |
|         key slots, one per person, plus dummies, shuffled    |
|         key commitment                                       |
|         sealed metadata (name, type, padded)                 |
+--------------------------------------------------------------+
| Part C  chunks        the content, compressed, encrypted,    |
|                       up to 1 MiB each, the last one final   |
+--------------------------------------------------------------+
| Part D  trailer       7,331 bytes: the sealed signer block   |
|                       (public keys and both signatures)      |
+--------------------------------------------------------------+
  end of file: nothing may follow
```

Các số nguyên ở dạng little-endian trừ khi được đánh dấu BE (big-endian). `||` nghĩa là nối liền.

### 4.1 Phần A: phần mở đầu (12 byte)

| Vị trí | Kích thước | Trường | Giá trị |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | độ dài của Phần B, tối đa 10 MiB |

**Suite 1** gồm: ô khóa X25519 + ML-KEM-1024 (kind 2) hoặc X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, giá trị băm phần đầu và bản kê bằng SHA-512, và chữ ký Ed25519 + ML-DSA-87. Trình đọc chỉ chấp nhận các suite mà nó biết (hiện nay là suite 1) và báo mọi suite khác là “Được tạo bằng phiên bản mới hơn”, trước khi thử bất kỳ khóa nào. Một suite sau này (ví dụ một phương thức trao đổi khóa dự phòng) có thể được thêm vào mà không cần thêm một phiên bản engine nữa.

### 4.2 Phần B: phần đầu

| Kích thước | Trường | Ghi chú |
|---|---|---|
| 32 | file_salt | ngẫu nhiên mới; muối cho mọi HKDF bên dưới |
| 2 | slot_count | một số lượng đã đệm (mục 4.3), từ 4 đến 1.024 |
| slot_count × 1.169 hoặc 1.649 | slots | đã xáo trộn; xem 4.4 |
| 32 | commitment | HKDF(khóa gói, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | độ dài của meta_ct (siêu dữ liệu đã đệm + tag 16 byte) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce gồm 12 byte 0, siêu dữ liệu đã đệm): bản mã \|\| tag 16 byte |

Siêu dữ liệu được niêm phong với toàn bộ Phần A và Phần B cho đến hết cam kết làm dữ liệu liên kết, nên một muối, ô, số lượng hoặc cam kết bị thay đổi sẽ khiến siêu dữ liệu không mở được.

Bản thân siêu dữ liệu là một đối tượng JSON UTF-8 nhỏ với các trường sau:

| Trường | Giá trị |
|---|---|
| `real_name` | tên gốc (chuỗi) |
| `original_extension` | phần mở rộng của tên (chuỗi), hoặc `null` |
| `mime_type` | một kiểu phương tiện cố định (chuỗi): `application/octet-stream` cho tệp, `application/x-tar` cho thư mục, `text/plain` cho ghi chú |
| `lucide_icon` | tên một biểu tượng (chuỗi) |
| `payload_type` | `"text"` (ghi chú), `"file"` hoặc `"directory"` (thư mục) |

Trình đọc yêu cầu các trường này (`original_extension` có thể là `null` hoặc bị lược bỏ) và bỏ qua mọi trường khác; thứ tự các trường và khoảng trắng không quan trọng. Không có ID nào được lưu: ID tiến trình mà ứng dụng dùng trong lúc làm việc là một giá trị ngẫu nhiên riêng chỉ được giữ trong bộ nhớ.

### 4.3 Đệm: số ô và siêu dữ liệu

Nếu không có đệm, phần đầu sẽ cho thấy bao nhiêu người có thể mở một gói và tên tệp dài khoảng bao nhiêu. v3 che cả hai sau các bậc cố định.

**Số ô.** Số ô được làm tròn lên 4, 8, 16, 32 hoặc 64, rồi lên bội số tiếp theo của 64, tối đa 1.024. Các ô thêm vào là ô giả: các ô kind 2 được niêm phong bằng cùng một đoạn mã cho một cặp khóa ML-KEM-1024 và X25519 dùng một lần, tạo từ nguồn ngẫu nhiên mới, mỗi ô bọc 32 byte ngẫu nhiên. Các ô giả có cùng kích thước với các ô kind 2 thật và được thiết kế để trông giống các ô thật. Sau đó trình ghi xáo trộn các ô, cả thật lẫn giả, bằng phép xáo trộn Fisher-Yates có loại bỏ những lần rút có thể làm lệch kết quả, nên mọi thứ tự đều có khả năng như nhau và vị trí của một ô không tiết lộ điều gì. Trình đọc thử lần lượt các ô cho đến khi một ô mở được; ô giả không bao giờ mở được. Trình đọc từ chối số ô không phải là một trong các số đã đệm.

**Siêu dữ liệu.** Sau JSON siêu dữ liệu là một byte 0x80 và các byte 0, cho đến kích thước nhỏ nhất trong số 512, 1.024, 2.048, ... byte vừa đủ chứa (tối đa 8 MiB). Trình đọc từ chối mọi kiểu đệm khác.

Những gì đệm không che được: byte loại ô ở dạng rõ, và các ô giả luôn là kind 2, nên số ô kind 1 cho thấy chính xác có bao nhiêu người nhận chỉ được biết qua thẻ cũ (nhưng không cho biết là ai). Xem mục 8.3.

### 4.4 Ô khóa

Mỗi người nhận, và cả người gửi, có một ô chứa khóa gói (còn gọi là DEK, khóa mã hóa dữ liệu: 32 byte ngẫu nhiên) được bọc cho họ. Một người được liệt kê hai lần chỉ có một ô.

| Kích thước | Trường |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | khóa công khai X25519 tạm thời (mới cho mỗi ô) |
| 1.088 (kind 1) hoặc 1.568 (kind 2) | bản mã ML-KEM |
| 48 | khóa gói đã bọc: 32 byte + tag 16 byte |

Một ô dài 1.169 byte (kind 1) hoặc 1.649 byte (kind 2). Ô của chính người gửi luôn là kind 2. Kind 1 chỉ được dùng cho một liên hệ mà ứng dụng chỉ biết qua một thẻ cũ (v1), và được niêm phong cho các khóa X25519 và ML-KEM-768 trong DID cũ của liên hệ đó; trước một người có DID cũ đó và có trong tay một máy tính lượng tử hoặc một cách phá Curve25519 bằng phương pháp cổ điển, ô kind 1 không mang lại sự bảo vệ nào (mục 3.2). “Tạm thời” (ephemeral) nghĩa là được tạo mới cho đúng một lần dùng này rồi bị bỏ đi.

**Bộ kết hợp.** Với mỗi ô:

```
x_ss     = X25519(ephemeral secret, recipient X25519 public key)    refused if all zero
k_ss     = ML-KEM.Encaps(recipient ML-KEM public key, m)            m: 32 fresh random bytes
wrap_key = HKDF-SHA256(
             salt = file_salt,
             ikm  = k_ss || x_ss,
             info = "doughnut-forge v3 slot" || kind
                    || ephemeral X25519 public key || recipient X25519 public key
                    || SHA-256(recipient ML-KEM public key) || SHA-256(ML-KEM ciphertext))
           to 32 bytes
wrapped  = AES-256-GCM(wrap_key, 12 zero bytes, package key,
                       AAD = "VLT2" || engine (u16) || suite (u16) || file_salt || kind (1 byte))
```

`kind` là một byte đơn trong cả info lẫn AAD. `"VLT2" || engine || suite` trong AAD là chính 8 byte mở đầu phần mở đầu (mục 4.1).

- Thiết kế được mô phỏng theo X-Wing và bộ kết hợp lai tổng quát của IETF, nhưng không phải là một trong hai (bộ kết hợp riêng của nó là HKDF-SHA256, nên các bằng chứng toán học về bảo mật của hai thiết kế đó không áp dụng trực tiếp): khóa bọc phụ thuộc vào cả hai bí mật chung và được gắn với cả hai khóa công khai X25519, khóa công khai ML-KEM và bản mã của nó, nên được thiết kế để vẫn bí mật nếu X25519 hoặc ML-KEM vẫn an toàn.
- Kết quả X25519 toàn số 0 (bậc thấp) bị từ chối, khi niêm phong và khi mở.
- Khóa công khai ML-KEM của người nhận phải vượt qua bước kiểm tra đầu vào của FIPS 203 trước khi bất cứ thứ gì được niêm phong cho khóa đó.
- Một nonce cố định bằng 0 là an toàn ở đây vì mỗi khóa bọc chỉ mã hóa đúng một thông điệp.
- Muối của tệp trong HKDF và trong dữ liệu liên kết gắn ô với gói này: một ô được sao chép sang gói khác sẽ không mở được.

### 4.5 Khóa gói và cam kết khóa

Bản thân khóa gói không bao giờ mã hóa thứ gì. Bốn giá trị được tạo từ khóa gói, mỗi giá trị bằng HKDF-SHA256 (salt = file_salt, đầu vào = khóa gói) với nhãn riêng:

| Nhãn | Kích thước | Công dụng |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | cam kết khóa, lưu trong phần đầu |
| `doughnut-forge v3 meta` | 32 | K_meta: niêm phong siêu dữ liệu (một thông điệp, nonce 0) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: niêm phong mọi khối (nonce theo bộ đếm) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: niêm phong khối người ký (một thông điệp, nonce 0) |

**Vì sao cần cam kết.** Nếu không có cam kết, một người gửi có thể dựng một gói mà các ô của nó cho những người nhận khác nhau các khóa gói khác nhau, để mỗi người thấy một nội dung khác nhau dưới cùng các chữ ký. Trình đọc so sánh cam kết đã lưu với cam kết mà nó tính từ khóa vừa mở được, trong thời gian hằng định (mất cùng một khoảng thời gian bất kể các byte là gì, nên thời gian không tiết lộ điều gì), trước khi mở bất cứ thứ gì khác; nếu không khớp, gói bị từ chối. Cam kết nằm bên trong phần đầu được băm và được ký.

Ngoài các bản sao đã khóa của khóa gói trong các ô khóa, cam kết là giá trị duy nhất trong phần đầu được tính trực tiếp từ khóa gói. Lưu cam kết là an toàn: HKDF là một chiều, nhãn của cam kết giữ nó tách biệt khỏi mọi khóa được tạo từ cùng khóa gói, và khóa gói là mới cho mỗi gói. Một bài kiểm thử kiểm tra rằng các byte được lưu không có chung chuỗi 8 byte nào với khóa gói hoặc với bất kỳ khóa nào trong ba khóa con được tạo từ khóa gói (mục 11.6).

### 4.6 Phần C: các khối

Dữ liệu là các byte thô của một tệp; một thư mục được đóng gói thành tệp lưu trữ tar (định dạng GNU) với đường dẫn tương đối, kích thước, thời điểm thay đổi lần cuối và quyền của từng tệp, và trên Mac, iPhone, iPad và Android là ID người dùng và ID nhóm dạng số (bằng 0 trên Windows); hoặc văn bản UTF-8 của một ghi chú. Dữ liệu được nén bằng Zstandard (trình đọc chấp nhận mọi luồng Zstandard hợp lệ; trình ghi dùng mức −3, đa luồng), rồi được cắt thành các khối tối đa 1 MiB. Nén diễn ra trước mã hóa vì dữ liệu đã mã hóa trông ngẫu nhiên và không thể nén được sau đó; điều này có nghĩa gì đối với kích thước mà người quan sát thấy được nêu trong cảnh báo về siêu dữ liệu ở mục 8.2.

| Kích thước | Trường |
|---|---|
| 1 | flag: 0x01 = còn khối tiếp theo, 0x02 = khối cuối |
| 4 | len: độ dài bản mã, tối đa 1 MiB |
| len | bản mã |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` đếm từ 0. `chunk_count` (mục 4.7) là số khối, tính cả khối cuối. Trình ghi lấp đầy mọi khối trừ khối cuối bằng đúng 1 MiB dữ liệu đã nén; khối cuối chứa phần còn lại và có thể rỗng (khi dữ liệu đã nén là bội số chính xác của 1 MiB). Trình đọc chấp nhận mọi độ dài tối đa 1 MiB.

- Chỉ số khối, cờ khối cuối và độ dài đều nằm trong phép kiểm tra của mỗi khối, và mọi khối được gắn với đúng phần đầu đó. Một khối bị đảo thứ tự, một khối bị gắn cờ sai là khối cuối, một độ dài bị thay đổi hoặc một khối được chuyển từ gói khác sang sẽ không mở được.
- Chỉ số là một bộ đếm 64 bit với phép tăng có kiểm tra: bộ đếm từ chối quay vòng về đầu thay vì dùng lại một nonce.
- Khối cuối luôn mang cờ khối cuối (khối này có thể rỗng). Trình đọc từ chối mọi giá trị cờ khác, một khối nằm sau khối cuối, một độ dài vượt quá 1 MiB (trước khi đọc khối đó), và một gói kết thúc trước khối cuối. Vì vậy một gói bị cắt tại bất kỳ ranh giới khối nào đều bị từ chối.

### 4.7 Phần D: phần đuôi và chữ ký (7.331 byte)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Các chữ ký bao trùm nội dung.** M bao gồm giá trị băm phần đầu (tức là mọi ô, cam kết và siêu dữ liệu đã niêm phong), bản kê của mọi khối, và số khối. Mọi người nhận đều biết khóa gói, nên một người nhận có thể dựng lại các khối; nhưng nếu không có các khóa riêng của người gửi, họ không thể tạo ra chữ ký hợp lệ. (Trong engine 2, chữ ký chỉ bao trùm phần đầu.)
- **Cả hai chữ ký đều phải hợp lệ.** Ed25519 được kiểm tra ở chế độ nghiêm ngặt; ML-DSA-87 với ngữ cảnh của nó.
- **Chỉ người nhận thấy được ai đã ký.** Khối người ký được niêm phong bằng một khóa tạo từ khóa gói, nên các khóa công khai của người gửi bị ẩn khỏi bất kỳ ai không mở được gói.
- **Không gì được phép đứng sau phần đuôi.** Bất kỳ byte nào sau phần đuôi đều khiến gói bị từ chối.

### 4.8 Thứ tự kiểm tra của trình đọc

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Thứ tự ứng dụng kiểm tra một tệp v3 trước khi giữ lại bất cứ thứ gì từ tệp đó</title>
<defs><marker id="r-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#94a3b8"/></marker></defs>
<g fill="none" stroke="#94a3b8" stroke-width="2">
<rect x="190" y="10" width="480" height="44" rx="8"/>
<path d="M430 54V66" marker-end="url(#r-arrow)"/>
<rect x="190" y="68" width="480" height="44" rx="8"/>
<path d="M430 112V124" marker-end="url(#r-arrow)"/>
<rect x="190" y="126" width="480" height="44" rx="8"/>
<path d="M430 170V182" marker-end="url(#r-arrow)"/>
<rect x="190" y="184" width="480" height="44" rx="8"/>
<path d="M430 228V240" marker-end="url(#r-arrow)"/>
<rect x="190" y="242" width="480" height="44" rx="8"/>
<path d="M430 286V298" marker-end="url(#r-arrow)"/>
<rect x="190" y="300" width="480" height="44" rx="8"/>
<path d="M430 344V356" marker-end="url(#r-arrow)"/>
<rect x="190" y="358" width="480" height="44" rx="8"/>
<path d="M430 402V414" marker-end="url(#r-arrow)"/>
<rect x="190" y="416" width="480" height="44" rx="8"/>
<path d="M430 460V472" marker-end="url(#r-arrow)"/>
<rect x="190" y="474" width="480" height="44" rx="8"/>
<path d="M430 518V530" marker-end="url(#r-arrow)"/>
<rect x="190" y="532" width="480" height="44" rx="8"/>
<path d="M190 90H172" marker-end="url(#r-arrow)"/>
<rect x="10" y="68" width="160" height="44" rx="8"/>
<path d="M190 206H172" marker-end="url(#r-arrow)"/>
<rect x="10" y="184" width="160" height="44" rx="8"/>
<path d="M670 148H700"/>
<path d="M670 264H700"/>
<path d="M670 322H700"/>
<path d="M670 380H700"/>
<path d="M670 438H700"/>
<path d="M670 496H700"/>
<path d="M700 148V496"/>
<path d="M700 322H718" marker-end="url(#r-arrow)"/>
<rect x="720" y="278" width="170" height="88" rx="8"/>
</g><g font-size="13" fill="#334155">
<text x="200" y="37">1. Đọc magic và engine</text>
<text x="200" y="95">2. Suite đã biết? Phần đầu tối đa 10 MiB?</text>
<text x="200" y="145">3. Tách chính xác phần đầu: số ô đã đệm, độ dài ô chính xác,</text>
<text x="200" y="161">siêu dữ liệu kết thúc tại header_len</text>
<text x="200" y="211">4. Thử các ô bằng danh tính của người dùng đến khi một ô mở</text>
<text x="200" y="269">5. Kiểm tra cam kết khóa, trong thời gian hằng định</text>
<text x="200" y="327">6. Tạo khóa con; mở siêu dữ liệu; kiểm tra phần đệm</text>
<text x="200" y="385">7. Mở từng khối vào đầu ra tạm thời, chưa đặt tên cuối cùng</text>
<text x="200" y="435">8. Yêu cầu khối cuối, phần đuôi 7.331 byte,</text>
<text x="200" y="451">rồi đến hết tệp</text>
<text x="200" y="501">9. Mở phần đuôi; cả hai chữ ký phải hợp lệ</text>
<text x="200" y="559">10. Chỉ đến lúc này mới đặt tên đầu ra, rồi quyết định cách hiện người gửi</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite lạ</text>
<text x="20" y="87">Được tạo bằng</text>
<text x="20" y="103">phiên bản mới hơn</text>
<text x="10" y="178" font-size="12" fill="#64748b">không ô nào mở</text>
<text x="20" y="203">Không thể mở</text>
<text x="20" y="219">tệp này</text>
<text x="720" y="270" font-size="12" fill="#64748b">bất kỳ lỗi nào</text>
<text x="730" y="302">Bị từ chối: đầu ra</text>
<text x="730" y="320">tạm thời bị xóa,</text>
<text x="730" y="338">không giữ gì</text>
</g></svg>
</figure>

1. Đọc magic và engine; chuyển engine 3 cho trình đọc v3.
2. Kiểm tra suite là suite đã biết (nếu không, “Được tạo bằng phiên bản mới hơn”), và header_len tối đa 10 MiB.
3. Đọc toàn bộ phần đầu và tách chính xác: số ô phải là một số đã đệm; kind của mỗi ô phải là 1 hoặc 2 và độ dài của ô phải chính xác; siêu dữ liệu đã niêm phong phải kết thúc đúng tại header_len.
4. Thử lần lượt các ô bằng danh tính của người dùng, trước tiên với khóa X25519 v3 của danh tính, rồi với khóa từ trước v3 của danh tính (chỉ trong bộ nhớ), dừng ở ô đầu tiên mở được. Ô đó cho ra khóa gói; nếu không ô nào mở được, gói bị từ chối (“Không thể mở tệp này”).
5. Kiểm tra cam kết khóa, trong thời gian hằng định. Nếu không khớp, gói bị từ chối.
6. Tạo các khóa con. Mở siêu dữ liệu với dữ liệu liên kết của nó; kiểm tra chính xác phần đệm.
7. Truyền luồng các khối, kiểm tra cờ, độ dài và tag của từng khối, vào một tệp hoặc thư mục **tạm thời** tên `.forge-partial-…` trong thư mục đích trên Mac và Windows (bị ẩn trên Mac nhờ dấu chấm ở đầu; hiển thị trong Windows Explorer trong lúc mở), hoặc bên trong thư mục riêng tư của chính ứng dụng trên iPhone, iPad và Android, thư mục mà ứng dụng không hiển thị hay nêu tên. Riêng một ghi chú thì được mở trong bộ nhớ.
8. Sau dữ liệu, đọc và kiểm tra mọi khối còn lại; yêu cầu có khối cuối; đọc phần đuôi 7.331 byte; yêu cầu tệp kết thúc ngay sau đó.
9. Mở phần đuôi và kiểm tra cả hai chữ ký.
10. Chỉ đến lúc này mới đặt tên cho đầu ra (hoặc trả về văn bản của ghi chú), rồi quyết định cách hiển thị người gửi (mục 7).

Bất kỳ lỗi nào ở bất kỳ bước nào cũng xóa đầu ra tạm thời; không có gì được giữ lại. Một ngoại lệ, được chọn có chủ ý, là một thư mục mà người dùng dừng việc mở giữa chừng (mục 7.4). Thoát ứng dụng theo cách bình thường trên Mac hoặc Windows trong lúc một tệp đang được mở cũng xóa đầu ra tạm thời. Trên iPhone, iPad và Android, việc đóng ứng dụng từ trình chuyển đổi ứng dụng, hoặc việc hệ thống kết thúc ứng dụng ở chế độ nền, sẽ kết thúc ứng dụng ngay lập tức; khi đó đầu ra tạm thời nằm lại trong thư mục riêng tư của chính ứng dụng cho đến lần khởi động tiếp theo của ứng dụng, lúc thư mục này được làm trống.

Trên Mac và Windows, nếu chính ứng dụng bị dừng trong lúc mở (do bị sập hoặc bị buộc thoát), một tệp hoặc thư mục tạm thời tên `.forge-partial-…` (bị ẩn trên Mac, hiển thị trên Windows) có thể bị để lại trong thư mục đích, chứa phần đã được giải mã, trước khi các chữ ký được kiểm tra. Trước khi tạo đầu ra tạm thời, ứng dụng lưu một bản ghi nhỏ về đầu ra đó trong thư mục dữ liệu riêng của ứng dụng: thư mục đích, tên tạm thời, đó là tệp hay thư mục và, trên Mac, quyền truy cập mà hệ thống đã cấp cho thư mục đó. Bản ghi không chứa bí mật nào và không chứa tên của thứ đang được mở; nếu không lưu được bản ghi, sẽ không có gì được mở. Khi công việc kết thúc theo bất kỳ cách nào, hoặc khi ứng dụng thoát bình thường, bản ghi bị xóa cùng với đầu ra tạm thời. Ở lần khởi động tiếp theo, ứng dụng, ở chế độ nền và không cần mở khóa danh tính, xóa từng đầu ra tạm thời được ghi lại bởi một lần chạy trước đó đã kết thúc, rồi xóa bản ghi tương ứng; các công việc mới chỉ ghi bản ghi vào thư mục của chính lần chạy của chúng, nên việc dọn dẹp này không bao giờ đụng đến chúng. Ứng dụng chỉ xóa những gì một bản ghi nêu tên, bên trong thư mục được ghi lại, không bao giờ thông qua một liên kết; một mục `.forge-partial-…` không có bản ghi (ví dụ do một phiên bản cũ hơn để lại) sẽ được để nguyên. Nếu không truy cập được thư mục (ổ đĩa đã bị tháo ra, quyền truy cập bị từ chối) hoặc không xóa được mục đó, bản ghi được giữ lại và việc xóa được thử lại ở mỗi lần khởi động, và trên Mac và Windows người dùng được cho biết mục đó nằm trong thư mục nào, sau một lần mở khóa khi việc dọn dẹp lúc khởi động đã xong, ở mỗi lần khởi động cho đến khi mục đó không còn nữa; không thể tắt thông báo này. Việc mã hóa ghi lại đầu ra tạm thời của nó theo cùng cách đó; đầu ra này chỉ chứa các byte đã mã hóa, nên nó được xóa, hoặc được thử xóa lại ở lần khởi động tiếp theo, mà không có thông báo, và không bao giờ được hiển thị. Trên iPhone, iPad và Android, đầu ra tạm thời nằm trong thư mục riêng tư của chính ứng dụng, thư mục mà ứng dụng làm trống mỗi lần khởi động.

Một gói có thể giải nén ra lớn hơn rất nhiều so với kích thước của chính nó, nên khi mở, ứng dụng theo dõi chính thiết bị, chứ không phải gói. Trong khi ghi một tệp, và trước mỗi tệp bên trong một thư mục (tính theo kích thước đầy đủ của tệp, ít nhất một khối (block) của ổ đĩa), ứng dụng kiểm tra dung lượng trống tại nơi nó ghi; ứng dụng dừng với “Không đủ dung lượng” trước khi chỉ còn lại ít hơn 500 MiB hoặc 5% ổ đĩa, tùy theo giá trị nào nhỏ hơn, và xóa mọi thứ đã ghi cho gói đó. Một ghi chú được mở trong bộ nhớ: ở định dạng mới, phần đuôi và cả hai chữ ký của ghi chú được kiểm tra trước khi bất kỳ phần nào của ghi chú được giải nén, và ở mọi định dạng, ứng dụng kiểm tra bộ nhớ trống trong khi ghi chú đã giải nén lớn dần và dừng với “Không đủ bộ nhớ” trước khi ghi chú, cùng với bản sao hiển thị trên màn hình, khiến bộ nhớ còn lại ít hơn 256 MiB (trên iPhone và iPad, tính theo bộ nhớ mà iOS cho phép ứng dụng dùng); vùng bộ nhớ cũ mà ghi chú đã chiếm trước khi lớn thêm sẽ bị xóa sạch. Dung lượng trống được đọc lại sau tối đa 64 MiB được ghi, nên biên an toàn được giữ với sai lệch trong khoảng chừng đó, và biên này không tính đến trường hợp một ứng dụng khác lấp đầy ổ đĩa cùng lúc; trên thiết bị không thể báo dung lượng hoặc bộ nhớ trống, không có gì bị từ chối. Các biên này giống nhau cho mọi gói và chỉ phụ thuộc vào thiết bị: không có giới hạn nào về kích thước của một tệp, thư mục hay ghi chú, và một tệp, thư mục hay ghi chú với kích thước bất kỳ đều mở được trên thiết bị có đủ chỗ cho nó.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động kiểm tra từng byte cấu trúc của một gói so với mô tả này, và kiểm tra các quy tắc đệm, các ô giả và phép xáo trộn (trong 60.000 lần xáo trộn ba phần tử, mỗi thứ tự trong sáu thứ tự có thể có phải xuất hiện với tần suất gần như bằng nhau, trong một biên độ hẹp). Hai gói được niêm phong từ cùng một tệp không được có chung gì ngoài cấu trúc.

Các bài kiểm thử tự động khác cố ý làm hỏng các gói và yêu cầu mọi gói bị hỏng đều bị từ chối mà không giữ lại gì: chúng cắt ngắn gói tại mọi ranh giới khối, ở giữa một khối, tại phần đuôi và thiếu một byte; thêm một byte sau phần kết thúc; thử mọi giá trị khác của cờ của từng khối; thay đổi từng byte trong muối, mỗi ô, cam kết, siêu dữ liệu, độ dài, nội dung và tag của mỗi khối, và phần đuôi; đảo thứ tự các khối; chuyển một khối hoặc một ô từ gói khác sang; đưa vào một suite lạ và các độ dài được dựng có chủ đích; và dùng một số ô không phải số đã đệm. Các bài kiểm thử này cũng trộn vào một khóa thứ hai (một gói được dựng để các ô khác nhau cho ra các khóa khác nhau), để một người nhận dựng lại nội dung dưới các chữ ký của người gửi, và làm giả một khóa X25519 yếu. Mọi gói như vậy đều bị từ chối. Bộ đếm từ chối quay vòng và việc từ chối một khối quá dài trước khi đọc khối đó đều có bài kiểm thử riêng, và một bài kiểm thử đọc mã của ứng dụng để kiểm tra rằng cam kết được so sánh bằng một hàm thư viện có thời gian hằng định và không bao giờ bằng một phép so sánh thông thường.

</details>

---

## 5. Bảo vệ danh tính: blob danh tính v2

**Tóm tắt.** Trên thiết bị, bí mật của danh tính chỉ được lưu ở dạng đã mã hóa, được khóa dưới một khóa tạo từ mật khẩu của người dùng. v3 khiến mỗi lần đoán mật khẩu tốn kém hơn nhiều, và lưu các thiết lập đó cùng với danh tính để sau này có thể nâng lên nữa. Các danh tính hiện có được nâng cấp ở lần mở khóa tiếp theo, không cần thêm bước nào.

Danh tính được lưu trong tệp cài đặt của ứng dụng (`.forge-settings.dat`) dưới dạng một blob: hạt giống được niêm phong bằng AES-256-GCM dưới một khóa tạo từ mật khẩu của người dùng. DID và tên hiển thị nằm cạnh blob ở dạng rõ. Không khóa riêng hay mật khẩu nào được lưu ở dạng rõ.

### 5.1 Phiên bản 1 (mọi bản phát hành trước)

Argon2id, 19 MiB (19.456 KiB), 2 lượt, 1 luồng; một muối 16 byte ngẫu nhiên; một nonce 12 byte ngẫu nhiên; không có dữ liệu liên kết. Các thiết lập được cố định trong mã và không được lưu trong blob, nên chúng không bao giờ có thể được nâng lên.

### 5.2 Phiên bản 2 (v3)

```
"vault": {
  "v": 2,
  "kdf": { "alg": "argon2id", "ver": 19, "m_kib": 262144, "t": 3, "p": 1 },
  "salt": "<16 random bytes, standard Base64 without padding>",
  "nonce": [12 random bytes],
  "ciphertext": [the 32-byte seed sealed with AES-256-GCM, plus the 16-byte tag]
}
key = Argon2id(password, salt, m_kib, t, p)                     32 bytes
AAD = "doughnut-forge identity blob v2" || 0x00 || 0x02
      || m_kib (u32 LE) || t (u32 LE) || p (u32 LE) || DID length (u16 LE) || DID
```

- Danh tính được lưu dưới trường `master_identity` của `.forge-settings.dat`, dưới dạng một đối tượng JSON với `did`, tên hiển thị (`alias`) và `vault` (blob ở trên) nằm cạnh nhau. DID được gắn trong AAD chính là chuỗi `did` đã lưu đó, ở dạng UTF-8.
- `salt` là 16 byte ở dạng Base64 tiêu chuẩn không có đệm (dạng “B64” của PHC); Argon2 nhận 16 byte thu được sau khi giải mã Base64. `nonce` và `ciphertext` là các mảng số JSON, mỗi byte một số. Phiên bản 1 dùng cùng dạng trường, không có `v` và `kdf`.

| Thiết lập | Phiên bản 1 | Phiên bản 2 (mặc định mới) |
|---|---|---|
| Bộ nhớ | 19 MiB | 256 MiB |
| Số lượt | 2 | 3 |
| Số luồng | 1 | 1 |
| Muối | 16 byte, ngẫu nhiên | 16 byte, ngẫu nhiên, mới mỗi lần bọc |
| Gắn với | không gì cả | phiên bản, thiết lập Argon2, DID |

- **Các thiết lập đi cùng blob.** Trình đọc luôn dùng thiết lập của chính blob, nên mặc định có thể được nâng lên sau này cho các blob mới mà không cần thêm một phiên bản nữa.
- **Giới hạn.** Trình đọc chỉ chấp nhận Argon2id phiên bản 0x13 (19, như được lưu trong `ver`) với bộ nhớ từ 64 đến 512 MiB, từ 3 đến 10 lượt và từ 1 đến 8 luồng, và kiểm tra điều này trước khi làm bất kỳ việc gì. Một tệp cài đặt được dựng có chủ đích không thể hạ chi phí xuống dưới 64 MiB và 3 lượt (mức thấp hơn trong hai thiết lập được khuyến nghị của RFC 9106, thiết lập này cũng nêu 4 luồng; ứng dụng dùng 1) cũng không thể nâng chi phí lên trên 512 MiB và 10 lượt; ở mức cao nhất của khoảng đó, một chiếc điện thoại chậm hoặc ít bộ nhớ có thể mất nhiều giây, hoặc có thể bị thiếu bộ nhớ.
- **Gắn với danh tính của nó.** Dữ liệu liên kết gắn blob với phiên bản, thiết lập và DID của nó, nên không thể chuyển một blob sang danh tính khác hoặc hạ thiết lập của nó mà blob không bị lỗi khi mở.
- **Phiên bản mới hơn được báo rõ.** Một blob có phiên bản mới hơn 2 được báo là được tạo bằng phiên bản mới hơn; một blob không có phiên bản là phiên bản 1.

### 5.3 Nâng cấp ở lần mở khóa tiếp theo, không cần thêm bước nào

1. Người dùng mở khóa như thường lệ, bằng mật khẩu hoặc bằng vân tay, khuôn mặt, Face ID hoặc Touch ID khi có (các cách này trả về cùng một mật khẩu từ kho lưu trữ được bảo vệ của nền tảng; kho đó không bị thay đổi).
2. Lõi Rust tự đọc danh tính đã lưu từ tệp cài đặt; lõi bỏ qua mọi thứ do các màn hình gửi đến.
3. Ở mỗi lần mở khóa, lõi kiểm tra DID đã lưu so với hạt giống. Nếu blob là phiên bản 1, hoặc DID đã lưu không phải DID v3 của hạt giống (DID từ trước v3 của hạt giống, mục 2.3; hoặc một DID mà hạt giống không tạo ra, như trong một tệp đã bị chỉnh sửa hoặc bị hỏng), lõi bọc lại hạt giống thành phiên bản 2 gắn với DID v3 của hạt giống, với một muối và nonce mới, mở blob mới trong bộ nhớ, và kiểm tra rằng blob mới cho ra cùng hạt giống (trong thời gian hằng định). DID đã lưu được thay bằng DID v3 trong cùng lần lưu đó; DID không bao giờ được lấy từ tệp.
4. Chỉ khi đó blob mới được lưu, bằng một phép thay thế nguyên tử tệp cài đặt (tệp mới thay thế hoàn toàn tệp cũ, hoặc không có gì thay đổi), trong khi giữ khóa độc quyền (lock) của tệp cài đặt, và chỉ khi danh tính đã lưu vẫn là danh tính đã được mở.
5. Nếu có bất kỳ lỗi nào, blob đã lưu vẫn giữ nguyên và việc mở khóa vẫn thành công, với DID v3 trên màn hình; lần mở khóa tiếp theo sẽ thử lại.

Việc tạo danh tính, khôi phục danh tính từ các từ khôi phục và đặt lại mật khẩu đều tạo ra một blob phiên bản 2, do lõi tự lưu; các màn hình không bao giờ gửi danh tính đến để lưu.

Chi phí một lần là hai lần chạy Argon2 trọn vẹn thêm vào trong lần mở khóa đầu tiên đó.

### 5.4 Những gì điều này thay đổi và không thay đổi

- Một blob phiên bản 1 vẫn nằm trên thiết bị cho đến lần đầu tiên danh tính đó được mở khóa trong phiên bản mới.
- Trên Mac, iPhone và iPad, tệp cài đặt được đánh dấu để không đưa vào bản sao lưu thiết bị, và Android không cho phép sao lưu ứng dụng. Một bản sao của tệp cài đặt được tạo bằng cách khác trước khi nâng cấp vẫn chứa blob phiên bản 1.
- Argon2id làm tăng chi phí của mỗi lần đoán; Argon2id không thể cứu một mật khẩu yếu. Bất kỳ ai có tệp cài đặt đều có thể đoán mật khẩu ngoại tuyến.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động mở khóa một danh tính phiên bản 1 và kiểm tra rằng danh tính được lưu thành phiên bản 2; cố ý làm cho việc nâng cấp thất bại và kiểm tra rằng danh tính phiên bản 1 vẫn còn và việc mở khóa vẫn thành công; kiểm tra rằng việc lưu là một phép thay thế nguyên tử; và thay đổi danh tính đã lưu giữa lúc mở khóa và lúc lưu, rồi kiểm tra rằng không có gì bị ghi đè. Các tệp cài đặt có thiết lập Argon2 dưới mức sàn hoặc trên mức trần bị từ chối trước khi làm bất kỳ việc gì, và một blob có thiết lập đã bị hạ xuống sẽ không mở được. Mỗi lần bọc đều lấy một muối và nonce mới. Các thiết lập phiên bản 1 được ghim, và một danh tính phiên bản 1 cố định từ một phiên bản đã phát hành vẫn mở khóa được. Trên Mac, iPhone và iPad, các bài kiểm thử kiểm tra rằng tệp cài đặt được đánh dấu để không đưa vào bản sao lưu sau lần lưu đầu tiên, sau khi đặt lại mật khẩu và sau khi bị xóa trống. Các bài kiểm thử khác lưu một danh tính phiên bản 1 dưới một DID mà hạt giống của nó không tạo ra và kiểm tra rằng lần mở khóa ghi lại danh tính đó thành phiên bản 2 dưới DID của chính hạt giống, rằng một danh tính phiên bản 2 đã ở dưới DID của chính nó thì được để nguyên, và rằng một danh tính phiên bản 2 được lưu dưới một DID khác thì không mở khóa được.

</details>

---

## 6. Thẻ liên hệ và mã liên hệ

**Tóm tắt.** Thẻ liên hệ là một tệp nhỏ mà một người chia sẻ để người khác có thể gửi tệp cho họ. Thẻ mới mang các khóa hậu lượng tử mới và được ký hai lần. Mã liên hệ, gồm 16 ký tự để so sánh khi gặp trực tiếp hoặc qua một cuộc gọi, giờ đây bao gồm cả các khóa ký của người đó lẫn danh tính của họ, nên mã của mọi người thay đổi một lần.

Thẻ liên hệ là một tệp nhỏ (`.vltc2`). Thẻ được ký nhưng không được mã hóa: thẻ chỉ chứa một tên hiển thị và các khóa công khai. Thẻ v1 là thứ mà ứng dụng gọi là thẻ cũ; thẻ v2 là thẻ mới.

### 6.1 Thẻ v1 và mã liên hệ v1 (các bản phát hành trước)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Chữ ký bao trùm mọi byte đứng trước nó, không có nhãn, và được kiểm tra bằng phép kiểm tra Ed25519 thông thường (không phải phép kiểm tra nghiêm ngặt).

Mã liên hệ v1 là `SHA-256("doughnut-forge contact-code v1" || DID)`, 10 byte đầu tiên (80 bit), viết thành 16 ký tự Crockford base32 chia thành bốn nhóm, mỗi nhóm bốn ký tự (không có I, L, O hoặc U, để không có hai ký tự nào dễ bị nhầm với nhau).

**Giới hạn của mã v1.** Mã v1 chỉ bao gồm DID, không bao gồm khóa ký. Ai đó có thể tạo một thẻ với DID của người khác và khóa ký của chính mình, và thẻ đó sẽ hiển thị cùng một mã. Trong v3, khóa ký của một thẻ v1 không bao giờ khiến ai được ghi tên là người gửi (mục 7).

### 6.2 Thẻ v2

| Kích thước | Trường |
|---|---|
| 4 | `VLTC` |
| 1 | phiên bản 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | độ dài tên (BE) và tên UTF-8 |
| 2 + n | độ dài DID (BE) và DID |
| 32 | khóa công khai Ed25519 |
| 2.592 | khóa công khai ML-DSA-87 |
| 1.568 | khóa công khai ML-KEM-1024 |
| 64 | chữ ký Ed25519 |
| 4.627 | chữ ký ML-DSA-87 |

Một thẻ v2 có kích thước khoảng 10,6 KB.

- Cả hai chữ ký bao trùm `"doughnut-forge contact card v2" || 0x00 ||` mọi byte từ magic đến hết khóa ML-KEM-1024. Ed25519 được kiểm tra ở chế độ nghiêm ngặt; ML-DSA-87 dùng ngữ cảnh `doughnut-forge card v2` và ký có rào chắn. Cả hai đều phải hợp lệ.
- Việc đọc thẻ từ chối: mọi phiên bản khác 2, mọi suite khác 1; thẻ bị cắt cụt hoặc có byte thừa phía sau; một trong hai chữ ký không hợp lệ; một DID không phân tích được; một khóa ML-KEM-1024 không qua được bước kiểm tra đầu vào của FIPS 203.
- Khóa ML-KEM-1024 được các chữ ký bao trùm: một khóa bị thay đổi sẽ làm các chữ ký không hợp lệ.
- Ứng dụng chỉ tạo thẻ v2 cho danh tính của chính người dùng, ký bằng hai khóa ký của chính người dùng. Thẻ mà ứng dụng tạo cho DID của bất kỳ ai khác vẫn là v1.

**Một thẻ v2 hợp lệ cho thấy điều gì.** Rằng thẻ còn nguyên vẹn và đã được ký bằng hai khóa ký mà thẻ chứa. Thẻ không cho thấy đó là thẻ của ai: DID không bao gồm các khóa ký, nên một thẻ có DID của một người và khóa của một người khác cũng có thể hợp lệ. Mã liên hệ có mặt là vì lý do đó.

### 6.3 Mã liên hệ v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Với cả hai phiên bản mã, 80 bit đầu tiên của giá trị băm được đọc theo big-endian và chia thành 16 nhóm 5 bit, nhóm có trọng số cao nhất trước; mỗi nhóm chọn một ký tự từ `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Mã được hiển thị thành bốn nhóm bốn ký tự, cách nhau bằng dấu cách.

Mã v2 bao gồm DID và cả hai khóa ký. Một thẻ có DID của ai đó nhưng có khóa của một người khác sẽ hiển thị một mã khác. Để tạo một thẻ khác hiển thị cùng một mã, cần tìm một đầu vào thứ hai cho một SHA-256 rút gọn còn 80 bit, tốn khoảng 2^80 phép tính với máy tính cổ điển. Một phép tìm kiếm lượng tử sẽ hạ con số đó xuống khoảng 2^40, nên hiện tại mã là một công cụ hỗ trợ để so sánh thẻ, không phải một bằng chứng vững chắc trước kẻ tấn công như vậy. Khóa ML-KEM-1024 không nằm trong mã; khóa này được gắn với thẻ bằng hai chữ ký, những chữ ký có khóa được mã bao gồm.

Mã chỉ hữu ích khi hai người so sánh mã qua một kênh mà họ tin cậy (gặp trực tiếp, hoặc qua một cuộc gọi mà họ nhận ra giọng nói của nhau). Ứng dụng hiển thị mã; ứng dụng không thể so sánh mã thay họ.

### 6.4 Trong ứng dụng

- Nhập một thẻ v2 sẽ kiểm tra thẻ như trên và lưu các khóa mới thành các trường tùy chọn trong kho liên hệ đã mã hóa; định dạng tệp của kho liên hệ không thay đổi.
- Màn hình Danh tính của chính người dùng chỉ hiển thị mã v2. Một liên hệ chỉ được biết qua thẻ cũ sẽ hiển thị mã cũ của liên hệ đó kèm “Thẻ cũ: hãy xin thẻ mới”.
- Một thẻ mới mang DID của một liên hệ nhưng có khóa khác với khóa đã lưu cho liên hệ đó sẽ bị từ chối, như trong các phiên bản trước. Một liên hệ được biết qua thẻ mới không bao giờ bị chuyển trở lại thẻ cũ, bất kể thẻ đến bằng đường nào.
- Thẻ 3.0.0 của một liên hệ có DID mới. Cửa sổ “Cập nhật thẻ liên hệ”, mở từ nhãn “Thẻ cũ: hãy xin thẻ mới” trên một liên hệ chỉ được biết qua thẻ cũ, nhận một thẻ mới và thay liên hệ đó bằng thẻ này, giữ nguyên tên của liên hệ và vị trí của liên hệ trong danh sách. Cửa sổ không thể biết đó là thẻ của ai, nên sau đó cửa sổ hiển thị mã liên hệ của thẻ mới kèm hai dòng hướng dẫn so sánh mã, giống như khi thêm một thẻ. Nếu thẻ mới mang chính DID của liên hệ, cửa sổ sẽ thêm các khóa của thẻ vào liên hệ đó thay vì thay thế, và hiển thị mã liên hệ của thẻ với cùng hai dòng đó. Cửa sổ từ chối một thẻ cũ với “Thẻ cũ: hãy xin thẻ mới”. Nếu thẻ mới đã được thêm như một liên hệ riêng, cửa sổ báo: “Thẻ này đã có trong Liên hệ của bạn dưới dạng một liên hệ riêng. Hãy gỡ liên hệ này để chỉ giữ liên hệ mới.” Một thẻ mới cũng có thể được thêm bằng “Thêm liên hệ”, như một liên hệ riêng.
- Cửa sổ “Chia sẻ thẻ liên hệ” ghi: “Người dùng phiên bản Doughnut Forge cũ hơn cần cập nhật ứng dụng trước khi có thể thêm thẻ này.”
- Thẻ v1 vẫn được nhập chính xác như trước.
- Khi một thẻ mới được thêm, màn hình thông báo sau đó hiển thị tên và mã liên hệ của liên hệ đó, yêu cầu người dùng kiểm tra mã này so với mã trên màn hình Danh tính của chính liên hệ đó, và nói rằng hãy gỡ liên hệ nếu hai mã khác nhau. Khi nhiều thẻ được thêm cùng lúc, mã của từng thẻ được hiển thị trước khi các thẻ được thêm. Thẻ cũ không hiển thị mã. Việc thêm không bao giờ bị chặn.
- Mỗi người chia sẻ thẻ của mình thêm một lần nữa, để các liên hệ của họ nhận được các khóa mới. Cho đến lúc đó, các tệp v3 của họ hiển thị “Người gửi không có trong Liên hệ của bạn, hoặc thẻ liên hệ của họ đã cũ.” Đó là vì thẻ cũ chứa khóa ký từ trước v3, khóa mà v3 không còn dùng nữa, nên họ không được ghi tên.

**Kho liên hệ.** Các liên hệ của mỗi danh tính được giữ trong một tệp, `contacts-<16 hex characters>.vlts`, có tên lấy từ khóa tên tệp kho liên hệ (mục 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Khóa kho liên hệ là khóa HKDF 32 byte ở mục 2.2.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động dựng thẻ rồi lần lượt thay đổi từng khóa và từng chữ ký, cắt ngắn thẻ, thêm byte sau phần kết thúc, đưa vào phiên bản hoặc suite sai, một DID không phân tích được và một khóa ML-KEM không qua được bước kiểm tra đầu vào của tiêu chuẩn; mọi thẻ như vậy đều bị từ chối. Các bài kiểm thử khác kiểm tra rằng cả hai chữ ký bao trùm đúng thông điệp được mô tả ở đây với ngữ cảnh của nó, rằng phép kiểm tra Ed25519 là nghiêm ngặt, và rằng việc ký ML-DSA có rào chắn. Các bài kiểm thử mã liên hệ kiểm tra định dạng của mã (bốn nhóm bốn ký tự, chỉ gồm các ký tự dễ đọc), rằng cùng một danh tính luôn cho ra cùng một mã, rằng các danh tính khác nhau cho ra các mã khác nhau, và rằng mã v2 thay đổi khi một trong hai khóa ký thay đổi. Một thẻ v2 cố định được đọc lại với tên, DID và các khóa của nó, và một thẻ v1 cố định từ một phiên bản đã phát hành vẫn nhập được.

</details>

---

## 7. Ai đã gửi: người gửi, và các giới hạn

**Tóm tắt.** Ứng dụng chỉ ghi tên một liên hệ là người gửi khi tệp được ký bằng các khóa trên thẻ mới của liên hệ đó. Nếu không, ứng dụng cho thấy người gửi là không rõ, và các tệp ở định dạng cũ hơn luôn hiển thị người gửi không rõ. Tên đó chỉ đáng tin cậy đến mức thẻ đáng tin cậy: hãy so sánh mã liên hệ.

### 7.1 Ai có thể được ghi tên là người gửi

Sau khi một gói v3 đã vượt qua mọi bước kiểm tra ở mục 4.8, kể cả cả hai chữ ký, ứng dụng quyết định cách hiển thị người gửi:

| Gói | Người ký | Hiển thị là | Màn hình ghi gì |
|---|---|---|---|
| v3 | cả hai khóa đều là của chính người dùng | chính người dùng | “Từ bạn” |
| v3 | khóa Ed25519 của chính người dùng với một khóa ML-DSA-87 khác | người gửi không rõ | “Người gửi không có trong Liên hệ của bạn, hoặc thẻ liên hệ của họ đã cũ.” và “Nếu bạn không chờ nhận mục này, hãy hỏi lại người đã gửi trước khi mở hoặc sử dụng.” |
| v3 | cả hai khóa khớp với các khóa trên thẻ v2 của một liên hệ | được ghi tên là liên hệ đó | “Từ” và tên của liên hệ |
| v3 | khóa Ed25519 của một liên hệ chỉ được biết qua thẻ cũ (trên thực tế chỉ là tệp do một bản dựng thử nghiệm của v3 tạo ra trước bản sửa ở mục 8, bản dựng ký bằng khóa từ trước v3: tệp từ 3.0.0 được ký bằng khóa mới, khóa mà không thẻ cũ nào chứa, nên các tệp đó thuộc dòng “bất kỳ ai khác”) | người gửi không rõ; không bao giờ được ghi tên | “Không hiển thị người gửi” và “Thẻ liên hệ của người gửi đã cũ. Hãy xin thẻ mới để tệp của họ có thể hiển thị tên.” |
| v3 | bất kỳ ai khác | người gửi không rõ | “Người gửi không có trong Liên hệ của bạn, hoặc thẻ liên hệ của họ đã cũ.” và “Nếu bạn không chờ nhận mục này, hãy hỏi lại người đã gửi trước khi mở hoặc sử dụng.” |
| engine 1, engine 2 | bất kỳ ai | người gửi không rõ | “Không hiển thị người gửi” và “Tệp này được tạo bằng phiên bản Doughnut Forge cũ hơn, nên không cho biết ai đã gửi.” |

Lõi quyết định dòng nào áp dụng và báo cho màn hình; màn hình chỉ tra tên của liên hệ từ DID mà lõi đưa ra, và hiển thị “Không hiển thị người gửi” nếu liên hệ đó không còn trong danh sách. Phần hướng dẫn trên iPhone, iPad và Android cũng nói như vậy: chỉ các tệp được tạo bằng Doughnut Forge 3.0 trở lên mới có thể cho biết ai đã gửi, và chỉ khi thẻ liên hệ của người gửi đã được cập nhật. File Inspector nói rằng chỉ có thể thấy người gửi đối với các tệp được tạo bằng Doughnut Forge 3.0 trở lên.

Chỉ v3 mới có thể ghi tên người gửi, và chỉ khi một thẻ v2 gắn cả hai khóa ký với một liên hệ.

### 7.2 “Được ghi tên là một liên hệ” nghĩa là gì, và không có nghĩa là gì

Điều đó có nghĩa là: gói này, phần đầu của gói và mọi byte nội dung của gói đã được ký bằng hai khóa ký đi kèm thẻ mà người dùng đã nhập cho liên hệ đó, và không có gì thay đổi kể từ đó.

Điều đó không có nghĩa là:

- **Thẻ thuộc về người đó.** Điều này chỉ chắc chắn đến mức mà việc so sánh mã liên hệ của thẻ với mã trên màn hình Danh tính của chính người đó cho phép; ứng dụng hiển thị mã khi thẻ được thêm hoặc cập nhật, và trên dòng của liên hệ (mục 6.4).
- **Thiết bị của người gửi không bị xâm nhập.** Bất kỳ ai có hạt giống, từ khôi phục hoặc thiết bị đang mở khóa của người gửi đều có thể ký với tư cách người đó.
- **Thời điểm tệp được gửi.** Gói v3 không mang ngày giờ nào được ký.
- **Người gửi có ý gửi gói cho người này.** Chữ ký bao trùm toàn bộ gói, bao gồm tất cả các ô của gói, chứ không phải một người nhận cụ thể.

### 7.3 “Người gửi không rõ” nghĩa là gì

Gói đã mở được và cả hai chữ ký đều hợp lệ, nhưng các khóa ký không thuộc về người dùng hay bất kỳ liên hệ nào được biết qua thẻ v2; hoặc gói ở định dạng cũ hơn, định dạng không thể ghi tên người gửi; hoặc quá trình mở không đi đến bước kiểm tra chữ ký (mục 7.4). Một gói có người gửi không rõ được hiển thị kèm cảnh báo, không bị từ chối: nội dung còn nguyên vẹn trong phạm vi các phép kiểm tra của chính gói, nhưng không có gì cho biết ai đã tạo ra gói.

Trong v3, cảnh báo xuất hiện ở cuối quá trình mở, sau khi các chữ ký được kiểm tra, không phải ở đầu.

### 7.4 Một thư mục bị dừng giữa chừng

Khi người dùng dừng việc mở một thư mục lớn giữa chừng, các tệp đã xong được giữ lại, phần còn lại của gói không được đọc, và phần đuôi cùng các chữ ký không bao giờ được kiểm tra. Khi đó người gửi được hiển thị là không rõ (“Không hiển thị người gửi”), và màn hình thêm: “Vì việc giải mã đã bị dừng, ứng dụng không thể kiểm tra ai đã gửi thư mục này.”

Các tệp được giữ lại đã vượt qua các phép kiểm tra AES-GCM của các khối chứa chúng, nên chúng đúng là những gì một người giữ khóa gói đã viết ra. Người đó có thể là người gửi, hoặc bất kỳ người nhận nào khác của cùng gói đó. Chỉ một gói được mở trọn vẹn mới được kiểm tra chữ ký.

(Dừng trong lúc *mã hóa* một thư mục thì khác: gói được hoàn tất và được ký, và chỉ chứa các tệp đã xong trước khi dừng.)

### 7.5 Không thể chối bỏ: người nhận có thể cho người khác thấy ai đã ký

Chữ ký v3 là chữ ký số thông thường trên gói. Một người nhận có thể đưa gói, cùng với khóa gói hoặc phần đuôi đã mở, cho bất kỳ ai khác, và người đó có thể kiểm tra rằng các khóa của người ký đã ký đúng phần đầu và nội dung đó. Chữ ký vẫn kiểm tra được bởi bất kỳ ai giữ gói hoặc khối người ký đã mở; chữ ký chứng minh những khóa nào đã ký, và chỉ gắn các khóa đó với một người trong chừng mực mà thẻ liên hệ của người ký làm được (mục 7.2). Đây là cái giá của một chữ ký bao trùm nội dung; v3 chấp nhận cái giá đó để người nhận không thể thay đổi những gì người ký đã nói. Những ai cần các tin nhắn mà sau này có thể chối bỏ không nên dựa vào Doughnut Forge cho việc đó.

Người ngoài không mở được gói thì không thể thấy ai đã ký gói: khối người ký được mã hóa (mục 4.7).

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động kiểm tra từng dòng của bảng ở mục 7.1: gói của chính người dùng; yêu cầu cả hai khóa phải khớp (một khóa khớp là không đủ); một liên hệ chỉ được biết qua thẻ cũ được hiển thị là không rõ kèm lời đề nghị xin thẻ mới; một người lạ được hiển thị là không rõ; và mọi định dạng cũ hơn luôn được hiển thị là không rõ. Một bài kiểm thử khác cho một người nhận dựng lại nội dung của một gói dưới các chữ ký gốc, và gói đó bị từ chối. Một thư mục bị dừng giữa chừng giữ lại các tệp đã xong và hiển thị người gửi là không rõ. Một gói có phần đuôi bị thay đổi không giữ lại gì. Các bài kiểm thử khác kiểm tra những gì lõi báo cho các màn hình ở mỗi dòng (chỉ danh tính của một liên hệ được ghi tên mới được chuyển cho màn hình, và không có gì cả đối với một tệp không mở được), và hiển thị cả cửa sổ trên máy tính lẫn trên điện thoại cho mỗi dòng, kiểm tra các câu chữ ở trên và rằng không màn hình nào khẳng định người gửi đã được xác nhận.

</details>

---

## 8. Mô hình mối đe dọa

**Tóm tắt.** Mô hình mối đe dọa liệt kê những ai có thể tấn công, họ có thể làm gì, và điều gì ngăn họ lại. v3 được thiết kế để chống lại những người lấy được tệp, thay đổi tệp, hoặc ghi lại tệp ngay bây giờ để tấn công sau này bằng máy tính lượng tử. v3 không thể bảo vệ một thiết bị đã bị xâm nhập từ trước, các tệp khi đã đến tay người nhận, hoặc bất cứ thứ gì trước một người có cả thiết bị lẫn mật khẩu. Mục này bắt đầu bằng một điểm yếu đã được phát hiện và sửa trước khi phát hành, và điều mà điểm yếu đó vẫn có nghĩa đối với các danh tính được tạo trước đó.

### Một điểm yếu được phát hiện và sửa trước khi phát hành

**Lỗi, nói đơn giản.** Trong Doughnut Forge 2.0.0 và các phiên bản trước, chính hạt giống (bí mật mà 24 từ khôi phục ghi lại) được dùng trực tiếp làm khóa X25519 của danh tính. Khóa công khai tương ứng là một phần của DID của danh tính, nằm trên mọi thẻ liên hệ mà người đó chia sẻ. Một máy tính lượng tử đủ lớn, nếu một ngày nào đó được chế tạo, sẽ có thể đi ngược từ chỉ một khóa công khai đó về một danh sách ngắn các hạt giống khả dĩ và biết hạt giống nào là đúng. Từ hạt giống, máy đó khi ấy sẽ có thể dựng lại mọi khóa của danh tính, kể cả các khóa hậu lượng tử: máy đó sẽ có thể mở mọi tệp được niêm phong cho danh tính đó và ký với tư cách người đó. Vì vậy, đối với các danh tính, nửa hậu lượng tử của thiết kế đã không thêm được sự bảo vệ nào trước một máy tính lượng tử.

**Chi tiết chính xác.** Trước v3, bí mật X25519 chính là hạt giống 32 byte (thư viện X25519 kẹp giá trị này khi dùng), và khóa công khai của nó, X25519(seed), là khóa đầu tiên trong mọi DID (mục 2.2). Thuật toán Shor trên một máy tính lượng tử, hoặc bất kỳ cách nào khác để tính logarit rời rạc trên Curve25519, sẽ cho ra giá trị vô hướng (scalar) đã kẹp, nhưng chỉ theo modulo bậc của nhóm. Việc kẹp ghi đè 5 bit của hạt giống (các bit 0, 1, 2, 254 và 255). Vì một scalar đã kẹp là bội số của 8 và nằm giữa 2^254 và 2^255, mỗi giá trị theo modulo bậc của nhóm có nhiều nhất một scalar khả dĩ. Một khóa công khai X25519 không cho thấy dấu của nó, nên một khóa công khai để lại nhiều nhất 64 hạt giống ứng viên. Mỗi ứng viên có thể được kiểm tra với chi phí thấp, đối chiếu với các giá trị công khai: khóa công khai ML-KEM-768 trong cùng DID, được tạo từ hạt giống qua HKDF, và các khóa Ed25519, ML-DSA-87 và ML-KEM-1024 trên một thẻ v2. Hạt giống đúng được tìm ra một cách chắc chắn. Từ hạt giống đó suy ra được, thông qua các nhãn HKDF của chúng, các khóa riêng ML-KEM-768, ML-KEM-1024 và ML-DSA-87 và khóa kho liên hệ, cùng với khóa Ed25519, khóa mà trước v3 cũng đã dùng trực tiếp hạt giống làm khóa bí mật theo RFC 8032. (Riêng khóa công khai Ed25519 thì không làm lộ hạt giống, vì scalar ký của Ed25519 được tạo từ SHA-512 của hạt giống.) Điều tương tự cũng đúng với bất kỳ ai tìm ra một cách cổ điển để tính logarit rời rạc trên Curve25519.

**Cách phát hiện.** Lỗi được phát hiện bởi một đợt đánh giá nội bộ độc lập do các trình đánh giá AI chưa từng thấy công việc thiết kế thực hiện, trong lúc đối chiếu tài liệu này với mã của ứng dụng, và được xác nhận bởi một trình đánh giá AI thứ hai không được cho biết phát hiện đầu tiên. Chưa có đợt kiểm toán nào từ bên ngoài do các chuyên gia mật mã là con người thực hiện.

**Bản sửa.** Trong v3, mọi khóa được tạo từ hạt giống qua HKDF-SHA256 với một nhãn riêng, và hạt giống không bao giờ được dùng trực tiếp làm khóa cho bất cứ thứ gì mới; hạt giống chỉ được dùng trực tiếp làm khóa trong bộ nhớ, để mở những gì đã được niêm phong cho khóa cũ. Hai khóa từng dùng trực tiếp hạt giống giờ có nhãn riêng: `doughnut-forge v3 x25519 secret` cho bí mật X25519 và `doughnut-forge v3 ed25519 seed` cho khóa bí mật Ed25519, mỗi khóa 32 byte từ HKDF-SHA256 không có muối (mục 2.2). Mọi khóa công khai mà ứng dụng công bố giờ đều được tạo từ hạt giống qua HKDF, nên không giá trị công khai nào làm lộ hạt giống. Một phép logarit rời rạc trên khóa công khai X25519 hoặc Ed25519 mới chỉ cho ra đầu ra HKDF của khóa đó; muốn đi từ đó đến hạt giống thì còn phải đảo ngược HKDF-SHA256, nên không có hạt giống ứng viên nào để kiểm tra. Khi đó, phá được X25519 chỉ mở được nửa X25519 của một ô khóa, và vẫn cần đến nửa ML-KEM, đúng như thiết kế lai dự định. Các từ khôi phục không thay đổi, nên không ai phải sao lưu lại. DID và mã liên hệ của mỗi danh tính thay đổi một lần (mục 2.3). Để mở các tệp được niêm phong cho khóa cũ (tệp tạo trước v3, và tệp mới từ những người vẫn còn giữ thẻ cũ), ứng dụng vẫn tạo khóa X25519 cũ từ hạt giống, chỉ trong bộ nhớ, và không bao giờ công bố khóa đó.

**Ai bị ảnh hưởng.** Các khóa được công bố bởi Doughnut Forge 2.0.0 và các bản phát hành trước, và bởi các bản dựng thử nghiệm của v3 tạo ra trước bản sửa. v3 là bản phát hành đầu tiên có các khóa này đã được sửa. Mọi thứ đã được công bố dưới các khóa cũ vẫn bị lộ. Bất cứ nơi nào DID cũ của một danh tính đã được ghi ra, một người có máy tính lượng tử đủ lớn có thể trong tương lai khôi phục hạt giống của danh tính đó, và cùng với nó là mọi khóa, cũ và mới. DID cũ nằm trong, hoặc bảo vệ:

- mọi thẻ liên hệ được chia sẻ trước bản sửa (thẻ v1, và thẻ v2 từ các bản dựng thử nghiệm), và mọi DID đã được hiển thị, sao chép hoặc chụp màn hình;
- phần đầu của mọi tệp ở định dạng cũ hơn (engine 1), nơi ghi DID của từng người nhận ở dạng rõ;
- mọi tệp gửi cho một liên hệ mà ứng dụng chỉ biết qua một thẻ cũ (v1), kể cả các tệp gửi bằng v3: ô khóa của tệp được niêm phong cho khóa X25519 trong DID cũ của liên hệ đó, nên ô khóa đó vẫn bị lộ theo cùng cách; một thẻ mới từ cùng danh tính đó không thay đổi điều này, chỉ việc liên hệ đó tạo một danh tính mới mới thay đổi được.

Đối với một danh tính như vậy, điều này sẽ mở được mọi tệp được niêm phong cho danh tính đó, ở bất kỳ định dạng nào, kể cả các tệp được niêm phong cho các khóa mới của danh tính sau v3, và sẽ cho phép kẻ tấn công ký với tư cách người đó. Ứng dụng không thể thu hồi một DID đã được đưa ra ngoài. Đối với các danh tính này, từ khôi phục mới (một danh tính mới, với thẻ mới của danh tính đó được chia sẻ lại) là cách khắc phục duy nhất. Các danh tính tạo bằng v3, và các danh tính có DID cũ chưa từng rời khỏi thiết bị, không bị ảnh hưởng.

### 8.1 Những gì v3 được thiết kế để chống lại

| Kẻ tấn công | Sự bảo vệ |
|---|---|
| Một người lấy được một gói (một chiếc USB bị mất, một email bị sao chép, một thư mục đám mây) | Không thể đọc nội dung hay tên, biết đó là tệp hay thư mục (ghi chú được truyền dưới dạng văn bản, nên có thể thấy đó là ghi chú), thấy gói dành cho ai hay ai đã ký, hoặc biết gói dành cho bao nhiêu người ngoài bậc đã đệm, trừ số chính xác của những người nhận chỉ được biết qua thẻ cũ (mục 8.3) |
| Một người ghi lại các gói ngay bây giờ để phá sau này bằng máy tính lượng tử | Mọi lần trao đổi khóa đều có ML-KEM; mọi chữ ký v3 đều có ML-DSA-87; kể từ v3, phá được một khóa X25519 hoặc Ed25519 không làm lộ hạt giống. Không đúng với một danh tính có DID từ trước v3 đã được chia sẻ, với các tệp engine 1 có phần đầu ghi DID cũ đó, hoặc với một ô được niêm phong cho một liên hệ chỉ được biết qua thẻ cũ (mục 3.2): xem “Một điểm yếu được phát hiện và sửa trước khi phát hành” |
| Một người thay đổi, cắt ngắn, đảo thứ tự, nối dài hoặc ghép nối một gói | Bị từ chối, không giữ lại gì (mục 4.8; xem mục 8.2 về trường hợp ứng dụng bị dừng trong lúc mở) |
| Một người nhận viết lại nội dung dưới các chữ ký của người ký | Bị từ chối: các chữ ký bao trùm nội dung |
| Một người dựng một gói mở ra khác nhau với những người nhận khác nhau | Bị từ chối nhờ cam kết khóa |
| Một người làm giả thẻ liên hệ dưới tên một người bạn | Thẻ hiển thị một mã liên hệ v2 khác, và ứng dụng hiển thị mã đó khi thẻ được thêm. Thẻ giả chỉ bị phát hiện khi người dùng so sánh các mã (mục 6.3). Các trường hợp vào lúc ra mắt 3.0.0 được liệt kê bên dưới bảng này. |
| Một người có tệp cài đặt và đoán mật khẩu | Mỗi lần đoán tốn một lần chạy Argon2id 256 MiB, 3 lượt, một khi danh tính đã được mở khóa trong 3.0.0; một tệp cài đặt hoặc bản sao từ trước thời điểm đó vẫn chỉ tốn 19 MiB và 2 lượt cho mỗi lần đoán (mục 5.4) |
| Một tệp được dựng có chủ đích để làm sập ứng dụng hoặc làm cạn bộ nhớ | Độ dài của phần đầu, của khối và của siêu dữ liệu và các thiết lập Argon2 được kiểm tra theo các giới hạn cố định trước khi dùng. Việc mở dừng lại trước khi thiết bị cạn dung lượng lưu trữ hoặc bộ nhớ, và xóa những gì đã ghi (mục 4.8); xem mục 8.2 về những gì việc này vẫn tiêu tốn. |

Thẻ liên hệ bị làm giả vào lúc ra mắt 3.0.0:

1. Mọi DID thay đổi một lần, nên thẻ mới đầu tiên của mỗi người bạn hoặc được thêm như một liên hệ mới, hoặc thay thế liên hệ cũ của người bạn đó qua “Cập nhật thẻ liên hệ”; dù theo cách nào, mã liên hệ của thẻ cũng được hiển thị.
2. Một thẻ mới bị làm giả có thể thay thế một liên hệ chỉ được biết qua thẻ cũ theo cùng cách đó, và chỉ bị phát hiện khi các mã được so sánh.
3. Cho đến khi một thẻ giả bị phát hiện và gỡ bỏ, các tệp được ký bởi người làm ra thẻ giả hiển thị tên của người bạn, và các tệp gửi cho liên hệ đó được niêm phong cho các khóa trên thẻ giả: nếu thẻ giả mang DID của chính người làm ra nó, người đó có thể mở các tệp còn người bạn thì không; nếu thẻ giả sao chép DID của người bạn, không ai trong hai người mở được.
4. Một thẻ lặp lại một DID đã được lưu cho một liên hệ sẽ bị từ chối nếu liên hệ đó được lưu kèm một khóa ký. Điều này không giúp được gì vào lúc ra mắt 3.0.0: mọi người bạn vẫn được lưu dưới DID cũ của họ, nên một thẻ giả sao chép DID mới của người bạn sẽ được chấp nhận, như một liên hệ mới qua “Thêm liên hệ” hoặc như một bản thay thế qua “Cập nhật thẻ liên hệ”. Điều tương tự cũng đúng với một thẻ lặp lại DID đã lưu của người bạn khi liên hệ đó được lưu mà không có khóa ký (một thẻ cũ không mang khóa ký riêng). Trong mỗi trường hợp, ứng dụng hiển thị mã liên hệ của thẻ; khi đó cả hai người đều không mở được các tệp gửi cho liên hệ đó.

### 8.2 Những gì v3 KHÔNG bảo vệ được

- **Một thiết bị đã bị xâm nhập.** Phần mềm độc hại hoặc bất kỳ ai có toàn quyền kiểm soát thiết bị trong khi ứng dụng đang mở khóa đều có thể đọc hạt giống, mật khẩu, các tệp đã mở và mọi thứ trên màn hình. Không ứng dụng nào có thể tự bảo vệ trước chính nền tảng của nó.
- **Một người có mật khẩu và thiết bị, hoặc có 24 từ khôi phục.** Mỗi thứ này đều cho ra danh tính.
- **Mật mã thiết bị trên iPhone và iPad**, khi bật mở khóa bằng Face ID hoặc Touch ID: iOS chấp nhận mật mã thay cho Face ID hoặc Touch ID.
- **Người nhận.** Bất kỳ ai mở được một gói đều có thể lưu, sao chép, chuyển tiếp hoặc công bố những gì bên trong, và có thể cho người khác thấy ai đã ký gói đó (mục 7.5).
- **Siêu dữ liệu bên ngoài gói.** Kích thước của tệp: tổng kích thước có thể thấy được, và vì phần đầu, khung của mỗi khối (21 byte: cờ, độ dài và tag) và phần đuôi 7.331 byte có kích thước đã biết, kích thước đã nén của nội dung có thể được tính ra chính xác từ tổng kích thước; tên của tệp trên ổ đĩa (theo mặc định là tên gốc không có phần mở rộng, cộng với `.vlt2`, ví dụ `report.vlt2`; hãy đổi tên nếu bản thân cái tên là thông tin riêng tư), các ngày giờ mà hệ thống tệp gán cho tệp, nơi tệp được lưu và tệp được gửi cho ai qua các ứng dụng khác. Việc nén có nghĩa là, khi kẻ tấn công có thể chọn một phần nội dung, sự khác biệt về kích thước có thể tiết lộ điều gì đó về phần còn lại.
- **Kênh phụ do nền tảng kiểm soát.** Kênh phụ là thông tin rò rỉ từ cách một thiết bị hoạt động thay vì từ những gì thiết bị xuất ra: thời gian, điện năng, hành vi của bộ nhớ đệm và bộ nhớ, vùng hoán đổi (swap) và bản kết xuất khi ứng dụng bị sập (crash dump) của hệ điều hành, ảnh chụp màn hình do hệ thống tạo, và những gì các ứng dụng khác có thể thấy. Ứng dụng dùng các thư viện nhắm đến việc chạy trong thời gian hằng định, và xóa sạch hầu hết các bí mật mà ứng dụng giữ khi không còn dùng đến chúng. Một số bản sao tồn tại ngắn, được tạo bên trong các thư viện và trong một số phần mã của chính ứng dụng (ví dụ trong lúc một tệp được mở, hoặc trong lúc một danh tính mới được tạo), không được xóa sạch. Lõi của ứng dụng xóa sạch các từ khôi phục mà lõi đọc (khi khôi phục, đặt lại mật khẩu hoặc kiểm tra các từ) sau khi đã dùng xong; các từ của một danh tính mới, được tạo ra để hiển thị, không bị xóa sạch. Lõi xóa sạch mật khẩu sau khi đã dùng xong, trừ việc sau khi mở khóa, lõi giữ mật khẩu cho đến khi ứng dụng khóa lại (mục 9.1). Các từ khôi phục và mật khẩu cũng đi qua các màn hình của ứng dụng khi chúng được hiển thị hoặc được nhập vào; vùng bộ nhớ đó do web view của hệ thống quản lý và ứng dụng không thể khóa hay xóa sạch.
- **Mật khẩu bị mất mà không có từ khôi phục.** Không có máy chủ và không có cách đặt lại nào không cần đến từ khôi phục. Danh tính, và mọi gói chỉ được niêm phong cho danh tính đó, sẽ không thể mở lại được nữa.
- **Bản sao không mã hóa.** Tệp gốc vẫn ở nguyên chỗ cũ sau khi mã hóa, và các tệp đã mở là tệp bình thường. Việc xóa chúng là tùy người dùng. Trên ổ SSD, xóa hoặc ghi đè không đảm bảo dữ liệu cũ đã mất hẳn.
- **Định dạng cũ.** Các tệp tạo trước v3 vẫn giữ các cơ chế bảo vệ cũ hơn của chúng: chữ ký của chúng không bao trùm nội dung, và chúng luôn hiển thị là từ một người gửi không rõ.
- **Ứng dụng bị dừng trong lúc mở một tệp.**
  Trên Mac và Windows, nếu chính ứng dụng bị dừng trong lúc mở (do bị sập hoặc bị buộc thoát), một tệp hoặc thư mục tạm thời tên `.forge-partial-…` (bị ẩn trên Mac, hiển thị trên Windows) sẽ nằm lại trong thư mục đích cho đến khi ứng dụng khởi động lần tiếp theo và xóa nó (mục 4.8). Mục đó chứa phần đã được giải mã, trước khi các chữ ký được kiểm tra. Cho đến lúc đó, bất kỳ ai đọc được thư mục đó đều có thể đọc mục này; nếu ở lần khởi động đó không truy cập được thư mục, mục này vẫn nằm lại và ứng dụng cho biết mục đó ở đâu. Thoát bình thường sẽ xóa mục đó ngay lập tức. Trên iPhone, iPad và Android, ứng dụng mở tệp vào thư mục riêng tư của chính nó và làm trống thư mục này mỗi lần khởi động, nên không có gì bị để lại trong một thư mục mà người dùng có thể thấy.
- **Một gói được dựng có chủ đích để dùng hết bộ nhớ hoặc dung lượng lưu trữ.**
    Một gói được dựng có chủ đích có thể giải nén ra lớn hơn rất nhiều so với kích thước của chính nó. Ứng dụng dừng gói đó lại trước khi thiết bị cạn dung lượng lưu trữ hoặc bộ nhớ (mục 4.8) và xóa những gì đã ghi, nhưng cho đến lúc đó gói chiếm dung lượng lưu trữ hoặc bộ nhớ của thiết bị, và các ứng dụng khác có thể tạm thời có ít hơn. Ghi chú ở định dạng mới được kiểm tra đối chiếu với chữ ký của chúng trước khi được giải nén. Tệp và thư mục ở định dạng mới được ghi ra trong lúc được đọc và được kiểm tra ở cuối; các gói ở định dạng cũ hơn (engine 1 và engine 2) chỉ có chữ ký trên phần đầu, không có chữ ký trên nội dung. Bất kỳ ai cũng có thể tạo một gói như vậy cho bất kỳ ai mà họ có DID hoặc thẻ liên hệ.
- **Một máy tính lượng tử trong tương lai, đối với các danh tính có DID cũ đã được chia sẻ.** Đối với một danh tính có DID hoặc thẻ liên hệ từ trước v3 đã được chia sẻ, và đối với mọi tệp engine 1 có phần đầu ghi DID đó, một máy tính lượng tử đủ lớn có thể khôi phục hạt giống và mọi khóa, và mở những gì đã được niêm phong cho danh tính đó. Từ khôi phục mới (một danh tính mới) là cách khắc phục duy nhất (“Một điểm yếu được phát hiện và sửa trước khi phát hành”, ở trên). Điều tương tự cũng đúng với một tệp gửi cho một liên hệ mà ứng dụng chỉ biết qua một thẻ cũ, kể cả khi người gửi dùng v3: ô đó được niêm phong cho DID cũ của liên hệ (mục 3.2). Việc cập nhật liên hệ bằng thẻ mới của họ không loại bỏ được điều này, vì hạt giống của họ, và cùng với nó là các khóa mới của họ, có thể được khôi phục từ DID cũ đó; chỉ khi liên hệ đó tạo một danh tính mới và chia sẻ thẻ của danh tính đó thì điều này mới được loại bỏ cho các tệp về sau.
- **Không có bảo mật chuyển tiếp và không có thu hồi.** Tệp được niêm phong cho các khóa dài hạn của từng người nhận, được tạo từ hạt giống (chỉ phía người gửi của mỗi ô là mới), nên bất kỳ ai sau này có được 24 từ khôi phục hoặc hạt giống đều có thể mở mọi tệp đã gửi cho danh tính đó mà họ đã thu được bản sao. Một danh tính bị lộ không thể bị thu hồi hay thay bằng khóa mới, trừ khi tạo một danh tính mới, và các tệp cũ vẫn đọc được dưới danh tính cũ.
- **Các điểm yếu chưa được biết đến** trong các thuật toán hoặc thư viện được dùng. Thiết kế lai hạn chế thiệt hại khi một thuật toán bị phá, đối với các danh tính không thuộc giới hạn nêu trên; thiết kế này không thể loại trừ lỗi ở cả hai.

### 8.3 Những gì có thể thấy khi không có khóa (một gói v3)

| | Khi không có khóa |
|---|---|
| Nội dung tệp và tên gốc | Bị ẩn |
| Tệp hay thư mục | Bị ẩn (ghi chú được truyền dưới dạng văn bản, nên có thể thấy đó là ghi chú) |
| Gói dành cho ai, ai đã ký | Bị ẩn |
| Bao nhiêu người có thể mở | Chỉ bậc đã đệm: 4, 8, 16, 32, 64, rồi các bội số của 64 |
| Bao nhiêu người nhận được biết qua thẻ cũ | Thấy được, chính xác (nhưng không biết là ai): phần đệm không bao giờ thêm ô thẻ cũ, nên con số này không được che. Con số này giảm dần khi mọi người chia sẻ thẻ mới của họ |
| Độ dài của tên gốc | Chỉ bậc đã đệm của siêu dữ liệu (512 byte, 1 KiB, 2 KiB, ...) |
| Kích thước | Thấy được: tổng kích thước tệp, từ đó có thể tính ra chính xác kích thước đã nén của nội dung (phần đầu, 21 byte khung của mỗi khối và phần đuôi 7.331 byte có kích thước đã biết) |
| Việc đây là tệp Doughnut Forge, engine 3, suite 1 | Thấy được |
| Ngày giờ | Không có ngày giờ nào bên trong, trừ trong một thư mục (thời điểm thay đổi lần cuối của từng tệp, chỉ người nhận đọc được) |

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các cơ chế bảo vệ ở mục 8.1 đều được kiểm thử trong mục được nêu bên cạnh. Ngoài ra, các bài kiểm thử tự động xem xét các byte được lưu của toàn bộ một gói v3, các ô, cam kết và phần đuôi của gói, một thẻ v2 và một blob danh tính phiên bản 2, và kiểm tra rằng không cái nào trong số đó có chung bất kỳ chuỗi 8 byte nào với một bí mật. Đối với toàn bộ gói, các bí mật này là khóa gói, ba khóa con được tạo từ khóa gói, hạt giống của người gửi và các bí mật Ed25519, ML-DSA-87, ML-KEM-768 và ML-KEM-1024 được tạo từ hạt giống đó, cùng hạt giống và các bí mật ML-KEM của người nhận; đối với thẻ v2, là hạt giống và các bí mật Ed25519, ML-DSA-87 và ML-KEM-1024 của hạt giống đó; đối với blob danh tính, là hạt giống và khóa được tạo từ mật khẩu. Các độ dài được dựng có chủ đích và các thiết lập Argon2 ngoài phạm vi bị từ chối trước khi làm bất kỳ việc gì, mà ứng dụng không bị sập.

</details>

---

## 9. Khác biệt giữa các nền tảng

**Tóm tắt.** Phần mật mã giống nhau trên mọi nền tảng: một lõi dùng chung, cùng các định dạng và cùng các byte. Điều khác nhau là cách mỗi nền tảng bảo vệ các tệp của ứng dụng và cách mở khóa bằng vân tay hoặc khuôn mặt hoạt động. Android bảo vệ các tệp của ứng dụng theo cách khác với iPhone, và tài liệu này không cho rằng Android có cơ chế bảo vệ tệp của iPhone.

### 9.1 Giống nhau ở mọi nơi

- Một lõi Rust thực hiện toàn bộ phần mật mã trên mọi nền tảng: cùng mã, cùng định dạng, cùng byte. Một gói, thẻ hoặc danh tính được tạo trên một nền tảng sẽ mở được trên mọi nền tảng khác.
- Blob danh tính, kho liên hệ đã mã hóa và tệp cài đặt có cùng định dạng ở mọi nơi.
- Trong khi mở khóa, hạt giống được giữ trong vùng bộ nhớ được libsodium bảo vệ và bị xóa sạch khi ứng dụng khóa lại. Lõi cũng giữ mật khẩu, trong bộ nhớ thông thường, và xóa sạch mật khẩu khi ứng dụng khóa lại.
- Từ khôi phục khôi phục cùng một danh tính trên bất kỳ nền tảng nào.

### 9.2 Danh tính được giữ ở đâu, và việc mở khóa hoạt động thế nào

| Nền tảng | Blob danh tính | Mở khóa | Bảo vệ bổ sung từ nền tảng |
|---|---|---|---|
| **iPhone và iPad** | Trong tệp cài đặt của ứng dụng | Mật khẩu, hoặc Face ID / Touch ID nếu được bật. Khi đó mật khẩu (không phải hạt giống) được giữ trong Chuỗi khóa iOS, chỉ trên thiết bị này, chỉ đọc được khi thiết bị đang mở khóa; iOS trả mật khẩu ra sau Face ID, Touch ID hoặc mật mã thiết bị. | Mọi tệp của ứng dụng dùng mức bảo vệ dữ liệu “Complete” của iOS: không đọc được khi thiết bị đang khóa. Tệp cài đặt không được đưa vào bản sao lưu. Lớp che riêng tư trong trình chuyển đổi ứng dụng. |
| **Android** | Trong tệp cài đặt của ứng dụng, trong thư mục riêng tư của ứng dụng | Mật khẩu, hoặc mở khóa bằng vân tay hay khuôn mặt khi điện thoại có đăng ký một phương thức sinh trắc học mạnh. Mật khẩu được giữ ở dạng mã hóa dưới một khóa Android Keystore cần đến một phương thức sinh trắc học mạnh (vân tay hoặc khuôn mặt) cho mỗi lần dùng, không có phương án dự phòng bằng mã PIN của điện thoại. Việc thêm một vân tay hoặc khuôn mặt mới khiến khóa đó không dùng được nữa, và khi đó ứng dụng hỏi mật khẩu và giải thích lý do. | Bộ nhớ mã hóa theo thông tin đăng nhập (credential-encrypted storage): không đọc được sau khi khởi động lại cho đến lần mở khóa đầu tiên của điện thoại, nhưng sau đó vẫn đọc được khi đang khóa. Không có sao lưu ứng dụng hay chuyển dữ liệu từ thiết bị sang thiết bị. Các bản phát hành chặn chụp màn hình và quay màn hình. |
| **Mac** | Trong tệp cài đặt của ứng dụng | Chỉ mật khẩu | macOS App Sandbox. Tệp cài đặt không được đưa vào bản sao lưu Time Machine. |
| **Windows** | Trong tệp cài đặt của ứng dụng | Chỉ mật khẩu | Không có cơ chế nào riêng cho ứng dụng. |
| **Linux** | Linux chưa phải là nền tảng được hỗ trợ; không có khẳng định nào cho Linux. | | |

### 9.3 Android không phải iOS

Android không có lớp bảo vệ dữ liệu tương đương với lớp bảo vệ dữ liệu iOS mà iPhone dùng cho các tệp của ứng dụng. Trên một điện thoại Android đang khóa nhưng đã được mở khóa kể từ lần khởi động lại gần nhất, kẻ tấn công vượt qua được cơ chế tách biệt ứng dụng của chính Android (một điện thoại đã root hoặc bị khai thác lỗ hổng) có thể đọc các tệp của ứng dụng. Các gói, blob danh tính và kho liên hệ vẫn được ứng dụng mã hóa và cần khóa hoặc mật khẩu của người dùng. DID và tên hiển thị trong tệp cài đặt thì không được mã hóa, và một tệp mà ứng dụng vừa mở có thể bị đọc trong thư mục riêng tư của ứng dụng cho đến khi ứng dụng làm trống thư mục đó (khi cửa sổ giải mã đóng, sau khi tệp được chia sẻ hoặc lưu, hoặc ở lần khởi động tiếp theo). Không có câu chữ nào trong ứng dụng khẳng định Android có cơ chế bảo vệ dữ liệu kiểu iOS.

Trên Android, nếu System WebView của điện thoại cũ hơn phiên bản 111, ứng dụng chỉ hiển thị một màn hình yêu cầu người dùng cập nhật WebView từ Google Play; nút của màn hình mở Google Play, và bản thân ứng dụng không tạo kết nối nào.

### 9.4 Sinh trắc học trên máy tính

Mã để mở khóa bằng sinh trắc học (vân tay hoặc khuôn mặt) trên máy tính có tồn tại nhưng đã bị tắt: lõi Rust từ chối trả ra mật khẩu đã lưu trên máy tính, và các màn hình không cung cấp tính năng này trên Mac hoặc Windows.

### 9.5 Cùng byte trên mọi bộ xử lý

Trong một số ít trường hợp, một thư viện có thể tính ra kết quả khác nhau trên các bộ xử lý khác nhau. Vì vậy các bài kiểm thử hậu lượng tử (mục 11) chạy trên từng dòng bộ xử lý mà ứng dụng được phát hành cho: Mac arm64 (mọi bài kiểm thử), Mac x86_64 và iOS Simulator (dữ liệu kiểm thử NIST, đối chiếu chéo libcrux, các bài kiểm thử khóa, định dạng và thay đổi; các tệp kiểm thử v3 cố định), Android arm64 và armv7 (cùng các bài kiểm thử đó, chạy trên một chiếc Pixel 6a, với dữ liệu kiểm thử được kiểm tra từng tệp so với bản sao trên máy dựng trước khi chạy, và số vectơ kiểm thử và số tệp đã kiểm tra được so sánh), và Windows x86_64 (cùng các bài kiểm thử đó, chạy trong bản dựng phát hành trên Windows trước khi ứng dụng Windows được tạo ra). Phần cứng iPhone và iPad được kiểm tra thông qua chính ứng dụng: với 3.0.0, các tệp được mã hóa trên máy Mac và trên điện thoại Android mở được trên iPhone và iPad, và các tệp được mã hóa trên iPhone và iPad mở được trên máy Mac và trên điện thoại Android.

### 9.6 Thời gian mở khóa

Thời gian trung vị cho một lần chạy Argon2id ở thiết lập v2 (256 MiB, 3 lượt, 1 luồng), mỗi nơi năm lần chạy: Mac arm64 355 ms; trình giả lập Android (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms với bản dựng 64 bit mà điện thoại này chạy, và 2.304 ms với bản dựng 32 bit, bản chỉ chạy trên các điện thoại không hỗ trợ 64 bit. Thời gian trên một chiếc iPhone thật không được đo riêng. Điện thoại chậm hơn sẽ mất nhiều thời gian hơn; thiết lập được lưu trong blob, nên không có gì bị hỏng.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động đọc thiết lập và mã của ứng dụng Android. Chúng kiểm tra rằng các bản phát hành chặn chụp và quay màn hình, và tắt sao lưu ứng dụng và chuyển dữ liệu từ thiết bị sang thiết bị. Chúng cũng kiểm tra rằng các bản phát hành bỏ quyền sử dụng internet và quyền xem các kết nối mạng. Việc mở khóa bằng vân tay hoặc khuôn mặt được kiểm tra để chắc rằng nó cần một phương thức sinh trắc học mạnh cho mỗi lần dùng. Trên Mac, iPhone và iPad, các bài kiểm thử kiểm tra rằng tệp cài đặt được đánh dấu để không đưa vào bản sao lưu. Đường mở khóa bằng sinh trắc học trên máy tính được kiểm tra để chắc rằng lõi từ chối nó. Thời gian mở khóa được đo thủ công, năm lần chạy trên mỗi nền tảng, và giá trị trung vị được báo cáo.

</details>

---

## 10. Tính ngẫu nhiên

**Tóm tắt.** Mọi giá trị ngẫu nhiên mà ứng dụng dùng cho v3, chẳng hạn như khóa, đều đến thẳng từ bộ sinh số ngẫu nhiên an toàn của hệ điều hành, thông qua một phần nhỏ duy nhất của ứng dụng. Nếu hệ điều hành không cung cấp được byte ngẫu nhiên, thao tác sẽ dừng lại; ứng dụng không bao giờ chuyển sang dùng thứ gì yếu hơn.

### 10.1 Một nguồn duy nhất

Mọi giá trị ngẫu nhiên mà mã v3 dùng đều đến từ bộ sinh số ngẫu nhiên an toàn của hệ điều hành, thông qua một mô-đun nhỏ duy nhất xây dựng trên thư viện `getrandom`. Mỗi lần rút đều đi thẳng đến hệ điều hành; không có gì được gieo mầm, không có gì được lưu đệm, và không lần rút nào được dùng lại cho hai mục đích. Nếu nguồn của hệ điều hành bị lỗi, thao tác thất bại; thao tác không bao giờ chuyển sang dùng các byte yếu hơn. Mô-đun cũng kiểm tra rằng nguồn có phản hồi trước khi một công việc bắt đầu, để một công việc thất bại trước khi bắt đầu thay vì giữa chừng.

### 10.2 Những gì được rút

| Giá trị | Byte | Khi nào |
|---|---|---|
| Khóa gói (DEK) | 32 | mỗi gói |
| file_salt | 32 | mỗi gói |
| ID tiến trình (không được lưu) | 16 | mỗi gói |
| Bí mật X25519 tạm thời | 32 | mỗi ô, thật hay giả |
| Giá trị ngẫu nhiên m cho việc đóng gói ML-KEM | 32 | mỗi ô, thật hay giả |
| Hạt giống khóa ML-KEM-1024 dùng một lần | 64 | mỗi ô giả |
| Bí mật X25519 dùng một lần | 32 | mỗi ô giả |
| Giá trị bọc giả | 32 | mỗi ô giả |
| Các lần rút để xáo trộn | 4 mỗi lần, nhiều hơn khi bị loại | mỗi gói |
| Giá trị ngẫu nhiên rào chắn cho ML-DSA | 32 | mỗi chữ ký gói và mỗi thẻ |
| Muối và nonce của blob danh tính v2 | 16 + 12 | mỗi lần bọc |
| Hạt giống của danh tính mới | 32 | mỗi danh tính mới |
| Nonce của kho liên hệ | 12 | mỗi lần lưu kho liên hệ |
| Vị trí kiểm tra từ khôi phục | 1 cho mỗi vị trí, nhiều hơn khi bị loại | mỗi lần kiểm tra từ khôi phục |
| Tên đầu ra tạm thời (`.forge-partial-…`) | 8 | mỗi tệp hoặc thư mục tạm thời |
| Thư mục bản ghi của mỗi lần chạy ứng dụng | 8 | mỗi lần khởi động |
| Tên thư mục hộp thư đến cho một tệp được chia sẻ vào ứng dụng (Android) | 16 | mỗi tệp được chia sẻ vào hoặc được chọn |

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử tự động niêm phong nhiều ô khóa và blob danh tính và kiểm tra rằng mọi giá trị ngẫu nhiên đều mới mỗi lần và rằng các giá trị được rút cho các mục đích khác nhau không có chung byte nào. Nguồn ngẫu nhiên được kiểm tra để chắc rằng nguồn có phản hồi, và cho ra đầu ra khác nhau mỗi lần.

</details>

---

## 11. Kiểm thử

**Tóm tắt.** Mọi thay đổi đối với phần mật mã đều được viết theo cách kiểm thử trước. Các thuật toán hậu lượng tử được kiểm tra đối chiếu với dữ liệu kiểm thử của chính NIST và với một bản triển khai thứ hai, độc lập. Các tệp mẫu ở mọi định dạng cũ hơn mà ứng dụng vẫn đọc được giữ cùng với các bài kiểm thử, và mọi phiên bản mới đều phải mở được các tệp đó.

### 11.1 Dữ liệu kiểm thử của NIST

Một tập con các vectơ kiểm thử ACVP của NIST (các đáp án đã biết được công bố, lấy vào ngày 13 tháng 11 năm 2026, có ghi lại nguồn và giá trị băm của toàn bộ tệp NIST) được chạy cho ML-KEM-768 và ML-KEM-1024 (tạo khóa, đóng gói, giải đóng gói) và ML-DSA-87 (tạo khóa, ký, kiểm tra chữ ký). Các tệp dữ liệu kiểm thử được ghim bằng giá trị băm.

### 11.2 Đối chiếu chéo với libcrux

Mã RustCrypto của ứng dụng được so sánh với libcrux, một bản triển khai độc lập chỉ dùng trong kiểm thử. Với 3 hạt giống cố định và 200 hạt giống ngẫu nhiên mới cho mỗi loại, cả hai phải cho ra các khóa công khai, bản mã và bí mật chung ML-KEM-768 và ML-KEM-1024 giống hệt nhau, mở được bản mã của nhau, và cho ra cùng kết quả từ chối ngầm (implicit rejection) của FIPS 203 với một bản mã bị thay đổi; và cho ra các khóa công khai và chữ ký ML-DSA-87 giống hệt nhau từ cùng hạt giống và giá trị ngẫu nhiên, mỗi bên chấp nhận chữ ký của bên kia, và RustCrypto từ chối các chữ ký đó với một thông điệp khác. libcrux, khi tự dẫn xuất các khóa mới của danh tính, cũng phải ra cùng các khóa đó.

### 11.3 Tệp kiểm thử cố định, được ghim bằng giá trị băm

Mọi định dạng cũ hơn mà ứng dụng vẫn đọc đều có các tệp kiểm thử cố định được một trình tạo tạo ra một lần và không bao giờ tạo lại: gói engine 1 và engine 2, blob danh tính, từ khôi phục, kho liên hệ, tệp cài đặt và một thẻ v1. v3 bổ sung các gói cố định (một ghi chú, một tệp có một người nhận được biết qua thẻ cũ, một thư mục trải trên hai khối), một thẻ v2, một blob danh tính v2 và một gói được niêm phong cho thẻ v2 của một người thứ hai, và, cho bản sửa khóa ở mục 8, một thẻ v2 tạo bằng các khóa mới, các gói (engine 2 và v3) được niêm phong cho các khóa mới, và các khóa mới cùng DID mới kỳ vọng của các danh tính thử nghiệm. SHA-256 của mọi tệp cố định đều được ghim, và các bài kiểm thử thất bại nếu bất kỳ tệp nào bị bỏ ghim hoặc bị thay đổi. Mọi phiên bản sau này đều phải tiếp tục mở được tất cả các tệp đó.

### 11.4 Kiểm thử thay đổi

Mỗi trường hợp sau đều bị từ chối, và không có gì được giữ lại: một gói bị cắt tại mọi ranh giới khối, ở giữa một khối, tại phần đuôi và thiếu một byte; một byte sau phần đuôi; mọi giá trị khác của cờ của từng khối; một byte bị thay đổi trong muối, một ô, cam kết, siêu dữ liệu, độ dài, bản mã và tag của một khối, và phần đuôi; một suite lạ; các độ dài được dựng có chủ đích; một số ô không phải số đã đệm; một người nhận dựng lại nội dung dưới các chữ ký của người ký; một gói chứa hai khóa; một ô được chuyển sang tệp khác; một khóa X25519 bậc thấp bị làm giả; một khóa người nhận bị thay đổi.

### 11.5 Kiểm thử định dạng và khứ hồi

Cấu trúc được kiểm tra từng byte, cùng với các quy tắc đệm, các ô giả, tính công bằng của phép xáo trộn, việc hai lần niêm phong cùng một tệp không có chung gì ngoài cấu trúc, và việc các gói chỉ mở được với người gửi và người nhận của chúng.

### 11.6 Kiểm thử rò rỉ

Các byte được lưu của một gói v3 (phần đầu, các ô, cam kết, phần đuôi), một thẻ v2 và một blob danh tính v2 được kiểm tra để chắc rằng chúng không có chung chuỗi 8 byte nào với một bí mật: đối với toàn bộ gói, là khóa gói, ba khóa con được tạo từ khóa gói, hạt giống của người gửi và các bí mật Ed25519, ML-DSA-87, ML-KEM-768 và ML-KEM-1024 được tạo từ hạt giống đó, cùng hạt giống và các bí mật ML-KEM của người nhận; đối với thẻ v2, là hạt giống và các bí mật Ed25519, ML-DSA-87 và ML-KEM-1024 của hạt giống đó; đối với blob danh tính, là hạt giống và khóa được tạo từ mật khẩu.

### 11.7 Đánh giá

Mỗi phần của công việc đều được đánh giá bởi một trình đánh giá AI chưa từng thấy công việc đó, và mọi vấn đề mà các đợt đánh giá đó phát hiện đều được sửa hoặc được nêu với nhà phát triển trước khi công việc được hợp nhất. Trước khi phát hành, một trình đánh giá AI mới đã đánh giá toàn bộ bản phát hành, kèm một vòng thứ hai đọc toàn bộ phần mã đọc và ghi tệp v3, và một đợt đánh giá AI nữa đã tìm mọi thứ mà các thay đổi cuối cùng trước khi phát hành có thể đã làm hỏng. Đây là các đợt đánh giá nội bộ, do các trình đánh giá AI thực hiện, không phải một đợt kiểm toán từ bên ngoài: chưa có đợt kiểm toán nào do các chuyên gia mật mã là con người thực hiện.

### 11.8 Toàn bộ các bước kiểm tra

Toàn bộ các bước kiểm tra đã đạt với 3.0.0 trên Mac, cùng với các bài kiểm thử Android. Trên Windows, cùng các bài kiểm thử đó chạy trong bản dựng phát hành trước khi ứng dụng Windows được tạo ra.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các bài kiểm thử được mô tả ở đây được giữ cùng với mã của ứng dụng. Các bài kiểm thử bao quát một thay đổi sẽ chạy cùng với thay đổi đó, và toàn bộ bộ kiểm thử chạy trên các nền tảng liệt kê ở mục 9.5 trước khi phát hành. Các tệp kiểm thử cố định được ghim bằng giá trị băm của chúng, nên một tệp bị thay đổi hoặc bị tạo lại sẽ khiến các bài kiểm thử thất bại.

</details>

---

## 12. Tương thích với các định dạng cũ hơn

**Tóm tắt.** Mọi tệp `.vlt2`, và mọi danh tính, từ khôi phục và liên hệ được tạo bằng một phiên bản trước, vẫn tiếp tục hoạt động, không cần thêm bước nào. Thay đổi duy nhất có thể thấy: DID và mã liên hệ của mỗi danh tính thay đổi một lần (mục 2.3), nên các liên hệ cần thẻ mới để tệp hiển thị được tên người gửi. Tệp cũ không bao giờ bị thay đổi. Tệp mới không mở được trong các phiên bản cũ hơn của ứng dụng; các phiên bản này hiển thị một lỗi (trong 2.0.0 là “Không thể hoàn tất”) và không thay đổi gì; chỉ cần cập nhật lên v3 là đủ, ngay khi v3 có trong cửa hàng ứng dụng của người dùng.

### 12.1 Những gì vẫn hoạt động

| Những gì người dùng có | Sau v3 |
|---|---|
| Gói được tạo trước v3 (engine 1 và engine 2; có đuôi `.vlt2`, giống như tệp v3) | Mở như trước, mãi mãi. Hiển thị là “Không hiển thị người gửi”, kèm “Tệp này được tạo bằng phiên bản Doughnut Forge cũ hơn, nên không cho biết ai đã gửi.”, kể cả khi từ một liên hệ hoặc từ chính người dùng. |
| Blob danh tính v1 | Mở khóa như trước; được bọc lại thành v2, gắn với DID mới, ở lần mở khóa tiếp theo, không cần thêm bước nào |
| 24 từ khôi phục | Không thay đổi; khôi phục cho ra cùng hạt giống, DID mới và mọi khóa |
| DID, thẻ liên hệ và mã liên hệ của chính người dùng | Thay đổi một lần, ở lần mở khóa đầu tiên trong v3 (mục 2.3). Các tệp được niêm phong cho thẻ cũ vẫn mở được. Các liên hệ đang giữ thẻ cũ cần thẻ mới trước khi tệp từ người dùng có thể hiển thị tên của người dùng |
| Kho liên hệ | Mở như trước; chỉ có thêm các trường tùy chọn mới |
| Thẻ liên hệ v1 | Nhập như trước; tệp từ các liên hệ đó hiển thị là người gửi không rõ cho đến khi họ chia sẻ một thẻ v2 |
| Liên hệ đã lưu | Được giữ lại, và vẫn có thể gửi tệp đến (một ô ML-KEM-768 được niêm phong cho DID cũ). Chọn một thẻ v2 có DID mới trong “Cập nhật thẻ liên hệ” sẽ thay thế liên hệ, giữ nguyên tên của liên hệ; hãy so sánh mã liên hệ của thẻ. |
| Thiết lập vân tay, khuôn mặt, Face ID và Touch ID | Không thay đổi |

### 12.2 Điều gì xảy ra khi lưu

Ứng dụng không bao giờ ghi lại một gói đã có. Mọi gói mà ứng dụng tạo từ v3 trở đi đều là gói v3, kể cả khi người dùng mở một tệp cũ và mã hóa lại tệp đó. Tệp cũ trên ổ đĩa không bao giờ bị thay đổi.

### 12.3 Ứng dụng cũ hơn và tệp mới

- Một ứng dụng cũ hơn không thể mở gói v3 hay blob danh tính v2, và từ chối thẻ v2 như một phiên bản không được hỗ trợ (đã kiểm tra trong mã của bản phát hành chính thức; phép kiểm tra tương thích tiến không kiểm thử thẻ). Không có gì được ghi và không có gì bị mất.
- Bốn phiên bản đã phát hành được kiểm tra, 2.0.0 (bản phát hành chính thức), 0.4.44, 0.4.42 và 0.4.41, đều từ chối gói v3 và không ghi gì. (Đã kiểm tra bằng cách chạy engine của từng phiên bản trên Mac với mọi gói v3 cố định: mỗi phiên bản đều thất bại với một lỗi nêu tên engine không được hỗ trợ và không ghi gì vào thư mục đích hay bên cạnh tệp.) Từ bản phát hành này trở đi, một tệp từ một phiên bản còn mới hơn nữa sẽ được báo là “Được tạo bằng phiên bản mới hơn”.
- Một blob danh tính v2 trong một ứng dụng cũ hơn (chỉ có thể xảy ra khi hạ cấp trên một máy thử nghiệm) sẽ thất bại như khi sai mật khẩu; các từ khôi phục vẫn khôi phục được danh tính.
- v3 đến từng cửa hàng ứng dụng riêng rẽ, khi mỗi cửa hàng phát hành nó. Cho đến khi v3 đến cửa hàng của một người, ứng dụng của người đó không mở được tệp v3, như đã mô tả ở trên, và không có gì bị mất; sau khi cập nhật, chính các tệp đó sẽ mở được.

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các tệp cố định từ mọi định dạng cũ hơn mà ứng dụng vẫn đọc (gói engine 1 và engine 2, blob danh tính phiên bản 1, từ khôi phục, kho liên hệ, tệp cài đặt và một thẻ v1) được giữ nguyên và được mở bởi các bài kiểm thử của mỗi phiên bản mới. Các tệp do mã của bản phát hành trước tạo ra cũng được giữ và được mở, kể cả thư mục. Các bài kiểm thử kiểm tra rằng một gói, thẻ hoặc danh tính từ một phiên bản mới hơn được báo là “Được tạo bằng phiên bản mới hơn”, và rằng một ứng dụng cũ hơn đọc được tên của một danh tính phiên bản 2 rồi không mở khóa được danh tính đó, như khi sai mật khẩu. Bản phát hành chính thức, 2.0.0, và ba bản trước đó, 0.4.44, 0.4.42 và 0.4.41, đều được kiểm tra để chắc rằng mỗi bản từ chối mọi tệp kiểm thử v3 cố định với một lỗi nêu tên engine không được hỗ trợ, không ghi gì vào thư mục đích hay bên cạnh tệp, trong khi vẫn mở được các tệp do mã hiện tại tạo ra ở những định dạng mà bản đó biết.

</details>

---

## 13. Thư viện

**Tóm tắt.** Doughnut Forge dùng các thư viện mã nguồn mở nổi tiếng cho mọi thuật toán và không tự viết thuật toán mã hóa. Cách các thư viện được kết hợp (mục 4 đến 6) là mã riêng của ứng dụng.

Lấy từ danh sách phiên bản thư viện được cố định của ứng dụng cho bản phát hành 3.0.0.

| Mục đích | Thư viện | Phiên bản |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 và ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 và SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| So sánh trong thời gian hằng định | subtle | 2.6.1 |
| Nguồn ngẫu nhiên của hệ điều hành | getrandom | 0.2.17 (mô-đun tạo số ngẫu nhiên của chính ứng dụng; các thư viện khác cũng đưa 0.3.4 và 0.4.3 vào bản dựng) |
| Từ khôi phục | bip39 | 2.2.2 |
| Bí mật trong bộ nhớ | secrets (libsodium) | 1.3.0 |
| Xóa bí mật khỏi bộ nhớ | zeroize | 1.9.0 |
| Nén | zstd | 0.13.4 |
| Chỉ để đối chiếu chéo trong kiểm thử, không bao giờ có trong ứng dụng | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Cách kiểm tra điều này</summary>

Các phiên bản trên được đọc từ danh sách thư viện được cố định của ứng dụng, danh sách này cố định chính xác phiên bản của mọi thư viện trong mỗi bản dựng. Một bài kiểm thử tự động kiểm tra rằng các thư viện nén luôn ở phiên bản bằng hoặc cao hơn các phiên bản đã sửa các lỗ hổng được công bố của chúng. Các thư viện hậu lượng tử được kiểm tra đối chiếu với dữ liệu kiểm thử của NIST và với libcrux như mô tả ở mục 11.

</details>

---

## Thuật ngữ

- **AES-256-GCM.** Một thuật toán mã hóa được dùng rộng rãi, mã hóa dữ liệu và thêm một tag 16 byte, để bất kỳ thay đổi nào đối với dữ liệu đã mã hóa đều khiến dữ liệu không mở được. “256” là độ dài khóa tính bằng bit.
- **Argon2id.** Một hàm kéo giãn mật khẩu khiến mỗi lần đoán mật khẩu tốn một lượng thời gian và bộ nhớ cố định.
- **Dữ liệu liên kết (AAD).** Dữ liệu bổ sung không được mã hóa nhưng được gắn với một thông điệp đã mã hóa, nên việc thay đổi dữ liệu này khiến thông điệp không mở được.
- **BIP-39.** Một tiêu chuẩn đã công bố để viết một bí mật thành một danh sách từ.
- **Thẻ liên hệ.** Một tệp nhỏ (`.vltc2`) chứa tên và các khóa công khai của một người, mà người đó chia sẻ để người khác có thể gửi tệp cho họ.
- **Mã liên hệ.** 16 ký tự được tạo từ DID của một danh tính và, với thẻ mới, từ hai khóa ký của danh tính đó. Hai người so sánh mã này khi gặp trực tiếp hoặc qua một cuộc gọi để chắc chắn một thẻ là đúng thẻ.
- **DEK, khóa gói.** Khóa ngẫu nhiên bảo vệ một tệp. Khóa này được khóa riêng cho từng người mà tệp dành cho.
- **DID.** Định danh phi tập trung (decentralised identifier): tên công khai của một danh tính, chỉ ra các khóa công khai X25519 và ML-KEM-768 của danh tính đó.
- **Ed25519.** Một lược đồ chữ ký cổ điển được dùng rộng rãi.
- **Khóa tạm thời.** Một khóa được tạo mới cho một lần dùng rồi bị bỏ đi.
- **Hàm băm (SHA-256, SHA-512).** Một hàm biến bất kỳ dữ liệu đầu vào nào thành một dấu vân tay ngắn, có độ dài cố định; thay đổi bất kỳ byte nào của đầu vào cũng làm dấu vân tay thay đổi hoàn toàn.
- **HKDF.** Một hàm tiêu chuẩn biến một bí mật thành nhiều khóa độc lập, mỗi khóa gắn với nhãn riêng của nó.
- **Lai.** Một phương pháp cổ điển và một phương pháp hậu lượng tử được dùng cùng nhau, để kẻ tấn công phải phá được cả hai. Mục 8 nêu một giới hạn, đối với các danh tính có DID từ trước v3 đã được chia sẻ.
- **Cam kết khóa.** Một giá trị được lưu trong tệp, gắn tệp với đúng một khóa, để không thể làm cho một tệp mở ra khác nhau với những người khác nhau.
- **Ô khóa.** Phần trong phần đầu của tệp chứa khóa của tệp, đã được khóa cho một người.
- **ML-DSA-87.** Lược đồ chữ ký hậu lượng tử được NIST chuẩn hóa trong FIPS 204, ở thiết lập độ mạnh cao nhất.
- **ML-KEM-768, ML-KEM-1024.** Cơ chế trao đổi khóa hậu lượng tử được NIST chuẩn hóa trong FIPS 203. 1024 là thiết lập độ mạnh cao nhất.
- **NIST.** Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ, nơi công bố các tiêu chuẩn hậu lượng tử được dùng ở đây.
- **Nonce.** Một “số chỉ dùng một lần”: một giá trị không bao giờ được lặp lại dưới cùng một khóa.
- **Hậu lượng tử.** Được thiết kế để chống lại các cuộc tấn công của máy tính lượng tử trong tương lai.
- **Từ khôi phục.** 24 từ chính là hạt giống, được viết ra.
- **Muối.** Một giá trị ngẫu nhiên được trộn vào khi tạo một khóa, để cùng một mật khẩu hoặc bí mật cho ra một khóa khác nhau mỗi lần.
- **Hạt giống.** Bí mật 32 byte duy nhất mà mọi khóa của một danh tính được tạo ra từ đó.
- **Kênh phụ.** Thông tin rò rỉ từ cách một thiết bị hoạt động (thời gian, điện năng, bộ nhớ) thay vì từ những gì thiết bị xuất ra.
- **Chữ ký.** Một giá trị được tạo bằng một khóa riêng mà bất kỳ ai có khóa công khai tương ứng đều có thể kiểm tra, cho thấy dữ liệu được ký không thay đổi kể từ khi được ký.
- **X25519.** Một cơ chế trao đổi khóa cổ điển được dùng rộng rãi, dựa trên đường cong elliptic.
- **Zstandard.** Một phương pháp nén, được dùng trước khi mã hóa để làm tệp nhỏ hơn.
