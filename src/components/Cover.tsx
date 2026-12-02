/**
 * Trang bìa cuốn lịch dựng bằng HTML/CSS (chữ sắc nét, sửa được nội dung ở COVER_TEXT bên dưới).
 * Bìa trước: "Về Copiers Việt Nam" · Bìa sau: "Tri ân khách hàng".
 * Dùng chung nền, header, trang trí Tết và footer với các trang tháng (SheetParts).
 */
import type { CSSProperties, ReactNode } from 'react'
import { DESIGN, PAGE_PAD } from '../lib/design'
import { AwardIcon, Fa } from './icons'
import type { Variant } from './MonthCalendar'
import { Artwork } from '../template/Artwork'
import { At, DesktopBackground, DesktopFooter, DesktopHeader, NAVY } from './SheetParts'
import { asset } from '../lib/asset'
import { TriAnPhotos } from './CoverBack'

/** Cỡ chữ tiêu đề "Về Copiers Việt Nam" / "Tri ân khách hàng": không lớn hơn tên công ty ở header (30px chữ in hoa) */
const HEADING_SIZE = 28

/**
 * Chữ tiêu đề chuyển màu từ trái qua phải (cam đậm → cam sáng), không viền, không bóng. Dùng cho thẻ <span> (inline).
 * Chữ tô bằng background-clip nên phần nằm ngoài khung bị cắt: nới khung (padding) lên trên 0.32em cho dấu chồng
 * (Ề, Ệ, â, à) và bù bằng margin âm ngang; padding dọc của span inline không làm xê dịch dòng chữ.
 */
const HEADING_GRADIENT: CSSProperties = {
  padding: '0.32em 0.06em 0.14em',
  margin: '0 -0.06em',
  backgroundImage: 'linear-gradient(90deg,#d9480f 0%,#f26b0f 50%,#fd8a25 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: '#ea580c', // dự phòng khi trình duyệt không tô được gradient
}

/** Nội dung chữ trên 2 trang bìa */
const COVER_TEXT = {
  front: {
    photo: asset('/brand/doi-ngu-cong-ty-cp-copiers-viet-nam.jpg'),
    titleLead: 'Về',
    titleMain: 'Copiers Việt Nam',
    ribbon: 'Có thương hiệu. Triệu niềm tin',
    // \n = xuống dòng thành đoạn mới
    body: 'Từ năm 2015, Copiers Việt Nam đồng hành cùng các doanh nghiệp trong việc lựa chọn, sử dụng và duy trì thiết bị văn phòng.\nChúng tôi hướng đến sự ổn định trong vận hành, giá cả cạnh tranh, minh bạch trong giao dịch và trách nhiệm trong từng dịch vụ.',
    products: ['Máy photocopy', 'Máy in', 'Máy scan', 'Máy tính', 'Vật tư, linh kiện'],
  },
  back: {
    photo: asset('/covers/anh-tri-an.jpg'),
    title: 'Tri ân khách hàng',
    ribbon: 'Chân thành cảm ơn Quý khách đã tin tưởng đồng hành cùng Copiers Việt Nam',
    body: 'Từ năm 2015 đến nay, sự tin tưởng và ủng hộ của Quý khách hàng luôn là động lực để Copiers Việt Nam không ngừng nâng cao chất lượng dịch vụ mua bán, cho thuê, sửa chữa, bảo trì và tư vấn thiết bị văn phòng.\nChúng tôi trân trọng từng cơ hội được đồng hành cùng các doanh nghiệp trên hành trình vận hành hiệu quả, ổn định và tiết kiệm chi phí.',
    quote: 'Sự hài lòng của Quý khách là giá trị bền vững của Copiers Việt Nam.',
    thanks: 'Xin chân thành cảm ơn!',
  },
}

/** Khoảng trống thân trang (bản ngang): dưới header, trên footer (footer bắt đầu ở y = 769) */
const BODY_TOP = 161 // ngay dưới header (HEADER_Y 55 + cao 100 + khe 6)
const BODY_BOTTOM = 769
/** Bìa sau: mép trên khối nội dung (tiêu đề "Tri ân khách hàng"), cách chân logo ~60px.
 *  Đáy khối (câu "Xin chân thành cảm ơn!") phải ở trên ~y 670, nơi sóng cam của ảnh nền bắt đầu (phía phải câu) */
const BACK_TOP = 212
/** Bìa trước: vùng của cột phải "Về Copiers Việt Nam" (mép trên tiêu đề → đáy dải sản phẩm).
 *  RIGHT_TOP 252: mép trên con dê (cao hơn tiêu đề ~74px) thẳng hàng mép trên chữ "Chúc Mừng Năm Mới" ở cột trái */
