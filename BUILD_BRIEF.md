# Tầng 13 · Minh Hôn

Game điều tra point-and-click bằng tiếng Việt. Người chơi khám phá cảnh, đọc và lưu manh mối vào Hồ sơ, giải sáu câu đố và mở các địa điểm trên bản đồ. Tiến độ được lưu tự động trong trình duyệt.

## Chạy game

Mở `index.html` bằng Chrome. Bản này chạy tại chỗ và có thể chơi bằng chuột, bàn phím hoặc chạm. Khi di chuyển tệp sang máy khác, giữ `index.html`, `game/` và `Assets/` cùng cấp.

Bấm các điểm sáng để tương tác. Dùng **Hiện nhãn** để xem tên của điểm tương tác, **Hồ sơ** để đọc lại tài liệu hoặc **Bản đồ** để đi giữa các địa điểm đã mở. Khi bật lời kể, phần mở đầu và các đoạn truyện phát giọng đọc tiếng Việt.

## Kiểm thử

Bản chính dùng HTML, CSS và JavaScript, không cần cài thư viện để chơi. Bài kiểm thử chạy từ menu, qua các câu đố, đến kết thúc và khởi động lại. Chạy với Node.js, Playwright và Chrome trên macOS.

```sh
PLAYWRIGHT_PATH=/đường/dẫn/tới/playwright node game/verify.cjs /tmp/minh-hon-verification.json
```

`PLAYWRIGHT_PATH` có thể bỏ qua nếu Node.js đã tìm được Playwright. Đặt `CHROME_PATH` nếu Chrome ở vị trí khác.

## Quyết định khi chuyển tài liệu thành game

- Dùng điều kiện bốn lá bùa trong dòng `ct3` của tab **Cốt truyện**. File `ev19-1` là trang bảng ký tự đi kèm bùa 1.
- Dùng ba manh mối có mã ghi rõ ở dòng `ct2` để kích hoạt đoạn truyện và mở Tiệm hàng mã sau khi đọc xong. Thêm một gợi ý cho mã tủ đồ vì bảng chỉ ghi đáp án.
- Các dòng ví dụ của mẫu Excel và các cảnh, câu đố, kết thúc minh họa ngoài luồng Excel trong UI Kit được dùng làm tham chiếu thiết kế.
- Bổ sung hình Nghĩa địa Đồng Lau tại `game/art/cemetery.png`. Phần mở đầu dùng tranh Figma, phụ đề và giọng đọc Linh của macOS. Các đoạn truyện dùng lời văn trong Excel.
