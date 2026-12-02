import { DESIGN, PAGE_PAD } from '../lib/design'
import { DesktopBackground, DesktopFooter, DesktopHeader } from './SheetParts'
import { asset } from '../lib/asset'

/**
 * Mặt sau của bìa trước (bản ngang): giữ header + footer, phần thân là bộ ảnh hoạt động xếp lệch
 * (3 cột, mỗi ô giữ đúng tỉ lệ ảnh gốc, bo góc). Ảnh đã nén sẵn ở public/gallery/web.
 */
interface Tile {
  src: string
  alt: string
  /** tỉ lệ rộng/cao THẬT của ảnh — ô luôn giữ đúng tỉ lệ này nên ảnh không bị cắt hay méo */
  ratio: number
  /** canh ảnh trong ô (mặc định giữa) — dùng khi ảnh có mép thừa cần bỏ */
  pos?: string
}

const BASE = asset('/gallery')
/** Mỗi cột: các ảnh xếp chồng theo tỉ lệ gốc; độ rộng cột được tính tự động (layoutGrid) */
type Column = { tiles: Tile[] }
const COLUMNS_A: Column[] = [
  {
    tiles: [
      { src: 'web/dji-0811', alt: 'Kho máy photocopy', ratio: 1500 / 844 },
      { src: 'web/dji-0814', alt: 'Bốc xếp máy lên xe', ratio: 1500 / 844 },
    ],
  },
  {
    tiles: [
      { src: 'web/xe-giao-hang', alt: 'Xe giao hàng Copiers Việt Nam', ratio: 1448 / 1086 },
      { src: 'web/dji-1021', alt: 'Kỹ thuật viên bảo trì máy', ratio: 1500 / 844 },
      { src: 'web/ky-thuat', alt: 'Kỹ thuật viên hướng dẫn khách hàng', ratio: 1500 / 844 },
    ],
  },
  {
    tiles: [
      { src: 'web/giao-may', alt: 'Giao máy tận nơi', ratio: 1086 / 1448 },
      { src: 'web/xe-mo-cua', alt: 'Xe Copiers Việt Nam mở cửa sau', ratio: 1448 / 1086 },
      { src: 'web/khach-hang', alt: 'Kỹ thuật viên thao tác trên màn hình máy', ratio: 1500 / 844 },
    ],
  },
]

/** Kiểu B (mặt sau bìa trước): lật ngược thứ tự cột và đảo vị trí ảnh so với kiểu A */
const COLUMNS_B: Column[] = [
  {
    tiles: [
      { src: 'web/khach-hang', alt: 'Kỹ thuật viên thao tác trên màn hình máy', ratio: 1500 / 844 },
      { src: 'web/xe-mo-cua', alt: 'Xe Copiers Việt Nam mở cửa sau', ratio: 1448 / 1086 },
      { src: 'web/giao-may', alt: 'Giao máy tận nơi', ratio: 1086 / 1448 },
    ],
  },
  {
    tiles: [
      { src: 'web/ky-thuat', alt: 'Kỹ thuật viên hướng dẫn khách hàng', ratio: 1500 / 844 },
      { src: 'web/dji-1021', alt: 'Kỹ thuật viên bảo trì máy', ratio: 1500 / 844 },
      { src: 'web/xe-giao-hang', alt: 'Xe giao hàng Copiers Việt Nam', ratio: 1448 / 1086 },
    ],
  },
  {
    tiles: [
      { src: 'web/dji-0814', alt: 'Bốc xếp máy lên xe', ratio: 1500 / 844 },
      { src: 'web/dji-0811', alt: 'Kho máy photocopy', ratio: 1500 / 844 },
    ],
  },
]

/**
 * Mặt sau trang giới thiệu: ảnh đội ngũ (public/gallery/team, bản nén ở team/web).
 * Cột giữa rộng: ảnh cả đoàn + xưởng kỹ thuật; 2 cột hai bên: các ảnh nhỏ (kích thước cột tự tính).
 * Cách chia cột được chọn để lưới cao vừa khít khoảng trống giữa header và footer.
 */
