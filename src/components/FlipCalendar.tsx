import { animate, motion, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DESIGN, PAGE_COUNT, pageLabel, type Side } from '../lib/design'
import { CalendarSheet } from './CalendarSheet'
import type { Variant } from './MonthCalendar'
import { Fa } from './icons'
import { PrintSheet } from './PrintSheet'
import { BG_THEMES, setBgTheme, useBgTheme, type BgTheme } from '../lib/background'

/** Số trang trong cuốn lịch: 0 = bìa trước, 1 = giới thiệu, 2–13 = tháng 1–12, 14 = bìa sau */
type Page = number

/** Trang kế tiếp theo hướng `delta`, null nếu đã ở bìa đầu / bìa cuối */
function shiftPage(page: Page, delta: number): Page | null {
  const next = page + delta
  return next >= 0 && next < PAGE_COUNT ? next : null
}

/**
 * Một lần lật:
 * - dir = 1 (trang sau): tờ hiện tại lật từ 0° → 180° lên trên, lộ ra tờ `target` bên dưới.
 * - dir = -1 (trang trước): tờ `target` lật từ 180° → 0° úp xuống, che tờ hiện tại.
 */
interface Flip {
  dir: 1 | -1
  target: Page
}

const FLIP_DURATION = 0.75
const EASE: [number, number, number, number] = [0.45, 0.05, 0.25, 1]

const DESKTOP_QUERY = '(min-width: 640px)'

/** Chọn bố cục (ngang/dọc) theo màn hình và tính tỉ lệ scale tờ lịch theo bề rộng khung. */
function useSheetLayout(ref: React.RefObject<HTMLDivElement | null>) {
  const [variant, setVariant] = useState<Variant>(() =>
    window.matchMedia(DESKTOP_QUERY).matches ? 'desktop' : 'mobile',
  )
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = () => setVariant(mq.matches ? 'desktop' : 'mobile')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])

  return { variant, scale: width / DESIGN[variant].w }
}

type Layout = ReturnType<typeof useSheetLayout> & { side: Side }

/** Tờ lịch đang lật: mặt trước là trang đang xem, mặt sau là mặt giấy trắng. */
function FlippingSheet({ page, angle, layout }: { page: Page; angle: MotionValue<number>; layout: Layout }) {
  const frontShade = useTransform(angle, [0, 90], [0, 0.45])
  const backShade = useTransform(angle, [90, 180], [0.35, 0])
  const opacity = useTransform(angle, [0, 130, 180], [1, 1, 0])

  return (
    <motion.div
      className="absolute inset-0 z-20"
      style={{ rotateX: angle, transformOrigin: 'top center', transformStyle: 'preserve-3d', opacity }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-2xl" style={{ backfaceVisibility: 'hidden' }}>
        <CalendarSheet page={page} {...layout} />
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black to-black/30"
          style={{ opacity: frontShade }}
        />
      </div>
      <div
        className="absolute inset-0 rounded-2xl bg-gradient-to-b from-stone-100 to-stone-200"
        style={{ backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}
      >
        <motion.div className="absolute inset-0 rounded-2xl bg-black" style={{ opacity: backShade }} />
      </div>
    </motion.div>
  )
}

/** Gáy lịch: thanh treo + các khoen lò xo. */
function Binding() {
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-4 z-30 flex justify-center sm:-top-5">
      <div className="absolute top-1.5 h-3 w-[96%] rounded-full bg-gradient-to-b from-stone-700 to-stone-900 shadow-md sm:h-4" />
      <div className="relative flex w-[90%] justify-between">
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={i}
            className={`h-7 w-1.5 rounded-full bg-gradient-to-r from-stone-400 via-stone-100 to-stone-500 shadow sm:h-9 sm:w-2 ${
              i % 2 ? 'max-sm:hidden' : ''
            }`}
          />
        ))}
      </div>
    </div>
  )
}

