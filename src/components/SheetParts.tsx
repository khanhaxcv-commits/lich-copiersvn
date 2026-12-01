/**
 * Các phần dùng chung của tờ lịch bản ngang: nền, header (logo · tên công ty + slogan · năm), footer.
 * Dùng cho ảnh nền trang tháng (template/Artwork.tsx) và trang bìa (components/Cover.tsx).
 */
import type { CSSProperties, ReactNode } from 'react'
import { DESIGN, PAGE_PAD } from '../lib/design'
import { BRAND } from '../brand'
import { ClockIcon, GlobeIcon, MailIcon, PhoneIcon, PinIcon, TaxIcon } from './icons'
import { asset } from '../lib/asset'

export const NAVY = '#1c2d6b'

/** Chỉ cố định chiều cao, chiều rộng tự theo tỉ lệ ảnh để logo không bị méo */
export function Logo({ height }: { height: number }) {
  return <img src={BRAND.logo} alt={BRAND.logoAlt} draggable={false} style={{ height, width: 'auto' }} />
}

export function Company({ fontSize, sloganSize }: { fontSize: number; sloganSize: number }) {
  return (
    <div className="flex flex-col whitespace-nowrap">
      <div className="leading-none font-extrabold tracking-[0.01em]" style={{ color: NAVY, fontSize }}>
        {BRAND.companyName}
      </div>
      <div
        className="flex items-center gap-[0.5em] leading-none font-semibold text-brand-600"
        style={{ fontSize: sloganSize, marginTop: fontSize * 0.5 }}
      >
        <span className="h-[2px] w-[1.6em] rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
        {BRAND.slogan}
      </div>
    </div>
  )
}

export function At({ x, y, children, style }: { x: number; y: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="absolute" style={{ left: x, top: y, ...style }}>
      {children}
    </div>
  )
}

/** Nền ấm nhẹ, hơi hồng cam ở góc phải trên */
export function DesktopBackground() {
  return (
    <div
      className="absolute inset-0"
      style={{ background: 'radial-gradient(ellipse 60% 55% at 92% 8%,#ffe8cc 0%,rgba(255,232,204,0) 70%), radial-gradient(ellipse at 25% 45%,#fff 0%,#fffaf5 70%,#fff3e8 100%)' }}
    />
  )
}

/* ---------- Dải ruy băng tên công ty (ảnh public/brand/ribbon.png, 2098 × 360) ---------- */
/** Bề ngang ruy băng (px, khung thiết kế): vừa khoảng trống giữa logo và chữ 2027 */
const RIB_W = 636
const RIB_SCALE = RIB_W / 2098
const RIB_H = 360 * RIB_SCALE
/** Dải kem trong ảnh: từ y = 12 đến y = 255 (px ảnh gốc) */
const BAND_TOP = 12 * RIB_SCALE
const BAND_H = (255 - 12) * RIB_SCALE
/** Dời ảnh xuống để dải kem nằm giữa header (cao 100px), thẳng hàng với logo và chữ 2027 */
const RIB_OFFSET = 50 - (BAND_TOP + BAND_H / 2)

/** Tên công ty + slogan đặt trên ảnh dải ruy băng */
function CompanyCentered() {
  return (
    <div className="relative" style={{ width: RIB_W, height: 100 }}>
      <img
        src={asset('/brand/ribbon.png')}
        alt=""
        draggable={false}
        className="pointer-events-none absolute left-0 select-none"
        style={{ top: RIB_OFFSET, width: RIB_W, height: RIB_H, maxWidth: 'none' }}
      />
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center whitespace-nowrap"
        style={{ top: RIB_OFFSET + BAND_TOP, height: BAND_H, paddingBottom: 3 }}
      >
        <div
          className="leading-none font-extrabold tracking-[0.01em] uppercase"
          style={{ fontSize: 24, color: '#e0520a', textShadow: '0 1px 0 rgba(255,255,255,0.9), 0 2px 3px rgba(154,52,18,0.18)' }}
        >
          {BRAND.companyName}
        </div>
        <div className="mt-[9px] flex items-center gap-3 leading-none" style={{ width: 385 }}>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brand-500" />
          <span className="font-semibold text-stone-700" style={{ fontSize: 16.5 }}>
            {BRAND.slogan}
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brand-500" />
        </div>
      </div>
    </div>
  )
}

