/**
 * Kích thước khung thiết kế (px) của tờ lịch và vị trí vùng lịch tháng.
 * Toàn bộ tờ lịch dựng bằng HTML/CSS ở kích thước này rồi scale cho vừa màn hình.
 *  - Mặt trước: header, lịch, ảnh sản phẩm, footer
 *  - Mặt sau: giống mặt trước nhưng ảnh sản phẩm thay bằng khung "Ghi chú", ô ngày có dòng kẻ
 */
export type Side = 'front' | 'back'

interface Box {
  x: number
  y: number
  w: number
  h: number
}

/** Lề trái/phải của nội dung tờ lịch (px, bản ngang): mọi khối dùng chung để hai bên đối xứng */
/** Phần lề thêm mỗi bên khi nới khổ 21 → 22 cm: (1167 − 1114) / 2. Nội dung giữ nguyên như khổ 21 cm, chỉ dịch vào giữa */
export const SIDE_EXTRA = 26.5
export const PAGE_PAD = 20 + SIDE_EXTRA

/** Mép trên của header (logo · tên công ty). Đặt thấp (55px) để lỗ đục đóng lò xo khi in không làm rách logo */
export const HEADER_Y = 55

/** Lề trái/phải riêng của trang tháng (hẹp hơn để lịch + cột phải rộng hơn) */
export const MONTH_PAD = PAGE_PAD

export const DESIGN: Record<'desktop' | 'mobile', { w: number; h: number; sides: Record<Side, { calendar: Box }> }> = {
  /** Lịch ngang (máy tính, máy tính bảng) */
  desktop: {
    w: 1167,
    h: 849, // 22 × 16 cm (khổ in ngang); trước là 1114 px = 21 cm, nới thêm 1 cm (lề 2 bên, SIDE_EXTRA) vì in thực tế bị hụt bề ngang
    sides: {
      // Lịch bắt đầu dưới header (HEADER_Y + 100 + khe 16) và kết thúc ở 759.4 (trên footer)
      front: { calendar: { x: MONTH_PAD, y: 171, w: 700, h: 588.4 } },
      back: { calendar: { x: MONTH_PAD, y: 171, w: 700, h: 588.4 } },
    },
  },
  /** Lịch dọc (điện thoại) — không có mặt sau, dùng lại mặt trước */
  mobile: {
    w: 400,
    h: 800,
    sides: {
      front: { calendar: { x: 12, y: 162, w: 376, h: 452 } },
      back: { calendar: { x: 12, y: 162, w: 376, h: 452 } },
    },
  },
}

/** Năm của cuốn lịch */
export const CALENDAR_YEAR = 2027

/** Cuốn lịch: trang 0 = bìa trước (trang giới thiệu "Về Copiers Việt Nam"), 1–12 = tháng 1–12, 13 = bìa sau */
export const PAGE_COUNT = 14

export type PageInfo = { kind: 'cover'; cover: 'front' | 'back' } | { kind: 'month'; month: number; year: number }

export function pageInfo(page: number): PageInfo {
  if (page <= 0) return { kind: 'cover', cover: 'front' }
  if (page >= PAGE_COUNT - 1) return { kind: 'cover', cover: 'back' }
  return { kind: 'month', month: page, year: CALENDAR_YEAR }
}

/** Tên trang hiển thị ở thanh điều khiển */
export function pageLabel(page: number): string {
  const info = pageInfo(page)
  if (info.kind === 'cover') return info.cover === 'front' ? 'Bìa trước' : 'Bìa sau'
  return `Tháng ${String(info.month).padStart(2, '0')}/${info.year}`
}
