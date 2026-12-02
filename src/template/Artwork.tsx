/**
 * Phần trang trí của trang tháng (header, ảnh sản phẩm / khung ghi chú, footer, trang trí Tết), dựng bằng HTML/CSS.
 * Lịch tháng được CalendarSheet đặt chồng lên vùng lịch (lib/design.ts).
 * Xem riêng phần trang trí: chạy `npm run dev` rồi mở /design/template.html?v=desktop (hoặc v=mobile; &side=back
 * cho mặt sau, &guide=1 để thấy vùng lịch).
 */
import { BRAND } from '../brand'
import { ClockIcon, GlobeIcon, PenIcon, PhoneIcon, PinIcon } from '../components/icons'
import type { Variant } from '../components/MonthCalendar'
import { At, Company, DesktopBackground, DesktopFooter, DesktopHeader, Logo } from '../components/SheetParts'
import { DESIGN, MONTH_PAD, type Side } from '../lib/design'
import { productForMonth } from '../lib/products'

/** Khung sản phẩm của tháng: ảnh máy ở trên, tên sản phẩm ở dưới (hình chữ nhật bo góc) */
function ProductCard({ w, h, month }: { w: number; h: number; month: number }) {
  const product = productForMonth(month)
  const captionH = 140
  return (
    <div
      className="flex flex-col overflow-hidden rounded-xl border border-brand-400/70 bg-white"
      style={{ width: w, height: h, boxShadow: '0 6px 18px rgba(234,88,12,0.10)' }}
    >
      <div className="relative min-h-0 flex-1" style={{ background: 'linear-gradient(180deg,#f3f6fa 0%,#eef2f6 100%)' }}>
        <img
          src={product.src}
          alt={product.name}
          draggable={false}
          className="absolute inset-0 size-full object-contain p-5"
          style={{ mixBlendMode: 'multiply' }}
        />
      </div>
      <div
        className="flex shrink-0 items-center justify-center border-t-[3px] border-brand-500 bg-white px-5 text-center"
        style={{ height: captionH }}
      >
        <p className="leading-snug font-bold [text-wrap:balance]" style={{ color: '#111111', fontSize: 20 }}>
          {product.name}
        </p>
      </div>
    </div>
  )
}

/** Khung "Ghi chú" mặt sau: thanh tiêu đề cam + phần thân có dòng kẻ */
function NotesPanel({ w, h, headerH, lineGap, fontSize }: { w: number; h: number; headerH: number; lineGap: number; fontSize: number }) {
  const lines = Math.floor((h - headerH - lineGap * 0.4) / lineGap)
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-brand-400/70 bg-[#fffaf3]" style={{ width: w, height: h, boxShadow: '0 6px 18px rgba(234,88,12,0.10)' }}>
      <div
        className="flex shrink-0 items-center gap-3 bg-gradient-to-b from-brand-400 to-brand-600 px-5 font-bold text-white"
        style={{ height: headerH, fontSize }}
      >
        <PenIcon className="shrink-0 text-[1.35em]" />
        Ghi chú
      </div>
      <div className="relative flex-1 px-5">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="absolute inset-x-5 border-b border-stone-300" style={{ top: lineGap * (i + 1) }} />
        ))}
      </div>
    </div>
  )
}

/** Khe giữa khung lịch và cột phải */
const RIGHT_GAP = 16

/** Cột phải (ảnh sản phẩm / ghi chú): bắt đầu sau khung lịch + khe RIGHT_GAP, kết thúc cách mép phải đúng MONTH_PAD */
const RIGHT_X = DESIGN.desktop.sides.front.calendar.x + DESIGN.desktop.sides.front.calendar.w + RIGHT_GAP
const RIGHT_W = DESIGN.desktop.w - MONTH_PAD - RIGHT_X
/** Cột phải thẳng hàng với lưới lịch: mép trên = mép trên lưới (dưới dải tiêu đề tháng cao 64.4px), mép dưới = đáy khung lịch */
const CAL = DESIGN.desktop.sides.front.calendar
const RIGHT_Y = CAL.y + 64.4
const RIGHT_H = CAL.y + CAL.h - RIGHT_Y

function DesktopArtwork({ side, month }: { side: Side; month: number }) {
  const { w, h } = DESIGN.desktop
  return (
    <div className="relative overflow-hidden bg-white" style={{ width: w, height: h }}>
      <DesktopBackground />

      {/* Header: logo · tên công ty + slogan */}
      <DesktopHeader pad={MONTH_PAD} />

      {/* Mặt trước: ảnh sản phẩm · Mặt sau: khung ghi chú (thẳng hàng với lưới lịch) */}
      {side === 'front' ? (
        <At x={RIGHT_X} y={RIGHT_Y}>
          <ProductCard w={RIGHT_W} h={RIGHT_H} month={month} />
        </At>
      ) : (
        <At x={RIGHT_X} y={RIGHT_Y}>
          <NotesPanel w={RIGHT_W} h={RIGHT_H} headerH={38} lineGap={40} fontSize={20} />
        </At>
      )}


      {/* Footer: dải cam phẳng chia cột · Địa chỉ | website | điện thoại + email | giờ làm việc */}
      <DesktopFooter />
    </div>
  )
}

/** Bản điện thoại chỉ có mặt trước */
function MobileArtwork() {
  const { w, h } = DESIGN.mobile
  return (
    <div className="relative overflow-hidden bg-white" style={{ width: w, height: h }}>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 30% at 95% 4%,#ffe8cc 0%,rgba(255,232,204,0) 70%), #fffaf5' }} />
      <svg className="absolute inset-0" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden>
        <path d={`M0 636 C110 658 230 624 400 612 V${h} H0Z`} fill="#fed7aa" opacity="0.7" />
        <path d={`M0 652 C120 670 250 640 400 630 V${h} H0Z`} fill="#f97316" />
      </svg>

      <At x={8} y={24}>
        <Logo height={86} />
      </At>
      <At x={16} y={118}>
        <Company fontSize={14} sloganSize={11} />
      </At>

      <div className="absolute inset-x-0 bottom-0 flex h-[150px] flex-col justify-center gap-1 px-4 text-[11.5px] leading-snug text-white">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold"><PhoneIcon className="text-[16px] shrink-0" />{BRAND.phones}</span>
        <span className="flex items-center gap-1.5"><GlobeIcon className="text-[16px] shrink-0" />{BRAND.website} · {BRAND.email}</span>
        <span className="flex items-center gap-1.5"><ClockIcon className="text-[16px] shrink-0" />{BRAND.hours}</span>
        {BRAND.addresses.map((a) => (
          <span key={a} className="flex items-center gap-1.5"><PinIcon className="text-[16px] shrink-0" />{a}</span>
        ))}
        <span className="pl-[22px]">MST: <b>{BRAND.taxCode}</b></span>
      </div>
    </div>
  )
}

/** Ảnh nền + (tuỳ chọn) khung đỏ đánh dấu vùng lịch để kiểm tra */
export function Artwork({ variant, side, guide, month = 1 }: { variant: Variant; side: Side; guide: boolean; month?: number }) {
  const c = DESIGN[variant].sides[side].calendar
  return (
    <div className="relative w-fit" data-artwork>
      {variant === 'desktop' ? <DesktopArtwork side={side} month={month} /> : <MobileArtwork />}
      {guide && (
        <div
          className="absolute flex items-center justify-center border-2 border-dashed border-red-500 bg-red-500/10 text-lg font-bold text-red-600"
          style={{ left: c.x, top: c.y, width: c.w, height: c.h }}
        >
          VÙNG LỊCH
        </div>
      )}
    </div>
  )
}