/** Header 3 cụm cùng chiều cao: logo | tên công ty + slogan | năm 2027 */
export function DesktopHeader({ pad = PAGE_PAD }: { pad?: number } = {}) {
  return (
    /* 3 cột: logo | tên công ty | năm 2027. Hai cột ngoài cùng rộng 1fr nên tên công ty luôn nằm đúng giữa trang */
    <At
      x={pad}
      y={38}
      style={{
        width: DESIGN.desktop.w - pad * 2,
        height: 100,
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        zIndex: 30, // header (2027 + cành mai) luôn nằm trên mọi ảnh của trang
      }}
    >
      <div className="flex justify-start">
        <Logo height={92} />
      </div>
      <CompanyCentered />
      <div className="relative flex justify-end">
        {/* Cành mai + đèn lồng: bám góc phải trên của trang, nằm sau chữ 2027 */}
        <img
          src={asset('/brand/Yellow%20Apricot%20Blossoms%20with%20Red%20Lanterns.png')}
          alt=""
          draggable={false}
          className="pointer-events-none absolute select-none"
          style={{ height: 'auto', width: 214, right: -49, top: 42, maxWidth: 'none', zIndex: 1 }}
        />
        <img
          src={asset('/covers/year.png')}
          alt="2027"
          draggable={false}
          className="relative"
          style={{ height: 90, width: 'auto', zIndex: 2 }}
        />
      </div>
    </At>
  )
}

function FooterDivider() {
  return <span className="h-11 w-px shrink-0 bg-white/60" />
}

export function DesktopFooter() {
  const [hoursDays, hoursTime] = BRAND.hours.split(': ')
  return (
    <div
      className="absolute inset-x-0 bottom-0 flex h-[80px] items-center justify-center gap-[13px] px-4 text-[13.5px] leading-[1.4] font-medium whitespace-nowrap text-white"
      style={{ background: 'linear-gradient(90deg,#f76707 0%,#f97316 50%,#e8590c 100%)' }}
    >
      {/* Mã QR: nền trắng + viền trắng để máy quét đọc được trên nền cam */}
      <div className="shrink-0 rounded-lg bg-white p-1" style={{ width: 68, height: 68 }}>
        <img src={asset('/brand/qr-code-1.png')} alt="Mã QR Copiers Việt Nam" draggable={false} className="block size-full select-none" />
      </div>
      <FooterDivider />
      <ul className="flex flex-col gap-[7px]">
        {BRAND.addresses.map((a) => (
          <li key={a} className="flex items-center gap-[9px]">
            <PinIcon className="shrink-0 text-[13px]" />
            {a}
          </li>
        ))}
      </ul>
      <FooterDivider />
      <div className="flex flex-col gap-[7px]">
        <span className="flex items-center gap-[9px] font-semibold">
          <GlobeIcon className="text-[17px] shrink-0" />
          {BRAND.website}
        </span>
        <span className="flex items-center gap-[9px]">
          <TaxIcon className="text-[17px] shrink-0" />
          <span>
            MST: <b className="font-semibold">{BRAND.taxCode}</b>
          </span>
        </span>
      </div>
      <FooterDivider />
      <div className="flex flex-col gap-[7px]">
        <span className="flex items-center gap-[9px] font-semibold">
          <PhoneIcon className="text-[17px] shrink-0" />
          {BRAND.phones}
        </span>
        <span className="flex items-center gap-[9px]">
          <MailIcon className="text-[17px] shrink-0" />
          {BRAND.email}
        </span>
      </div>
      <FooterDivider />
      <div className="flex items-center gap-2.5">
        <ClockIcon className="text-[24px] shrink-0" />
        <div className="flex flex-col gap-[7px]">
          <span>{hoursDays}</span>
          <span className="font-semibold">{hoursTime}</span>
        </div>
      </div>
    </div>
  )
}