/** Nút đổi mặt lịch, xếp dọc */
function SideToggle({ side, onChange }: { side: Side; onChange: (s: Side) => void }) {
  const items: [Side, string, React.ReactNode][] = [
    [
      'front',
      'Mặt trước',
      <Fa key="f" name="notebook" className="text-[22px]" />,
    ],
    [
      'back',
      'Mặt sau',
      <Fa key="b" name="calendar-days" className="text-[22px]" />,
    ],
  ]
  return (
    <div
      role="group"
      aria-label="Mặt lịch"
      className="flex w-[92px] flex-col gap-1.5 rounded-2xl bg-white p-1.5 shadow-md"
    >
      {items.map(([value, label, icon]) => (
        <button
          key={value}
          type="button"
          aria-pressed={side === value}
          onClick={() => onChange(value)}
          className={`flex flex-col items-center gap-1.5 rounded-xl px-1 py-3.5 text-[13px] leading-tight font-semibold transition active:scale-95 ${
            side === value
              ? 'bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow'
              : 'text-brand-600 hover:bg-brand-50'
          }`}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  )
}

/** Ô chọn màu nền tờ lịch, đặt dưới nút đổi mặt */
function BgPicker() {
  const theme = useBgTheme()
  return (
    <label className="flex w-[92px] flex-col items-center gap-1.5 rounded-2xl bg-white p-1.5 pt-2.5 shadow-md">
      <span className="flex items-center gap-1.5 text-[13px] leading-tight font-semibold text-brand-600">
        <Fa name="palette" className="text-[15px]" />
        Màu nền
      </span>
      {/* Ô xem trước màu đang chọn */}
      <span aria-hidden className="block h-7 w-full rounded-lg border border-brand-400/30" style={{ background: BG_THEMES[theme].css }} />
      <span className="relative block w-full">
        <select
          value={theme}
          onChange={(e) => setBgTheme(e.target.value as BgTheme)}
          className="w-full cursor-pointer appearance-none rounded-lg border border-brand-400/40 bg-brand-50 py-1.5 pr-3.5 pl-1 text-[12px] font-semibold tracking-tight text-brand-600 outline-none focus:border-brand-500"
        >
          {(Object.keys(BG_THEMES) as BgTheme[]).map((k) => (
            <option key={k} value={k}>
              {BG_THEMES[k].label}
            </option>
          ))}
        </select>
        {/* Mũi tên tự vẽ (mũi tên mặc định của trình duyệt chiếm chỗ, đè lên chữ) */}
        <Fa name="chevron-down" className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-[9px] text-brand-600" />
      </span>
    </label>
  )
}

export function FlipCalendar() {
  // Mở đầu ở bìa trước
  const [current, setCurrent] = useState<Page>(0)
  const [flip, setFlip] = useState<Flip | null>(null)
  const angle = useMotionValue(0)
  const flipping = useRef(false)
  const stageRef = useRef<HTMLDivElement>(null)

  const sheetLayout = useSheetLayout(stageRef)
  const [side, setSide] = useState<Side>('front')
  /** Khác 0 khi đang xuất PDF: dựng khung in rồi mở hộp thoại in, đóng hộp thoại thì về 0 */
  const [pdfJob, setPdfJob] = useState(0)
  // Điện thoại chỉ có mặt trước
  const layout = { ...sheetLayout, side: sheetLayout.variant === 'desktop' ? side : ('front' as Side) }
  /** Độ hiện của tờ lịch khi đổi mặt (mờ dần → đổi mặt → hiện lại) */
  const sideFade = useMotionValue(1)
  const sideScale = useTransform(sideFade, [0, 1], [0.97, 1])
  const baseShadow = useTransform(angle, [0, 90, 180], [0.3, 0.12, 0])

  /** Bắt đầu một lần lật (đặt góc khởi đầu), trả về false nếu không lật được. */
  const beginFlip = useCallback(
    (target: Page | null, dir: 1 | -1): boolean => {
      if (target === null || flipping.current) return false
      flipping.current = true
      angle.set(dir === 1 ? 0 : 180)
      setFlip({ dir, target })
      return true
    },
    [angle],
  )

  /** Đổi mặt trước / mặt sau: tờ lịch mờ đi, đổi mặt rồi hiện lại */
  const switchSide = async (target: Side) => {
    if (target === side || flipping.current) return
    flipping.current = true
    await animate(sideFade, 0, { duration: 0.16, ease: 'easeIn' })
    setSide(target)
    await animate(sideFade, 1, { duration: 0.24, ease: 'easeOut' })
    flipping.current = false
  }

  /** Chạy animation tới đích (hoàn tất) hoặc quay về (hủy). */
  const settle = useCallback(
    (f: Flip, complete: boolean, duration = FLIP_DURATION) => {
      const end = complete === (f.dir === 1) ? 180 : 0
      const finish = () => {
        if (complete) setCurrent(f.target)
        setFlip(null)
        angle.set(0)
        flipping.current = false
      }
      // Kéo hết cỡ thì tờ lịch đã ở vị trí cuối: không có gì để animate
      if (Math.abs(angle.get() - end) < 0.5) {
        finish()
        return
      }
      animate(angle, end, { duration, ease: EASE, onComplete: finish })
    },
    [angle],
  )

  const goTo = useCallback(
    (target: Page | null, dir: 1 | -1) => {
      if (target === null || !beginFlip(target, dir)) return
      settle({ dir, target }, true)
    },
    [beginFlip, settle],
  )

  const next = useCallback(() => goTo(shiftPage(current, 1), 1), [current, goTo])
  const prev = useCallback(() => goTo(shiftPage(current, -1), -1), [current, goTo])
  /** Nhảy thẳng tới bìa sau / bìa trước (lật một lần, không phải bấm từng trang) */
  const toBackCover = useCallback(() => goTo(current < PAGE_COUNT - 1 ? PAGE_COUNT - 1 : null, 1), [current, goTo])
  const toFrontCover = useCallback(() => goTo(current > 0 ? 0 : null, -1), [current, goTo])

  // Phím tắt
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        next()
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  // Kéo/vuốt: kéo lên = trang sau, kéo xuống = trang trước
  const drag = useRef<{
    startY: number
    lastY: number
    lastT: number
    velocity: number
    flip: Flip | null
  } | null>(null)

  const onPointerDown = (e: React.PointerEvent) => {
    if (flipping.current || e.button !== 0) return
    drag.current = { startY: e.clientY, lastY: e.clientY, lastT: e.timeStamp, velocity: 0, flip: null }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dy = e.clientY - d.startY
    const dt = e.timeStamp - d.lastT
    if (dt > 0) d.velocity = (e.clientY - d.lastY) / dt
    d.lastY = e.clientY
    d.lastT = e.timeStamp

    if (!d.flip) {
      if (Math.abs(dy) < 8) return
      const dir: 1 | -1 = dy < 0 ? 1 : -1
      const target = shiftPage(current, dir)
      if (target === null || !beginFlip(target, dir)) {
        drag.current = null
        return
      }
      d.flip = { dir, target }
    }

    const h = stageRef.current?.offsetHeight ?? 600
    const progress = Math.min(1, Math.max(0, (d.flip.dir === 1 ? -dy : dy) / (h * 0.8)))
    angle.set(d.flip.dir === 1 ? progress * 180 : 180 - progress * 180)
  }

  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    if (!d?.flip) return
    const a = angle.get()
    const progress = d.flip.dir === 1 ? a / 180 : 1 - a / 180
    // vận tốc theo hướng lật (px/ms)
    const v = d.flip.dir === 1 ? -d.velocity : d.velocity
    const complete = v > 0.5 || (progress > 0.35 && v > -0.3)
    const remaining = complete ? 1 - progress : progress
    settle(d.flip, complete, Math.max(0.25, FLIP_DURATION * remaining))
  }

  // Trang nằm dưới và tờ đang lật
  let basePage: Page = current
  let sheetPage: Page | null = null
  if (flip?.dir === 1) {
    basePage = flip.target
    sheetPage = current
  } else if (flip?.dir === -1) {
    basePage = current
    sheetPage = flip.target
  }

  const shown = flip?.target ?? current
  const canPrev = shiftPage(current, -1) !== null
  const canNext = shiftPage(current, 1) !== null

  return (
    <div className="flex w-full flex-col items-center gap-5 sm:gap-7">
      {/* Cuốn lịch */}
      <div
        className="calendar-size relative mt-5"
        style={
          {
            perspective: 2600,
            '--ratio-mobile': DESIGN.mobile.w / DESIGN.mobile.h,
            '--ratio-desktop': DESIGN.desktop.w / DESIGN.desktop.h,
          } as React.CSSProperties
        }
      >
        {/* Các tờ lịch phía sau tạo độ dày */}
        <div className="absolute inset-x-1 top-1.5 -bottom-1.5 rounded-2xl bg-stone-50 shadow-sm" />
        <div className="absolute inset-x-2 top-3 -bottom-3 rounded-2xl bg-stone-100 shadow-lg" />

        <motion.div
          ref={stageRef}
          className="relative h-full w-full cursor-grab touch-none active:cursor-grabbing"
          style={{ opacity: sideFade, scale: sideScale }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <CalendarSheet page={basePage} {...layout} />
            {flip && (
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-black/80 to-transparent"
                style={{ opacity: baseShadow }}
              />
            )}
          </div>
          {sheetPage !== null && <FlippingSheet page={sheetPage} angle={angle} layout={layout} />}
        </motion.div>

        <Binding />

        {/* Đổi mặt lịch + chọn màu nền: cột dọc sát cạnh trái tờ lịch (chỉ bản máy tính) */}
        <div className="absolute top-1/2 right-full mr-5 flex -translate-y-1/2 flex-col gap-3 max-sm:hidden">
          <SideToggle side={side} onChange={switchSide} />
          <BgPicker />
        </div>
      </div>

      {/* Điều khiển */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={toFrontCover}
          disabled={current === 0}
          aria-label="Về bìa trước"
          className="flex h-11 items-center gap-1.5 rounded-full bg-white px-3.5 text-sm font-semibold text-brand-600 shadow-md transition hover:bg-brand-50 active:scale-95 disabled:opacity-40 disabled:hover:bg-white"
        >
          <Fa name="angles-left" />
          <span className="hidden md:inline">Bìa trước</span>
        </button>

        <button
          type="button"
          onClick={prev}
          disabled={!canPrev}
          aria-label="Trang trước"
          className="flex h-11 items-center gap-1 rounded-full bg-white px-4 text-sm font-semibold text-brand-600 shadow-md transition hover:bg-brand-50 active:scale-95 disabled:opacity-40 disabled:hover:bg-white"
        >
          <span aria-hidden>◀</span>
          <span className="hidden sm:inline">Trang trước</span>
        </button>

        {/* Trang đang xem (chỉ năm 2027, không chọn năm) */}
        <div
          aria-live="polite"
          className="flex h-11 min-w-[9.5rem] items-center justify-center rounded-full bg-gradient-to-b from-brand-400 to-brand-600 px-5 text-sm font-bold whitespace-nowrap text-white shadow-md"
        >
          {pageLabel(shown)}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={!canNext}
          aria-label="Trang sau"
          className="flex h-11 items-center gap-1 rounded-full bg-white px-4 text-sm font-semibold text-brand-600 shadow-md transition hover:bg-brand-50 active:scale-95 disabled:opacity-40 disabled:hover:bg-white"
        >
          <span className="hidden sm:inline">Trang sau</span>
          <span aria-hidden>▶</span>
        </button>

        <button
          type="button"
          onClick={toBackCover}
          disabled={current === PAGE_COUNT - 1}
          aria-label="Tới bìa sau"
          className="flex h-11 items-center gap-1.5 rounded-full bg-white px-3.5 text-sm font-semibold text-brand-600 shadow-md transition hover:bg-brand-50 active:scale-95 disabled:opacity-40 disabled:hover:bg-white"
        >
          <span className="hidden md:inline">Bìa sau</span>
          <Fa name="angles-right" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setPdfJob((n) => n + 1)}
        disabled={flip !== null || pdfJob > 0}
        aria-label="Xuất tất cả các trang ra file PDF"
        className="-mt-1 flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-600 shadow-md transition hover:bg-brand-50 active:scale-95 disabled:opacity-40"
      >
        <Fa name="file-pdf" />
        Xuất PDF tất cả các trang
      </button>
      {pdfJob > 0 && <PrintSheet key={pdfJob} onDone={() => setPdfJob(0)} />}

      <p className="text-center text-xs text-stone-500">
        Kéo hoặc vuốt tờ lịch lên để sang trang sau, xuống để về trang trước<span className="hidden sm:inline"> · Phím ← →</span>
      </p>
    </div>
  )
}