const RIGHT_TOP = 252
/** Bìa trước: cột trái (Chúc Mừng Năm Mới · 2027 · ảnh cửa hàng) thẳng lề trang, rộng tới cách cột phải 24px; cột phải (Về Copiers Việt Nam) */
const FRONT_LEFT_X = PAGE_PAD
const FRONT_LEFT_W = 511
/** Ảnh cửa hàng rộng hết cột trái, giữ tỉ lệ khung 478 × 273 cũ */
const FRONT_PHOTO_H = Math.round((FRONT_LEFT_W * 273) / 478)
const FRONT_RIGHT_X = PAGE_PAD + FRONT_LEFT_W + 24
const RIGHT_BOTTOM = 652
/** Bìa sau: cột chữ | cột ảnh, chia đôi 50/50; cột chữ giãn khoảng cách để cao bằng cột ảnh */
const COL_GAP = 20
/** Bìa sau: cột ảnh bên phải rộng 487px (hẹp hơn cột chữ 80px) để bộ ảnh thấp lại,
 *  cả khối nằm gọn giữa header và dải sóng cam của ảnh nền */
const RIGHT_W = 487
const LEFT_W = DESIGN.desktop.w - PAGE_PAD * 2 - COL_GAP - RIGHT_W

/* ---------- Biểu tượng dịch vụ (Font Awesome Pro) ---------- */
const ServiceIcons = {
  sell: 'cart-shopping',
  rent: 'calendar-clock',
  repair: 'wrench',
  maintain: 'gear',
  advise: 'headset',
}

const SERVICES: [keyof typeof ServiceIcons, string][] = [
  ['sell', 'Mua bán'],
  ['rent', 'Cho thuê'],
  ['repair', 'Sửa chữa'],
  ['maintain', 'Bảo trì'],
  ['advise', 'Tư vấn'],
]

/* ---------- Khối dùng chung ---------- */
function Photo({ src, w, h, radius = 18 }: { src: string; w: number; h: number; radius?: number }) {
  return (
    <div
      className="overflow-hidden border-[5px] border-white bg-white"
      style={{ width: w, height: h, borderRadius: radius, boxShadow: '0 14px 32px rgba(120,60,10,0.22)' }}
    >
      <img src={src} alt="" draggable={false} className="h-full w-full object-cover select-none" style={{ borderRadius: radius - 5 }} />
    </div>
  )
}

/** Tách chữ theo dấu \n thành các đoạn riêng (mỗi đoạn xuống dòng, cách đoạn trên 0.4em) */
function splitParas(text: string) {
  return text.split('\n').map((line, i) => (
    <span key={i} className="block" style={i ? { marginTop: '0.4em' } : undefined}>
      {line}
    </span>
  ))
}

/**
 * Tiêu đề lớn của trang bìa ("Về Copiers Việt Nam", "Tri ân khách hàng"): chữ chuyển màu trái → phải,
 * gạch cam mảnh dưới `underlineWords` chữ đầu. `after`: hình trang trí đứng ngay sau chữ cuối (vd. con dê).
 */
function CoverHeading({ text, underlineWords = 2, after }: { text: string; underlineWords?: number; after?: ReactNode }) {
  const words = text.split(' ')
  const head = words.slice(0, underlineWords).join(' ')
  const rest = words.slice(underlineWords).join(' ')
  return (
    <h1 className="relative leading-none font-extrabold tracking-tight text-brand-500" style={{ fontSize: HEADING_SIZE, paddingBottom: 10 }}>
      {/* Cả tiêu đề tô chung 1 dải màu trái → phải */}
      <span style={HEADING_GRADIENT}>{text}</span>
      {/* Gạch cam mảnh dưới các chữ đầu. Nằm ở lớp riêng (chữ trong suốt, trùng vị trí chữ thật) vì phần tô màu
          chữ bằng background-clip sẽ che mất thanh gạch nếu đặt bên trong. Gạch đậm ở đầu, nhạt dần về cuối */}
      <span aria-hidden className="pointer-events-none absolute top-0 left-0 whitespace-nowrap text-transparent select-none">
        <span className="relative">
          {head}
          <span
            className="absolute left-0 rounded-full"
            style={{ bottom: -4, width: '100%', height: 3, background: 'linear-gradient(90deg,#ea580c 0%,#f97316 65%,rgba(249,115,22,0.25) 100%)' }}
          />
        </span>
        {rest && ` ${rest}`}
        {after}
      </span>
    </h1>
  )
}

