# Lịch Copiers Việt Nam 2027 — ghi chú cho người làm

## Quy tắc thiết kế theo yêu cầu khách

- **KHÔNG dùng chữ nghiêng (italic) ở bất kỳ đâu.** Khách kiêng chữ nghiêng.
  - Không dùng class `italic`, `font-style: italic` hay `oblique` cho chữ.
  - Không vát chữ bằng `skew` (nếu chỉ vát khung nền phía sau thì được, nhưng chữ bên trên phải đứng thẳng — như tiêu đề "Tháng 01 - 2027" trong `MonthCalendar.tsx`).
  - Khi thêm ảnh có chữ (banner, ảnh AI…), kiểm tra chữ trong ảnh cũng không bị nghiêng.

## Đồng bộ cỡ chữ giữa các tháng

- **Mọi tháng phải dùng chung một cỡ chữ** (tiêu đề, thứ, số ngày, ngày âm, tên ngày lễ). Khách yêu cầu đồng bộ: không được tháng này chữ to, tháng kia chữ nhỏ.
  - Không tự thêm bộ cỡ chữ riêng cho tháng có 6 hàng (hay bất kỳ tháng nào). Tháng 6 hàng (vd. tháng 05, 08/2027) vẫn dùng đúng cỡ chữ như tháng 5 hàng.
  - Nguyên tắc "cái gì cũng phải đồng bộ" áp dụng cho mọi thành phần lặp lại giữa các trang (khoảng cách, màu, cỡ chữ, vị trí).

## Cách làm khi sửa giao diện

1. **Làm đúng yêu cầu trước**, không tự ý thêm/bớt.
2. **Kiểm tra lại bằng mắt** (chụp ảnh/xem bản chạy) sau khi sửa.
3. Nếu đã làm đúng yêu cầu nhưng giao diện bị xấu (vd. tên ngày lễ sát mép dưới ô, chữ chạm dòng kẻ, lệch hàng…): **không được tự sửa thêm**. Phải báo cho người làm biết chỗ nào xấu, đưa ra các phương án sửa kèm ưu/nhược điểm, rồi cùng chọn phương án trước khi động vào code.
