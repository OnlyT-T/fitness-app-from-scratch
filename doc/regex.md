# REGEX
- Là **Regular Expression** (biểu thức chính quy).
- Là một chuỗi ký tự định nghĩa mẫu khớp (pattern) để tìm kiếm, kiểm tra, trích xuất hoặc thay thế văn bản.

## Ứng dụng phổ biến
- **Kiểm tra định dạng form**: xác thực mã, chữ hoa/thường, số điện thoại.
- **Tìm kiếm & trích xuất dữ liệu**: quét log, bóc tách ngày tháng theo mẫu \d{4}-\d{2}-\d{2}.
- **Tìm và thay thế hàng loạt**: đổi tên biến/mẫu trong trình soạn thảo, làm sạch dữ liệu (data cleaning).
- **Hỗ trợ đa nền tảng**: có sẵn trong JavaScript *(RegExp, test, match, replace, split)*, Python, Java, C#, PHP, SQL/công cụ phân tích.

## Regex in TypeScript
Chẳng hạn với biểu thức sau: <br>
**`/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month)`**

| Thành phần | Ý nghĩa |
| --- | --- |
| `/.../` | Khai báo Regex trong JS |
| `^` | Bắt đầu chuỗi |
| `[1-9]` | Chữ số đầu tiên từ 1 đến 9 |
| `\d` |  Một chữ số từ 0 đến 9 |
| `{3}` | Lặp lại phần tử trước đó 3 lần |
| `-` | Đơn giản là dấu gạch ngang |
| `0[1-9]` | Tháng từ 1 đến 9 |
| `\|` | Hoặc (OR) |
| `1[0-2]` | Tháng từ 10 đến 12 |
| `(...)` | Gom nhóm biểu thức |
| `$` | Kết thúc chuỗi |

> `.test(month)`: Kiểm tra chuỗi và trả về `true` hoặc `false`

Cấu trúc để biểu thức trên `true` có dạng: **YYYY-MM**