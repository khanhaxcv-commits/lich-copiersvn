import { buildMonth, formatLunar, type DayCell } from '../lib/calendar'
import { useLayoutEffect, useRef } from 'react'
import type { Holiday } from '../lib/holidays'
import type { Side } from '../lib/design'

export type Variant = 'desktop' | 'mobile'

/** full: tiêu đề cột bản ngang · en: thứ viết tắt tiếng Anh in dưới (bản ngang) · short: bản điện thoại */
const WEEKDAYS = [
  { full: 'Thứ 2', en: 'Mon', short: 'T2' },
  { full: 'Thứ 3', en: 'Tue', short: 'T3' },
  { full: 'Thứ 4', en: 'Wed', short: 'T4' },
  { full: 'Thứ 5', en: 'Thu', short: 'T5' },
  { full: 'Thứ 6', en: 'Fri', short: 'T6' },
  { full: 'Thứ 7', en: 'Sat', short: 'T7' },
  { full: 'Chủ nhật', en: 'Sun', short: 'CN' },
]

const EN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** Cỡ chữ (px) theo bố cục; tháng 6 hàng dùng cỡ nhỏ hơn để vừa ô. */
const SIZES = {
  desktop: { title: 34, en: 22, head: 18, num: 30, lunar: 16, holiday: 12 },
  desktopCompact: { title: 34, en: 22, head: 18, num: 26, lunar: 14, holiday: 11 },
  mobile: { title: 26, en: 15, head: 13, num: 22, lunar: 11, holiday: 8.5 },
}
/** Chiều cao 1 hàng ngày (px) ở bản ngang (tháng ≤ 5 hàng): 5 hàng + hàng thứ (2 dòng: Thứ 2 / Mon, cao 46px) khớp đúng chiều cao cột phải (524px) */
const ROW_H = 95.2
type Size = (typeof SIZES)['desktop']

function headerColor(i: number): string {
  if (i === 6) return 'bg-gradient-to-b from-sun-500 to-sun-600'
  if (i === 5) return 'bg-gradient-to-b from-sat-500 to-sat-600'
  return 'bg-gradient-to-b from-brand-400 to-brand-600'
}

/**
 * Tên ngày lễ luôn nằm trên 1 dòng, không cắt "...": giữ cỡ chữ gốc nếu vừa ô,
 * dài quá thì tự thu nhỏ cỡ chữ vừa đúng bề ngang ô.
 */
function HolidayName({ holiday, fontSize, className = '' }: { holiday: Holiday; fontSize: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el?.parentElement) return
    const fit = () => {
      el.style.fontSize = `${fontSize}px`
      const box = el.parentElement!
      const pad = parseFloat(getComputedStyle(box).paddingLeft) + parseFloat(getComputedStyle(box).paddingRight)
      const room = box.clientWidth - pad
      if (el.scrollWidth <= room) return
      // Cỡ vừa khít bề ngang ô, rồi làm tròn về dạng x.9px (vd. 10.74 → 10.9);
      // nếu x.9 làm chữ tràn ô thì lùi 1px (vd. 6.35 → 5.9) để tên không bị cắt
      const exact = (fontSize * room) / el.scrollWidth
      let size = Math.floor(exact) + 0.9
      el.style.fontSize = `${size}px`
      while (el.scrollWidth > room && size > 1) {
        size -= 1
        el.style.fontSize = `${size}px`
      }
    }
    fit()
    let alive = true
    document.fonts?.ready.then(() => alive && fit())
    return () => {
      alive = false
    }
  }, [fontSize, holiday.name])
  return (
    <div className={`w-full overflow-hidden text-center ${className}`}>
      <span
        ref={ref}
        className={`inline-block leading-[1.15] font-semibold whitespace-nowrap ${holiday.dayOff ? 'text-sun-600' : 'text-brand-600'}`}
        style={{ fontSize }}
      >
        {holiday.name}
      </span>
    </div>
  )
}

