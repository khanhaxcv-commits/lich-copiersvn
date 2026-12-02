/**
 * Màu nền tổng thể của tờ lịch (bìa + 12 trang tháng).
 * Khách chọn ở ô "Màu nền" cạnh tờ lịch; lựa chọn được nhớ trong trình duyệt (localStorage).
 * Muốn đổi màu mặc định cho mọi người xem: sửa DEFAULT_BG bên dưới.
 */
import { useSyncExternalStore } from 'react'
import { asset } from './asset'

export const BG_THEMES = {
  /** Ảnh nền kem + sóng cam ở đáy. Gốc: public/brand/background-print-enhanced.png (3,9 MB);
   *  web dùng bản nén public/brand/web/background.jpg (2320 × 1744, ~300 KB). Sóng cam bám đáy trang, sát footer. */
  anh: {
    label: 'Ảnh nền',
    css: `#fdf0e2 url("${asset('/brand/web/background.jpg')}") center bottom / cover no-repeat`,
  },
  /** Cam đào: hợp với màu cam thương hiệu, chữ cam và khung trắng vẫn nổi rõ */
  dao: {
    label: 'Cam đào',
    css: 'radial-gradient(ellipse 65% 55% at 95% 0%,#ffc999 0%,rgba(255,201,153,0) 70%), radial-gradient(ellipse 55% 50% at 0% 100%,#ffcfa8 0%,rgba(255,207,168,0) 70%), linear-gradient(155deg,#fff6ec 0%,#ffe9d4 50%,#ffdcbd 100%)',
  },
  /** Vàng mai: ấm, đúng không khí Tết, ăn với cành mai */
  mai: {
    label: 'Vàng mai',
    css: 'radial-gradient(ellipse 65% 55% at 95% 0%,#ffe08a 0%,rgba(255,224,138,0) 70%), radial-gradient(ellipse 55% 50% at 0% 100%,#ffe3a6 0%,rgba(255,227,166,0) 70%), linear-gradient(155deg,#fffcf0 0%,#fff2cc 50%,#ffe6ad 100%)',
  },
  /** Hồng đào: mềm, nhẹ nhàng */
  hong: {
    label: 'Hồng đào',
    css: 'radial-gradient(ellipse 65% 55% at 95% 0%,#ffc4b0 0%,rgba(255,196,176,0) 70%), radial-gradient(ellipse 55% 50% at 0% 100%,#ffd0bf 0%,rgba(255,208,191,0) 70%), linear-gradient(155deg,#fff6f1 0%,#ffe6dc 50%,#ffd7c8 100%)',
  },
  /** Nền cũ, gần trắng */
  cu: {
    label: 'Trắng kem',
    css: 'radial-gradient(ellipse 60% 55% at 92% 8%,#ffe8cc 0%,rgba(255,232,204,0) 70%), radial-gradient(ellipse at 25% 45%,#fff 0%,#fffaf5 70%,#fff3e8 100%)',
  },
} as const

export type BgTheme = keyof typeof BG_THEMES

/** Màu nền mặc định khi khách chưa chọn */
export const DEFAULT_BG: BgTheme = 'anh'

/** Đổi tên khoá (v2) để ai đã chọn màu ở bản trước cũng thấy ảnh nền mới */
const STORAGE_KEY = 'lich-copiersvn-bg-v2'

function load(): BgTheme {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v && v in BG_THEMES) return v as BgTheme
  } catch {
    /* trình duyệt chặn localStorage: dùng mặc định */
  }
  return DEFAULT_BG
}

let current: BgTheme = load()
const listeners = new Set<() => void>()

export function setBgTheme(theme: BgTheme) {
  current = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* không lưu được thì chỉ đổi trong lần xem này */
  }
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** Màu nền đang chọn; component tự vẽ lại khi khách đổi màu */
export function useBgTheme(): BgTheme {
  return useSyncExternalStore(subscribe, () => current)
}