const COLUMNS_TEAM: Column[] = [
  {
    tiles: [
      { src: 'team/web/karaoke', alt: 'Liên hoan văn nghệ', ratio: 439 / 502 },
      { src: 'team/web/bien-1', alt: 'Kỷ niệm bên biển', ratio: 395 / 413 },
      { src: 'team/web/bien-2', alt: 'Kỷ niệm bên biển', ratio: 393 / 478 },
      { src: 'team/web/tam-bien', alt: 'Tắm biển', ratio: 621 / 370 },
    ],
  },
  {
    tiles: [
      { src: 'team/web/doan-du-lich', alt: 'Cả đoàn du lịch', ratio: 1188 / 409 },
      { src: 'team/web/xuong-ky-thuat', alt: 'Đội ngũ tại xưởng kỹ thuật', ratio: 655 / 407 },
    ],
  },
  {
    // ảnh trên cùng là tiệc tối (nửa trên là trời + nhà) vì cành mai + đèn lồng của header phủ lên góc này
    tiles: [
      { src: 'team/web/tiec-toi', alt: 'Tiệc tối cả đoàn', ratio: 1266 / 684 },
      { src: 'team/web/dao-phu-quy', alt: 'Cột mốc đảo Phú Quý', ratio: 618 / 533 },
      // ảnh gốc có dải đen 13px ở mép phải → ô theo phần ảnh thật (392 px), canh trái để bỏ dải đen
      { src: 'team/web/chup-anh-bien', alt: 'Chụp ảnh bên bờ biển', ratio: 392 / 219, pos: 'left center' },
    ],
  },
]

/**
 * Mặt sau bìa sau (tri ân): public/gallery/tri-an-mat-sau (bản nén ở tri-an-mat-sau/web).
 * 4 cột: 3 cột hẹp + 1 cột rộng (bốc xếp máy + xưởng kỹ thuật); kích thước cột tự tính để vừa khít thân trang.
 */
const COLUMNS_TRI_AN_SAU: Column[] = [
  {
    tiles: [
      { src: 'tri-an-mat-sau/web/cheo-sup', alt: 'Chèo SUP trên hồ', ratio: 960 / 1280 },
      { src: 'tri-an-mat-sau/web/cuoi-ngua', alt: 'Cưỡi ngựa dã ngoại', ratio: 1276 / 956 },
      { src: 'tri-an-mat-sau/web/karaoke', alt: 'Liên hoan văn nghệ', ratio: 439 / 502 },
    ],
  },
  {
    tiles: [
      { src: 'tri-an-mat-sau/web/boc-xep-may', alt: 'Bốc xếp máy lên xe giao hàng', ratio: 1920 / 1080 },
      { src: 'tri-an-mat-sau/web/xuong-ky-thuat', alt: 'Đội ngũ tại xưởng kỹ thuật', ratio: 655 / 407 },
    ],
  },
  {
    tiles: [
      { src: 'tri-an-mat-sau/web/van-phong', alt: 'Văn phòng Copiers Việt Nam', ratio: 960 / 1280 },
      { src: 'tri-an-mat-sau/web/kiem-tra-may', alt: 'Kiểm tra máy trước khi giao', ratio: 1080 / 1920 },
    ],
  },
  {
    // ảnh trên cùng có nhiều trời (cành mai + đèn lồng của header phủ lên góc này)
    tiles: [
      { src: 'tri-an-mat-sau/web/sup-ca-nhom', alt: 'Cả nhóm chèo SUP', ratio: 960 / 1280 },
      { src: 'tri-an-mat-sau/web/chuan-bi-sup', alt: 'Chuẩn bị ván SUP', ratio: 960 / 1280 },
      { src: 'tri-an-mat-sau/web/sua-may', alt: 'Kỹ thuật viên sửa máy', ratio: 1920 / 1080 },
    ],
  },
]

const GAP = 12
/** Viền trắng quanh mỗi ảnh (px) */
const BORDER = 5
/** Vùng thân trang dành cho lưới ảnh: dưới đèn lồng của cành mai ở header (đáy ~y 196), trên footer */
const AREA_TOP = 204
const AREA_BOTTOM = 757

/**
 * Tính kích thước lưới để MỌI ảnh giữ đúng tỉ lệ gốc (không cắt, không méo):
 * mỗi cột cao bằng nhau (H), tổng bề ngang các cột vừa đúng bề ngang trang trừ lề.
 * Cột i rộng w_i thì cao = Σ((w_i − 2·BORDER)/ratio + 2·BORDER) + GAP·(n−1) = H
 *   → w_i = (H − c_i) / S_i, với S_i = Σ 1/ratio, c_i = GAP·(n−1) + 2·BORDER·n − 2·BORDER·S_i
 * Σ w_i = W − 2·GAP  →  H = (W − 2·GAP + Σ c_i/S_i) / Σ 1/S_i
 */