function Cell({ cell, col, size }: { cell: DayCell; col: number; size: Size }) {
  const border = col < 6 ? 'border-r' : ''
  // Ngày của tháng liền kề: để trống (giống mặt có dòng kẻ ghi chú)
  if (cell.outside) return <div className={`border-b border-stone-200 ${border}`} />
  const red = cell.isSunday || cell.isDayOff
  const showAL = cell.day === 1
  const lunarFirst = cell.lunar.day === 1
  const holiday = cell.holidays[0]

  return (
    <div
      className={`relative flex min-h-0 flex-col items-center justify-start overflow-hidden border-b border-stone-200 px-px pt-[7px] text-center ${border}`}
    >
      <div className="flex flex-col items-center gap-0.5">
        <span
          className={`leading-none font-bold ${red ? 'text-sun-500' : 'text-stone-900'}`}
          style={{ fontSize: size.num }}
        >
          {cell.day}
        </span>
        <span
          className={`leading-tight ${
            lunarFirst ? 'font-semibold text-brand-600' : 'text-stone-500'
          }`}
          style={{ fontSize: size.lunar }}
        >
          {formatLunar(cell.lunar)}
          {showAL && ' ÂL'}
        </span>
      </div>
      {/* Mọi ô canh theo mép trên nên số ngày luôn thẳng hàng; tên ngày lễ hiện đủ, được xuống dòng */}
      {holiday && <HolidayName holiday={holiday} fontSize={size.holiday} className="mt-0.5" />}
    </div>
  )
}

/**
 * Ô ngày có dòng kẻ: "số ngày | ngày âm" trên một hàng (cùng cỡ chữ với mặt kia), rồi 1 dòng kẻ để ghi chú;
 * ngày lễ thì ghi tên ngày lễ thay cho dòng kẻ.
 * Ngày của tháng liền kề để trống cho gọn.
 */
function NoteCell({ cell, col, size }: { cell: DayCell; col: number; size: Size }) {
  const border = col < 6 ? 'border-r' : ''
  if (cell.outside) return <div className={`border-b border-stone-200 ${border}`} />
  const red = cell.isSunday || cell.isDayOff
  const lunarFirst = cell.lunar.day === 1
  const holiday = cell.holidays[0]
  return (
    <div className={`relative flex min-h-0 flex-col items-center overflow-hidden border-b border-stone-200 px-0.5 pt-[7%] ${border}`}>
      <div className="flex items-center gap-1 leading-none whitespace-nowrap">
        <span className={`font-bold ${red ? 'text-sun-500' : 'text-stone-900'}`} style={{ fontSize: size.num }}>
          {cell.day}
        </span>
        <span className="w-px bg-stone-300" style={{ height: size.lunar * 1.2 }} />
        <span className={lunarFirst ? 'font-semibold text-brand-600' : 'text-stone-600'} style={{ fontSize: size.lunar }}>
          {formatLunar(cell.lunar)}
        </span>
      </div>
      {holiday ? (
        /* Ngày lễ: thay dòng kẻ bằng tên ngày lễ (cùng màu với mặt có ghi ngày lễ) */
        <div className="absolute inset-x-1 top-[44%]">
          <HolidayName holiday={holiday} fontSize={size.holiday} />
        </div>
      ) : (
        /* 1 dòng kẻ ghi chú: cùng mốc top 44% với tên ngày lễ, cao 1.6em chữ lễ → dòng kẻ nằm ngang chân chữ lễ ở ô bên cạnh */
        <div className="absolute inset-x-2.5 top-[44%] border-b border-stone-300" style={{ height: size.holiday * 1.6 }} />
      )}
    </div>
  )
}

