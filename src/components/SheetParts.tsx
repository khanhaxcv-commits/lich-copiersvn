/**
 * Các phần dùng chung của tờ lịch bản ngang: nền, header (logo · tên công ty + slogan · năm), footer.
 * Dùng cho ảnh nền trang tháng (template/Artwork.tsx) và trang bìa (components/Cover.tsx).
 */
import type { CSSProperties, ReactNode } from 'react'
import { DESIGN, PAGE_PAD } from '../lib/design'
import { BRAND } from '../brand'
import { ClockIcon, GlobeIcon, MailIcon, PhoneIcon, PinIcon, TaxIcon } from './icons'
import { asset } from '../lib/asset'
import { COVER_BACKGROUND, MONTH_BACKGROUND } from '../lib/background'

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

/** Nền tổng thể của tờ lịch (xem lib/background.ts): image = true → ảnh nền (bìa), còn lại → "Cam đào" (trang tháng) */
export function DesktopBackground({ image = false }: { image?: boolean } = {}) {
  return <div className="absolute inset-0" style={{ background: image ? COVER_BACKGROUND : MONTH_BACKGROUND }} />
}

/* ---------- Tên công ty + slogan ở giữa header ---------- */
/** Tên công ty (chữ cam chuyển sắc) + slogan có nét ngang hai bên. Chữ đứng thẳng, không nghiêng. */
function CompanyCentered() {
  return (
    <div className="flex flex-col items-stretch whitespace-nowrap">
      <div
        className="font-extrabold uppercase"
        style={{
          fontSize: 30,
          letterSpacing: '0.012em',
          lineHeight: 1.2,
          /* Chữ tô bằng background-clip nên phần nào nằm ngoài khung sẽ bị cắt mất.
             Nới khung lên trên 0.4em cho dấu chồng (Ổ, Ầ, Ệ) và bù lại bằng margin âm để vị trí chữ không đổi. */
          padding: '0.4em 0.08em 0.15em',
          margin: '-0.4em -0.08em -0.15em',
          backgroundImage: 'linear-gradient(180deg, #f9822a 0%, #f9822a 30%, #ec5f12 56%, #c9420a 82%, #c9420a 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: '#e0520a', // dự phòng khi trình duyệt không tô được gradient
          /* drop-shadow thay cho text-shadow (text-shadow sẽ đè lên chữ gradient): viền sáng mảnh + bóng ấm rất nhẹ */
          filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.95)) drop-shadow(0 1.5px 2px rgba(154,52,18,0.2))',
          WebkitFontSmoothing: 'antialiased',
          textRendering: 'geometricPrecision',
        }}
      >
        {BRAND.companyName}
      </div>
      <div className="mt-[8px] flex items-center gap-[16px] leading-none">
        <span className="h-[1.5px] flex-1 rounded-full" style={{ background: 'linear-gradient(90deg, rgba(234,88,12,0) 0%, rgba(234,88,12,0.75) 100%)' }} />
        <span className="font-semibold" style={{ fontSize: 18, letterSpacing: '0.02em', color: '#9a3b12' }}>
          {BRAND.slogan}
        </span>
        <span className="h-[1.5px] flex-1 rounded-full" style={{ background: 'linear-gradient(270deg, rgba(234,88,12,0) 0%, rgba(234,88,12,0.75) 100%)' }} />
      </div>
    </div>
  )
}

/** Header dùng chung cho mọi trang (theo header bìa trước): logo | tên công ty + slogan | cành mai (phóng to, không có chữ 2027).
 *  showYear = true: hiện lại chữ 2027 cạnh cành mai (hiện không trang nào dùng, giữ lại để đổi lại khi cần). */
export function DesktopHeader({ pad = PAGE_PAD, showYear = false }: { pad?: number; showYear?: boolean } = {}) {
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
        zIndex: 30, // header (cành mai) luôn nằm trên mọi ảnh của trang
      }}
    >
      <div className="flex justify-start">
        <Logo height={92} />
      </div>
      <CompanyCentered />
      <div className="relative flex justify-end">
        {/* Cành mai + đèn lồng: bám góc phải trên của trang */}
        <img
          src={asset('/brand/Yellow%20Apricot%20Blossoms%20with%20Red%20Lanterns.png')}
          alt=""
          draggable={false}
          className="pointer-events-none absolute select-none"
          style={
            showYear
              ? { height: 'auto', width: 237, right: -49, top: 19, maxWidth: 'none', zIndex: 1 }
              : { height: 'auto', width: 248, right: -49, top: -69, maxWidth: 'none', zIndex: 1 }
          }
        />
        {showYear && (
          /* Ảnh public/brand/year2.png (1875 × 589): cao 80px → rộng ≈ 255px, chừa khoảng trống với tên công ty */
          <img
            src={asset('/brand/year2.png')}
            alt="2027"
            draggable={false}
            className="relative"
            style={{ height: 80, width: 'auto', zIndex: 2 }}
          />
        )}
      </div>
    </At>
  )
}

function FooterDivider() {
  return <span className="h-11 w-px shrink-0 bg-white/60" />
}

/** Footer liên hệ. onImage = true (trang bìa): không tô nền cam vì ảnh nền đã có sẵn dải cam ở đáy */
export function DesktopFooter({ onImage = false }: { onImage?: boolean } = {}) {
  const [hoursDays, hoursTime] = BRAND.hours.split(': ')
  return (
    <div
      className="absolute inset-x-0 bottom-0 flex h-[80px] items-center justify-center gap-[13px] px-4 text-[13.5px] leading-[1.4] font-medium whitespace-nowrap text-white"
      style={onImage ? undefined : { background: 'linear-gradient(90deg,#f76707 0%,#f97316 50%,#e8590c 100%)' }}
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
