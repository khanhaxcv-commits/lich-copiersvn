import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { PAGE_COUNT, type Side } from '../lib/design'
import { CalendarSheet } from './CalendarSheet'

/**
 * Xuất TOÀN BỘ cuốn lịch ra một file PDF: dựng lần lượt từng trang (mặt trước rồi mặt sau) trong một khung ẩn,
 * sau đó mở hộp thoại in của trình duyệt — chọn "Lưu dưới dạng PDF". Mỗi trang là một tờ khổ 22 × 16 cm
 * (khổ giấy do index.css, @media print quy định). PDF là vector: chữ sắc nét, chọn được.
 *
 * Thứ tự: bìa trước (trang giới thiệu — trước, sau), tháng 01 … 12, bìa sau → tổng PAGE_COUNT × 2 trang,
 * xếp theo cặp mặt trước / mặt sau để in hai mặt. Muốn chỉ in mặt trước thì đặt PRINT_SIDES = ['front'].
 */
const PRINT_SIDES: Side[] = ['front', 'back']

/**
 * Tỉ lệ thu tờ lịch 1167 × 849 px thiết kế về 22 × 16 cm (≈ 831,5 × 604,7 px) — hơi nhỏ hơn để không tràn sang trang thứ hai.
 * Dùng CSS zoom (đổi cả kích thước layout) chứ không dùng transform, vì transform khiến trình duyệt cắt trang in sai.
 */
const PRINT_SCALE = 0.712

function waitForImages(root: HTMLElement): Promise<void> {
  const pending = [...root.querySelectorAll('img')].map((img) =>
    img.complete ? Promise.resolve() : new Promise<void>((resolve) => { img.onload = img.onerror = () => resolve() }),
  )
  return Promise.all([...pending, document.fonts?.ready]).then(() => undefined)
}

/**
 * `onDone` được gọi khi hộp thoại in đóng (in xong hoặc bấm Cancel) để gỡ khung in ra khỏi trang.
 * Effect chỉ chạy một lần cho mỗi lần mở — đổi trang trong lúc xem sẽ không mở lại hộp thoại in.
 */
export function PrintSheet({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const root = document.getElementById('print-root')
    if (!root) return
    const oldTitle = document.title
    let cancelled = false
    const finish = () => {
      window.removeEventListener('afterprint', finish)
      document.title = oldTitle
      onDone()
    }
    waitForImages(root).then(() => {
      if (cancelled) return
      // Tên file PDF mặc định lấy từ tiêu đề trang
      document.title = 'Lich 2027 - Copiers Việt Nam'
      window.addEventListener('afterprint', finish)
      requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
    })
    return () => {
      cancelled = true
      window.removeEventListener('afterprint', finish)
      document.title = oldTitle
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createPortal(
    <div id="print-root">
      {Array.from({ length: PAGE_COUNT }, (_, page) =>
        PRINT_SIDES.map((side) => (
          <div key={`${page}-${side}`} className="print-page" style={{ zoom: PRINT_SCALE }}>
            <CalendarSheet page={page} variant="desktop" side={side} scale={1} />
          </div>
        )),
      )}
    </div>,
    document.body,
  )
}
