import { asset } from './asset'

/**
 * 12 máy photocopy trong public/copiersvn-products, mỗi tháng một máy (tháng 1 → phần tử đầu tiên).
 * Tên hiển thị lấy từ `name` (tên rút gọn); không có `name` thì lấy từ tên file (bỏ phần đuôi).
 */
export interface Product {
  /** Tên hiển thị dưới ảnh */
  name?: string
  file: string
}

export const PRODUCTS: Product[] = [
  // Tháng 01
  { name: "Máy photocopy đen trắng Ricoh IM3000 - IM3500 - IM4000 - IM5000 - IM6000", file: "Máy photocopy đen trắng Ricoh IM3000 - Ricoh IM3500 - Ricoh IM4000 - Ricoh IM5000 - Ricoh IM6000.png" },
  // Tháng 02
  { name: "Máy photocopy đen trắng Ricoh IM3010 - IM3510 - IM4510 - IM5510 - IM6010 - IM7010", file: "Máy photocopy đen trắng Ricoh IM3010 - Ricoh IM3510 - Ricoh IM4510 - Ricoh IM5510 - Ricoh IM6010 - Ricoh IM7010.webp" },
  // Tháng 03
  { name: "Máy photocopy đen trắng Ricoh IM7000 - IM8000 - IM9000", file: "Máy photocopy đen trắng Ricoh IM7000 - Ricoh IM8000 - Ricoh IM9000.jpg" },
  // Tháng 04
  { name: "Máy photocopy đen trắng Toshiba e-Studio 2028A - 2528A - 3028A - 3528A - 4528A - 5528A - 6528A", file: "Máy photocopy đen trắng Toshiba e-Studio 2028A - Toshiba e-Studio 2528A - Toshiba e-Studio 3028A - Toshiba e-Studio 3528A - Toshiba e-Studio 4528A- Toshiba e-Studio 5528A- Toshiba e-Studio 6528A.webp" },
  // Tháng 05
  { name: "Máy photocopy đen trắng Toshiba e-Studio 6529A - 7529A - 8529A", file: "Máy photocopy đen trắng Toshiba e-Studio 6529A - Toshiba e-Studio 7529A - Toshiba e-Studio 8529A.jpg" },
  // Tháng 06
  { name: "Máy photocopy màu Ricoh IMC2000 - IMC2500 - IMC3000 - IMC3500 - IMC4500 - IMC6000", file: "Máy photocopy màu Ricoh IMC2000 - Ricoh IMC2500 - Ricoh IMC3000 - Ricoh IMC3500 - Ricoh IMC4500 - Ricoh IMC6000.jpg" },
  // Tháng 07
  { name: "Máy photocopy màu Ricoh Pro5300S - Pro5310S", file: "Máy photocopy màu Ricoh Pro5300S - Ricoh Pro5310S.webp" },
  // Tháng 08
  { name: "Máy photocopy màu Toshiba e-Studio 2525AC - 3025AC - 3525AC - 4525AC - 5525AC - 6525AC", file: "Máy photocopy màu Toshiba e-Studio 2525AC - Toshiba e-Studio 3025AC - Toshiba e-Studio 3525AC - Toshiba e-Studio 4525AC - Toshiba e-Studio 5525AC - Toshiba e-Studio 6525AC.png" },
  // Tháng 09
  { name: "Máy photocopy màu Toshiba e-Studio 6527AC - 7527AC", file: "Máy photocopy màu Toshiba e-Studio 6527AC - Toshiba e-Studio 7527AC.jpg" },
  // Tháng 10
  { name: "Máy Photocopy Màu Xerox PrimeLink C9070", file: "Máy Photocopy Màu Xerox PrimeLink C9070.jpg" },
  // Tháng 11
  { name: "Máy siêu tốc Riso ComColor 7150", file: "Máy siêu tốc Riso ComColor 7150.jpg" },
  // Tháng 12
  { name: "Máy siêu tốc Riso SF5130", file: "Máy siêu tốc Riso SF5130.png" },
]

/** Sản phẩm của một tháng (1–12) */
export function productForMonth(month: number): { name: string; src: string } {
  const p = PRODUCTS[(month - 1 + PRODUCTS.length) % PRODUCTS.length]
  return {
    name: p.name ?? p.file.replace(/\.[^.]+$/, ''),
    src: asset(`/copiersvn-products/${encodeURIComponent(p.file)}`),
  }
}
