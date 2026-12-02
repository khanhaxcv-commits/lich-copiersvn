/**
 * Nền tổng thể của tờ lịch.
 *  - Bìa trước + bìa sau (cả mặt trước lẫn mặt sau): ảnh nền COVER_BACKGROUND.
 *    Ảnh đã có dải sóng cam ở đáy nên footer trên bìa không tô nền cam riêng.
 *  - 12 trang tháng: nền chuyển sắc "Cam đào" MONTH_BACKGROUND + footer nền cam.
 */
import { asset } from './asset'

/** Ảnh nền bìa: kem sáng, sóng cam ở đáy trang (nằm dưới footer).
 *  Ảnh gốc: public/brand/background-print-enhanced.png (3,9 MB);
 *  web dùng bản nén public/brand/web/background.jpg (2320 × 1744, ~300 KB). Màu #fdf0e2 hiện trong lúc ảnh chưa tải xong. */
// 100% 100%: ảnh phủ đúng khung tờ lịch (ngang giãn nhẹ ~3% cho khổ 22 × 16), để dải sóng cam ở đáy giữ nguyên độ cao
export const COVER_BACKGROUND = `#fdf0e2 url("${asset('/brand/web/background.jpg')}") center bottom / 100% 100% no-repeat`

/** Nền "Cam đào" của trang tháng: kem nhạt ở góc trái trên → cam đào ở góc phải dưới, thêm 2 quầng màu ở 2 góc */
export const MONTH_BACKGROUND =
  'radial-gradient(ellipse 65% 55% at 95% 0%,#ffc999 0%,rgba(255,201,153,0) 70%), radial-gradient(ellipse 55% 50% at 0% 100%,#ffcfa8 0%,rgba(255,207,168,0) 70%), linear-gradient(155deg,#fff6ec 0%,#ffe9d4 50%,#ffdcbd 100%)'