/** Tiêu đề tháng + lưới ngày. Kích thước theo khung cha (đặt chiều cao cho khung cha). */
export function MonthCalendar({
  month,
  year,
  variant,
  side = 'front',
}: {
  month: number
  year: number
  variant: Variant
  /** Mặt sau: ô ngày có dòng kẻ ghi chú */
  side?: Side
}) {
  const data = buildMonth(month, year)
  const desktop = variant === 'desktop'
  // Desktop: chiều cao mỗi hàng cố định (như tháng 5 hàng); tháng 4 hàng thì khung lịch ngắn lại
  const fixedRows = desktop && data.weeks.length <= 5
  const size = desktop ? (data.weeks.length > 5 ? SIZES.desktopCompact : SIZES.desktop) : SIZES.mobile

  return (
    <div className="flex h-full w-full flex-col select-none">
      {/* Tiêu đề tháng: nhãn cam vát nghiêng + nhãn tiếng Anh nền đào nhạt (chữ vẫn đứng thẳng) */}
      <div className={`flex items-center px-1 ${desktop ? 'gap-4 pb-2.5' : 'gap-3 pb-3'}`}>
        <h2
          className="relative leading-none font-extrabold tracking-tight whitespace-nowrap text-white"
          style={{ fontSize: size.title, padding: `${size.title * 0.3}px ${size.title * 0.75}px` }}
        >
          <span
            className="absolute inset-0 -skew-x-[12deg] rounded-[0.35em]"
            style={{ background: 'linear-gradient(180deg,#ff8a3d 0%,#f97316 55%,#ea580c 100%)', boxShadow: '0 4px 10px rgba(234,88,12,0.28)' }}
          />
          <span className="relative">
            Tháng {String(month).padStart(2, '0')} - {year}
          </span>
        </h2>
        <span className="w-[3px] self-stretch rotate-[16deg] rounded-full bg-brand-500/80" style={{ margin: '4px 0' }} />
        <span className="relative leading-none font-semibold whitespace-nowrap text-stone-800" style={{ fontSize: size.en, padding: `${size.en * 0.3}px ${size.en * 1.1}px ${size.en * 0.3}px ${size.en * 0.8}px` }}>
          <span
            className="absolute inset-0 -skew-x-[12deg] rounded-[0.35em]"
            style={{ background: 'linear-gradient(90deg,#fdba74 0%,#fed7aa 40%,#ffe6cc 100%)', boxShadow: 'inset 0 0 0 1px rgba(249,115,22,0.35), 0 3px 8px rgba(234,88,12,0.14)' }}
          />
          <span className="relative">
            {EN_MONTHS[month - 1]} {year}
          </span>
        </span>
      </div>

      <div
        className={`flex min-h-0 flex-col overflow-hidden rounded-xl border border-stone-200 bg-white ${fixedRows ? 'flex-none' : 'flex-1'}`}
      >
        <div className="grid grid-cols-7">
          {WEEKDAYS.map((w, i) => (
            <div
              key={w.full}
              className={`${desktop ? 'py-[6px]' : 'py-2'} text-center leading-none font-semibold text-white ${headerColor(i)} ${
                i < 6 ? 'border-r border-white/30' : ''
              }`}
              style={{ fontSize: size.head }}
            >
              {desktop ? (
                <>
                  {w.full}
                  {/* Thứ viết tắt tiếng Anh ngay dưới */}
                  <span className="mt-[3px] block font-medium opacity-90" style={{ fontSize: '0.72em' }}>
                    {w.en}
                  </span>
                </>
              ) : (
                w.short
              )}
            </div>
          ))}
        </div>
        <div
          className="grid min-h-0 flex-1 grid-cols-7 [&>*:nth-last-child(-n+7)]:border-b-0"
          style={{
            gridTemplateRows: fixedRows
              ? `repeat(${data.weeks.length}, ${ROW_H}px)`
              : `repeat(${data.weeks.length}, minmax(0, 1fr))`,
          }}
        >
          {data.weeks.flat().map((cell, i) => (
            side === 'back' ? (
              <NoteCell key={i} cell={cell} col={i % 7} size={size} />
            ) : (
              <Cell key={i} cell={cell} col={i % 7} size={size} />
            )
          ))}
        </div>
      </div>
    </div>
  )
}