function layoutGrid(columns: Column[], width: number, gap = GAP) {
  const S = columns.map((c) => c.tiles.reduce((sum, t) => sum + 1 / t.ratio, 0))
  const C = columns.map((c, i) => gap * (c.tiles.length - 1) + 2 * BORDER * c.tiles.length - 2 * BORDER * S[i])
  const inner = width - gap * (columns.length - 1)
  const H = (inner + C.reduce((sum, c, i) => sum + c / S[i], 0)) / S.reduce((sum, s) => sum + 1 / s, 0)
  const widths = S.map((s, i) => (H - C[i]) / s)
  return { H, widths }
}

/**
 * Cho lưới rộng đúng `width` mà không cao quá `maxH`: nếu cao quá thì làm mọi ô dẹt đi cùng một hệ số k
 * (tỉ lệ ô = tỉ lệ ảnh × k). Ảnh vẫn object-cover nên chỉ bị xén bớt trên/dưới (mỗi bên ≈ (1 − 1/k)/2), không méo.
 */
function fitColumns(columns: Column[], width: number, maxH: number, gap = GAP): Column[] {
  const scaled = (k: number) => columns.map((c) => ({ tiles: c.tiles.map((t) => ({ ...t, ratio: t.ratio * k })) }))
  if (layoutGrid(columns, width, gap).H <= maxH) return columns
  let lo = 1
  let hi = 3
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (layoutGrid(scaled(mid), width, gap).H > maxH) lo = mid
    else hi = mid
  }
  return scaled(hi)
}