/** Đoạn văn; bar = false: bỏ gạch dọc cam bên trái (dùng ở "Về Copiers Việt Nam" bìa trước) */
function Paragraph({ children, fontSize, bar = true }: { children: ReactNode; fontSize: number; bar?: boolean }) {
  return (
    <p className={`font-medium text-stone-700 ${bar ? 'border-l-[3px] border-brand-500 pl-[0.9em]' : ''}`} style={{ fontSize, lineHeight: 1.55 }}>
      {children}
    </p>
  )
}

function ServiceCards({ size }: { size: number }) {
  return (
    <div className="grid grid-cols-5" style={{ gap: size * 0.14 }}>
      {SERVICES.map(([icon, label]) => (
        <div
          key={icon}
          className="flex flex-col items-center rounded-xl border border-brand-400/30 bg-white text-center"
          style={{ padding: `${size * 0.16}px 4px ${size * 0.14}px`, boxShadow: '0 4px 12px rgba(234,88,12,0.10)' }}
        >
          <span className="flex items-center justify-center text-brand-500" style={{ height: size * 0.36, fontSize: size * 0.34 }}>
            <Fa name={ServiceIcons[icon]} />
          </span>
          <span className="font-bold whitespace-nowrap text-[#b8430f]" style={{ fontSize: size * 0.17, lineHeight: 1.2, marginTop: size * 0.07 }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

function ProductPill({ fontSize }: { fontSize: number }) {
  return (
    <div
      className="flex items-center justify-center gap-[0.55em] rounded-xl border border-brand-400/30 bg-[#fff1e4] font-bold whitespace-nowrap"
      style={{ fontSize, padding: '0.55em 1em', color: '#3b2a20' }}
    >
      {COVER_TEXT.front.products.map((p) => (
        <span key={p} className="flex items-center gap-[0.55em]">
          <span className="text-brand-500">•</span>
          {p}
        </span>
      ))}
    </div>
  )
}

function QuotePill({ fontSize }: { fontSize: number }) {
  return (
    <div
      className="flex items-center justify-center gap-[0.5em] rounded-full font-semibold text-white"
      style={{ fontSize, padding: '0.6em 1.1em', background: 'linear-gradient(90deg,#f76707,#f97316 55%,#ea580c)', boxShadow: '0 6px 14px rgba(234,88,12,0.25)' }}
    >
      <span className="leading-none" style={{ fontSize: '1.6em' }}>“</span>
      {COVER_TEXT.back.quote}
      <span className="leading-none" style={{ fontSize: '1.6em' }}>”</span>
    </div>
  )
}

/** Bản ngang, mặt trước bìa sau: câu trích + 5 dịch vụ gộp chung một khung */
function QuoteServicesCard({ size }: { size: number }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-brand-400/40 bg-white"
      style={{ boxShadow: '0 6px 16px rgba(234,88,12,0.14)' }}
    >
      <div
        className="flex items-center justify-center gap-[0.4em] whitespace-nowrap text-white"
        /* Khung rộng 525px: chữ 14px + lề 0.8em để câu trích luôn nằm gọn trên 1 dòng */
        style={{ fontSize: 14, padding: '0.75em 0.8em', fontWeight: 600, background: 'linear-gradient(90deg,#f76707,#f97316 55%,#ea580c)' }}
      >
        <span className="leading-none" style={{ fontSize: '1.6em' }}>“</span>
        {COVER_TEXT.back.quote}
        <span className="leading-none" style={{ fontSize: '1.6em' }}>”</span>
      </div>
      <div className="grid grid-cols-5">
        {SERVICES.map(([icon, label], i) => (
          <div
            key={icon}
            className={`flex flex-col items-center text-center ${i < SERVICES.length - 1 ? 'border-r border-brand-400/25' : ''}`}
            style={{ padding: `${size * 0.16}px 4px ${size * 0.14}px` }}
          >
            <span className="flex items-center justify-center text-brand-500" style={{ height: size * 0.36, fontSize: size * 0.34 }}>
              <Fa name={ServiceIcons[icon]} />
            </span>
            <span className="font-bold whitespace-nowrap text-[#b8430f]" style={{ fontSize: size * 0.17, lineHeight: 1.2, marginTop: size * 0.07 }}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Thanks({ fontSize, color = NAVY }: { fontSize: number; color?: string }) {
  return (
    <div className="flex items-center justify-center gap-[0.7em] font-extrabold" style={{ fontSize, color }}>
      <span className="h-[2px] w-[2.4em] rounded-full bg-brand-500" />
      {COVER_TEXT.back.thanks}
      <span className="h-[2px] w-[2.4em] rounded-full bg-brand-500" />
    </div>
  )
}

function DesktopCover({ cover }: { cover: 'front' | 'back' }) {
  const { w, h } = DESIGN.desktop
  const t = COVER_TEXT
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <DesktopBackground image />
      <DesktopHeader />

      {cover === 'front' ? (
        <>
          {/* Cột trái gồm 3 khối xếp dọc, cả cột căn giữa theo chiều dọc giữa header và footer:
              1. Chữ "Chúc Mừng Năm Mới"  2. Chữ "2027" (2 ảnh chữ căn giữa theo bề ngang cột)  3. Ảnh đội ngũ + ô "10+ Năm kinh nghiệm"
              (đã bỏ khối cam lệch góc sau ảnh; vị trí các khối giữ nguyên như trước) */}
          <At
            x={FRONT_LEFT_X}
            y={BODY_TOP}
            style={{ width: FRONT_LEFT_W, height: BODY_BOTTOM - BODY_TOP, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            {/* Khối 1: Chúc Mừng Năm Mới (ảnh 2062 × 474) + 2 chùm pháo hoa trang trí */}
            <div className="relative mx-auto" style={{ width: 360 }}>
              {/* Pháo hoa trái (public/brand/phaohoa2.png): sát mép trái trang, ngang đầu chữ "Chúc", cách logo ~27px */}
              <img
                src={asset('/brand/phaohoa2.png')}
                alt=""
                aria-hidden
                draggable={false}
                className="pointer-events-none absolute select-none"
                style={{ left: -71, top: 2, width: 66, height: 'auto', maxWidth: 'none' }}
              />
              <img
                src={asset(`/gallery/${encodeURIComponent('Chúc Mừng Năm Mới Đỏ Rực.png')}`)}
                alt="Chúc Mừng Năm Mới"
                draggable={false}
                className="relative block select-none"
                style={{ width: 360, height: 'auto' }}
              />
              {/* Pháo hoa phải (public/brand/phaohoa1.png): ngay sau chữ "Mới", thấp hơn một chút */}
              <img
                src={asset('/brand/phaohoa1.png')}
                alt=""
                aria-hidden
                draggable={false}
                className="pointer-events-none absolute select-none"
                style={{ left: 355, top: 47, width: 50, height: 'auto', maxWidth: 'none' }}
              />
            </div>
            {/* Khối 2: 2027 (ảnh public/brand/year2.png, 1875 × 589) */}
            <img
              src={asset('/brand/year2.png')}
              alt="2027"
              draggable={false}
              className="mx-auto block select-none"
              style={{ width: 357, height: 'auto', marginTop: 10 }}
            />
            {/* Khối 3: ảnh đội ngũ. paddingBottom cho ô "10+" thò xuống 38px */}
            <div style={{ marginTop: 30, paddingBottom: 38 }}>
              {/* ảnh ngang 16:9 → khung chữ nhật đúng tỉ lệ để thấy trọn ảnh */}
              <div className="relative" style={{ width: FRONT_LEFT_W, height: FRONT_PHOTO_H }}>
                <div className="relative">
                  <Photo src={t.front.photo} w={FRONT_LEFT_W} h={FRONT_PHOTO_H} radius={12} />
                </div>
                {/* ô thông tin chữ nhật đè góc dưới trái ảnh */}
                <div
                  className="absolute flex items-center gap-3 rounded-xl bg-white"
                  style={{ left: 16, bottom: -38, padding: '12px 24px 12px 16px', boxShadow: '0 10px 26px rgba(120,60,10,0.2)' }}
                >
                  <AwardIcon className="shrink-0 text-[40px] text-brand-500" />
                  <div className="leading-tight whitespace-nowrap">
                    <div className="text-[26px] leading-none font-extrabold" style={{ color: '#ea580c' }}>10+</div>
                    <div className="mt-1 text-[15px] font-medium text-stone-600">Năm kinh nghiệm</div>
                  </div>
                </div>
              </div>
            </div>
          </At>
          {/* Cột phải: bắt đầu ở y 240, nằm trên phần sóng cam của ảnh nền (không quá RIGHT_BOTTOM).
              3 khối cách đều nhau 30px: (tiêu đề + đoạn văn sát nhau 12px) · 5 ô dịch vụ · dải sản phẩm */}
          <At x={FRONT_RIGHT_X} y={RIGHT_TOP} style={{ width: DESIGN.desktop.w - PAGE_PAD - FRONT_RIGHT_X, maxHeight: RIGHT_BOTTOM - RIGHT_TOP }}>
            <div className="flex flex-col gap-[30px]">
              {/* Tiêu đề + đoạn mô tả đi liền nhau */}
              <div className="flex flex-col gap-[12px]">
              <CoverHeading
                text={`${t.front.titleLead} ${t.front.titleMain}`}
                after={
                  /* Con dê (năm Đinh Mùi 2027, public/brand/1_orange.png): đứng ngay sau chữ "Nam", chân ngang chân tiêu đề */
                  <img
                    src={asset('/brand/1_orange.png')}
                    alt=""
                    draggable={false}
                    className="absolute select-none"
                    style={{ left: 'calc(100% + 22px)', bottom: -2, width: 110, height: 'auto', maxWidth: 'none' }}
                  />
                }
              />
              <Paragraph fontSize={15.5} bar={false}>{splitParas(t.front.body)}</Paragraph>
              </div>
              <ServiceCards size={100} />
              <ProductPill fontSize={14} />
            </div>
          </At>
        </>
      ) : (
        <>
          {/* Hai cột cùng mép trên (ngang tiêu đề Tri ân khách hàng) và cùng đáy; lời cảm ơn ở giữa trang bên dưới */}
          {/* Cả khối nội dung bắt đầu ở BACK_TOP (chừa khoảng thoáng dưới header); câu "Xin chân thành cảm ơn!" ở cuối khối
              nằm trên nền kem, không lẫn vào dải sóng cam của ảnh nền */}
          <At x={PAGE_PAD} y={BACK_TOP} style={{ width: DESIGN.desktop.w - PAGE_PAD * 2, display: 'flex', flexDirection: 'column' }}>
            <div className="grid items-stretch" style={{ gridTemplateColumns: `${LEFT_W}px ${RIGHT_W}px`, columnGap: COL_GAP }}>
              <div className="flex flex-col justify-between gap-5">
                {/* Tiêu đề + đoạn mô tả đi liền nhau (cùng kiểu với "Về Copiers Việt Nam" ở bìa trước, không có con dê) */}
                <div className="flex flex-col gap-[12px]">
                  <CoverHeading text={t.back.title} />
                  <Paragraph fontSize={15.5} bar={false}>{splitParas(t.back.body)}</Paragraph>
                </div>
                <QuoteServicesCard size={100} />
                <ProductPill fontSize={14} />
              </div>
              {/* Cột phải: ảnh đội ngũ + 3 ảnh tri ân (giữ đúng tỉ lệ ảnh gốc) */}
              <div className="flex items-start">
                <TriAnPhotos width={RIGHT_W} />
              </div>
            </div>
            <div className="mt-[16px]">
              <Thanks fontSize={22} color="#ea580c" />
            </div>
          </At>
        </>
      )}

      <DesktopFooter onImage />
    </div>
  )
}

/* ---------- Bản dọc (điện thoại): dùng chung header + footer với trang tháng bản dọc ---------- */
function MobileCover({ cover }: { cover: 'front' | 'back' }) {
  const { w, h, sides } = DESIGN.mobile
  const c = sides.front.calendar
  const t = COVER_TEXT
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <div className="absolute inset-0">
        <Artwork variant="mobile" side="front" guide={false} />
      </div>
      <div className="absolute flex flex-col gap-2.5" style={{ left: c.x, top: c.y, width: c.w, height: c.h }}>
        <Photo src={cover === 'front' ? t.front.photo : t.back.photo} w={c.w} h={168} radius={14} />
        {cover === 'front' ? (
          <>
            <h1 className="leading-none font-extrabold" style={{ fontSize: 25 }}>
              <span style={{ color: NAVY }}>{t.front.titleLead} </span>
              <span className="text-brand-500">{t.front.titleMain}</span>
            </h1>
            <Paragraph fontSize={11.5}>{splitParas(t.front.body)}</Paragraph>
            <ServiceCards size={68} />
          </>
        ) : (
          <>
            <h1 className="leading-none font-extrabold text-brand-500" style={{ fontSize: 25 }}>
              {t.back.title}
            </h1>
            <Paragraph fontSize={11}>{splitParas(t.back.body)}</Paragraph>
            <QuotePill fontSize={10} />
            <Thanks fontSize={15} />
          </>
        )}
      </div>
    </div>
  )
}

export function Cover({ cover, variant }: { cover: 'front' | 'back'; variant: Variant }) {
  return variant === 'desktop' ? <DesktopCover cover={cover} /> : <MobileCover cover={cover} />
}