/** Lưới ảnh giữ đúng tỉ lệ gốc, rộng đúng `width`; chiều cao tự tính (xem layoutGrid) */
export function PhotoGrid({ columns, width, gap = GAP }: { columns: Column[]; width: number; gap?: number }) {
  const { H, widths } = layoutGrid(columns, width, gap)
  return (
    <div className="flex" style={{ width, height: H, gap }}>
      {columns.map((col, i) => (
        <div key={i} className="flex shrink-0 flex-col" style={{ width: widths[i], gap }}>
          {col.tiles.map((t) => (
            <div
              key={t.src}
              className="box-border shrink-0 overflow-hidden rounded-[14px] bg-white"
              style={{
                width: widths[i],
                height: (widths[i] - 2 * BORDER) / t.ratio + 2 * BORDER,
                border: `${BORDER}px solid #fff`,
                boxShadow: '0 6px 16px rgba(120,60,10,0.18)',
              }}
            >
              <img src={`${BASE}/${t.src}.jpg`} alt={t.alt} draggable={false} className="block size-full rounded-[9px] object-cover" style={t.pos ? { objectPosition: t.pos } : undefined} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Một ô ảnh: rộng `w` (gồm viền), cao theo đúng tỉ lệ ảnh */
function PhotoTile({ src, alt, w, ratio, pos }: { src: string; alt: string; w: number; ratio: number; pos?: string }) {
  return (
    <div
      className="box-border shrink-0 overflow-hidden rounded-[14px] bg-white"
      style={{ width: w, height: tileH(w, ratio), border: `${BORDER}px solid #fff`, boxShadow: '0 6px 16px rgba(120,60,10,0.18)' }}
    >
      <img src={src} alt={alt} draggable={false} className="block size-full rounded-[9px] object-cover" style={pos ? { objectPosition: pos } : undefined} />
    </div>
  )
}
const tileH = (w: number, ratio: number) => (w - 2 * BORDER) / ratio + 2 * BORDER

/**
 * Bìa sau (Tri ân), mặt trước: 4 ảnh (public/gallery/tri-an-mat-truoc/web).
 * Cột trái: ảnh đội ngũ + ảnh showroom (cùng tỉ lệ 16:9, xếp chồng); cột phải: 2 ảnh dọc.
 *  ┌──────────────┬─────┐
 *  │  đội ngũ     │ c   │
 *  ├──────────────┤     │
 *  │  showroom    ├─────┤
 *  │              │ d   │
 *  └──────────────┴─────┘
 * Bề ngang 2 khối (W1 | W2) được tính để hai bên cao bằng nhau; mọi ảnh giữ đúng tỉ lệ gốc.
 */
const TRI_AN_DIR = asset('/gallery/tri-an-mat-truoc/web')
const TRI_AN = {
  team: { src: asset('/brand/doi-ngu-cong-ty-cp-copiers-viet-nam.jpg'), alt: 'Đội ngũ Công ty CP Copiers Việt Nam', ratio: 2048 / 1152 },
  /** Ảnh gốc: tri-an-mat-truoc/DJI_20260808154518_0427_D.JPG (3840 × 2160), bản nén 1600 × 900 */
  showroom: { src: `${TRI_AN_DIR}/doan-du-lich-bien.jpg`, alt: 'Cả đoàn Copiers Việt Nam du lịch biển', ratio: 1600 / 900 },
  /** Ảnh gốc: tri-an-mat-truoc/imgi_54_0cca8912-….jpg (1920 × 1080, ảnh ngang) → cắt dọc 3:4 lấy 2 kỹ thuật viên, 810 × 1080 */
  c: { src: `${TRI_AN_DIR}/ky-thuat-vien-xuong.jpg`, alt: 'Kỹ thuật viên kiểm tra máy tại xưởng', ratio: 810 / 1080 },
  d: { src: `${TRI_AN_DIR}/kiem-tra-may.jpg`, alt: 'Kiểm tra máy trước khi giao', ratio: 1080 / 1920 },
}

export function triAnLayout(width: number, gap = 10) {
  const { team, showroom, c, d } = TRI_AN
  const left = (w1: number) => tileH(w1, team.ratio) + gap + tileH(w1, showroom.ratio)
  const right = (w1: number) => {
    const w2 = width - gap - w1
    return tileH(w2, c.ratio) + gap + tileH(w2, d.ratio)
  }
  // left − right tuyến tính theo w1 → giải từ 2 điểm
  const f = (w1: number) => left(w1) - right(w1)
  const x0 = width * 0.5
  const x1 = width * 0.8
  const w1 = x0 - (f(x0) * (x1 - x0)) / (f(x1) - f(x0))
  return { w1, w2: width - gap - w1, H: left(w1) }
}

export function TriAnPhotos({ width, gap = 10 }: { width: number; gap?: number }) {
  const { team, showroom, c, d } = TRI_AN
  const { w1, w2, H } = triAnLayout(width, gap)
  return (
    <div className="flex" style={{ width, height: H, gap }}>
      <div className="flex shrink-0 flex-col" style={{ width: w1, gap }}>
        <PhotoTile {...team} w={w1} />
        <PhotoTile {...showroom} w={w1} />
      </div>
      <div className="flex shrink-0 flex-col" style={{ width: w2, gap }}>
        <PhotoTile {...c} w={w2} />
        <PhotoTile {...d} w={w2} />
      </div>
    </div>
  )
}

/** Chiều cao lưới ảnh khi rộng `width` */
export function photoGridHeight(columns: Column[], width: number, gap = GAP) {
  return layoutGrid(columns, width, gap).H
}

export function CoverBack({ layout = 'a' }: { layout?: 'a' | 'b' | 'team' | 'tri-an' }) {
  const COLUMNS = { a: COLUMNS_A, b: COLUMNS_B, team: COLUMNS_TEAM, 'tri-an': COLUMNS_TRI_AN_SAU }[layout]
  const { w, h } = DESIGN.desktop
  // Lưới rộng hết lề trang (thẳng mép header/footer); nếu cao quá vùng thân trang thì các ô dẹt đi một chút (fitColumns)
  const avail = AREA_BOTTOM - AREA_TOP
  const gridW = w - PAGE_PAD * 2
  const columns = fitColumns(COLUMNS, gridW, avail)
  const H = photoGridHeight(columns, gridW)
  const left = PAGE_PAD
  // Lưới nằm giữa vùng thân trang theo chiều dọc
  const top = AREA_TOP + Math.max(0, (avail - H) / 2)
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <DesktopBackground image />
      <DesktopHeader />
      <div className="absolute" style={{ left, top }}>
        <PhotoGrid columns={columns} width={gridW} />
      </div>
      <DesktopFooter onImage />
    </div>
  )
}
