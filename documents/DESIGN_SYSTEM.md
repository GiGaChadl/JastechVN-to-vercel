# Jastech Website — Design System

Tài liệu mô tả hệ thống giao diện **đang có** trong code (nhánh `experiment/new-ui`, tách từ commit `a095eb1`).
Mục đích: làm mốc chung khi thiết kế giao diện mới, và chỉ ra những chỗ đang chưa nhất quán cần dọn.

Nguồn sự thật:

| Thứ                       | File                                                   |
| ------------------------- | ------------------------------------------------------ |
| Token màu, radius (CSS)   | `src/app/globals.css`                                  |
| Thang màu, font, keyframe | `tailwind.config.ts`                                   |
| Font (next/font)          | `src/app/layout.tsx`                                   |
| Cấu hình shadcn           | `components.json` (style `base-luma`, icon `lucide`)   |
| Component giao diện       | `src/components/{layout,sections,ui}/`                 |
| Nội dung song ngữ         | `src/messages/ja.json`, `src/messages/en.json`         |

---

## 1. Nguyên tắc

1. **Tin cậy kiểu Nhật**: bố cục gọn, khoảng trắng rộng, chữ rõ ràng, không lòe loẹt. Khách hàng là doanh nghiệp Nhật (B2B).
2. **Song ngữ ngang hàng**: mọi chữ hiển thị đi qua `next-intl`, không hard-code. Bố cục phải chịu được câu tiếng Nhật dài, không có khoảng trắng để ngắt dòng.
3. **Hiệu ứng có chừng mực**: hiệu ứng dùng để nhấn mạnh (hero, card), không được che nội dung. Luôn tôn trọng `prefers-reduced-motion`.
4. **Nền tối ở hai đầu, nền sáng ở giữa**: hero và CTA/footer dùng nền navy/slate-900; các section nội dung dùng trắng hoặc `slate-50`.

---

## 2. Màu sắc

### 2.1 Bảng màu thương hiệu (`tailwind.config.ts`)

| Vai trò     | Class Tailwind                 | Giá trị chính                        | Dùng cho                                                    |
| ----------- | ------------------------------ | ------------------------------------ | ----------------------------------------------------------- |
| Primary     | `primary`, `primary-50…900`    | `hsl(221.2 83.2% 53.3%)` ≈ `#2563eb` | Nút chính, eyebrow, link hover, focus ring                  |
| Navy        | `navy`, `navy-50…900`          | `#1e3a5f`                            | Tiêu đề section (`text-navy`), nền footer, gradient CTA     |
| Accent      | `accent`, `accent-50…900`      | `#06b6d4` (cyan)                     | Số liệu nổi bật, icon nhỏ, `focus:ring-accent` trong form   |
| Neutral     | `slate-*` (mặc định Tailwind)  | —                                    | Chữ phụ, nền section, viền                                  |
| Destructive | `destructive`                  | `hsl(0 84.2% 60.2%)`                 | Lỗi form                                                    |

### 2.2 Màu chữ và nền theo ngữ cảnh

| Ngữ cảnh       | Nền                                                 | Tiêu đề      | Chữ thường       | Chữ phụ / nhãn   |
| -------------- | --------------------------------------------------- | ------------ | ---------------- | ---------------- |
| Section sáng   | `bg-white` hoặc `bg-slate-50` / `bg-slate-50/60`    | `text-navy`  | `text-slate-600` | `text-slate-500` |
| Section tối    | `bg-slate-900`, `bg-navy`, gradient navy→slate-900  | `text-white` | `text-slate-300` | `text-slate-400` |
| Kính trên nền tối | `bg-white/10` + `border-white/15…20` + `backdrop-blur` | `text-white` | `text-white/85` | `text-white/70` |

### 2.3 Màu riêng cho component (hard-code)

Một số component tự dùng mã hex, không đi qua token:

- `ServicesSection` (fan cards): `#F26419` (cam), `#ECEAE3` (be), `#3B82F6` (xanh).
- `DiaTextReveal`: preset `dia` / `warm` / `cool` (`#c679c4`, `#fa3d1d`, `#ffb005`, `#0358f7`…).

Giao diện mới nên đưa các màu này vào token (ví dụ `brand-orange`), hoặc thay bằng màu trong bảng 2.1.

### 2.4 ⚠️ Xung đột token cần sửa

`globals.css` đang có **hai bộ biến CSS chồng nhau**:

- Khối `:root` ở ngoài (HSL, kiểu shadcn cũ): `--primary`, `--muted`, `--card`, `--border`…
- Khối `:root` trong `@layer base` (OKLCH, sinh ra lúc chạy `shadcn init`): định nghĩa lại `--primary`, `--background`, `--foreground`, `--accent`…

Tailwind lại bọc các biến này bằng `hsl(var(--x))`. Hệ quả đo được trên trình duyệt:

- `--primary` vẫn là HSL nên `bg-primary` hiển thị đúng (`rgb(37, 99, 235)`).
- `--background` và `--foreground` **chỉ có giá trị OKLCH**, nên `hsl(oklch(...))` không hợp lệ: `body` có `background-color: transparent` và `color: black`. Class `bg-background`, `text-foreground` và `text-muted-foreground` (đang dùng trong `HeroSection` qua `EncryptedText`) không ra đúng màu mong muốn.
- `.dark` (OKLCH) chưa dùng được với cấu hình này.

**Đề xuất:** chọn **một** định dạng (HSL hoặc OKLCH), giữ một khối `:root`, một khối `.dark`, rồi cập nhật `tailwind.config.ts` cho khớp (`hsl(var(--x))` hoặc `var(--x)`).

---

## 3. Typography

### 3.1 Font

| Font                     | Biến / class                                 | Dùng cho                                  |
| ------------------------ | -------------------------------------------- | ----------------------------------------- |
| Inter (100–900)          | `--font-inter` → `font-sans`                 | Chữ Latin, mặc định toàn trang            |
| Noto Sans JP (100–900)   | `--font-noto-sans-jp` → `font-japanese`; `:lang(ja)` | Chữ tiếng Nhật                    |

Lưu ý hiện trạng:

- Font đang được tải **hai lần**: qua `next/font/google` trong `layout.tsx` và qua `@import` Google Fonts trong `globals.css`. Nên giữ `next/font` và bỏ `@import`.
- `<html lang="ja">` bị hard-code trong `src/app/layout.tsx`, nên trang `/en` cũng mang `lang="ja"`. Nên đặt `lang` theo locale.

### 3.2 Thang chữ đang dùng

| Vai trò                 | Class                                                              |
| ----------------------- | ------------------------------------------------------------------ |
| H1 hero                 | `text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]` |
| H2 CTA lớn              | `text-3xl sm:text-5xl font-extrabold tracking-tight`               |
| H2 section              | `text-2xl sm:text-4xl font-bold text-navy`                         |
| H3 card                 | `text-xl sm:text-2xl font-bold leading-snug` (trên nền tối: `text-2xl md:text-3xl`) |
| Eyebrow (nhãn trên H2)  | `text-xs font-bold tracking-widest uppercase text-primary`         |
| Body lớn (mô tả hero)   | `text-base sm:text-lg leading-relaxed`                             |
| Body                    | `text-sm sm:text-base`                                             |
| Nhãn form, chú thích    | `text-xs font-medium`                                              |
| Số liệu (metric)        | `text-2xl sm:text-3xl font-extrabold` + `text-accent` hoặc `text-white` |
| Tiêu đề cột footer      | `text-sm font-semibold uppercase tracking-wider text-white`        |

Với tiếng Nhật: không dùng `uppercase` hay `tracking-widest` cho chữ kana/kanji (không có tác dụng hoặc làm chữ thưa xấu), nên chỉ áp eyebrow cho chữ Latin.

---

## 4. Layout và khoảng cách

### 4.1 Khung trang

- Header `fixed`, cao `h-20`, nên mỗi trang hoặc section đầu cần chừa `pt-20`…`pt-36`. Các section có anchor dùng `scroll-mt-20`.
- Container: `container mx-auto px-4 sm:px-6 lg:px-8`.
- Bề rộng nội dung: `max-w-6xl mx-auto` (grid/card), `max-w-3xl` (khối tiêu đề giữa), `max-w-2xl` (đoạn mô tả, form).

### 4.2 Nhịp dọc

| Vị trí                        | Giá trị                                 |
| ----------------------------- | --------------------------------------- |
| Padding section chuẩn         | `py-24` (một số chỗ `py-16`, `py-20`)   |
| Hero                          | `pt-28 pb-20 md:pt-36 md:pb-28`         |
| Khối tiêu đề → nội dung       | `mb-16`                                 |
| Eyebrow → H2                  | `mt-2`                                  |
| H2 → mô tả                    | `mt-2` / `mt-3`                         |
| Khoảng giữa các item          | `gap-4` (form, metric), `gap-6`, `gap-10` (footer) |

### 4.3 Mẫu khối tiêu đề section (dùng lại ở hầu hết section)

```tsx
<div className="text-center max-w-3xl mx-auto mb-16">
  <span className="text-xs font-bold tracking-widest text-primary uppercase">{t('tag')}</span>
  <h2 className="text-2xl sm:text-4xl font-bold text-navy mt-2">{t('title')}</h2>
  <p className="text-sm sm:text-base text-slate-600 mt-3">{t('subtitle')}</p>
</div>
```

Biến thể căn trái (Case Studies): `flex flex-col md:flex-row md:items-end justify-between max-w-6xl mx-auto mb-16 gap-6`.

Mẫu này đang bị copy ở nhiều file. Giao diện mới nên tách thành component `SectionHeader`.

---

## 5. Hình khối: bo góc, viền, đổ bóng

| Token          | Giá trị              | Dùng cho                            |
| -------------- | -------------------- | ----------------------------------- |
| `rounded-md/lg`| theo `--radius` (0.5rem) | Phần tử nhỏ                     |
| `rounded-xl`   | 0.75rem              | Nút, input, ảnh trong card (phổ biến nhất) |
| `rounded-2xl`  | 1rem                 | Card                                |
| `rounded-3xl`  | 1.5rem               | Khung form kính ở trang Contact     |
| `rounded-full` | —                    | Nút đổi ngôn ngữ, đốm blur trang trí |

- Viền nền sáng: `border-slate-100` / `border-slate-200/80`. Viền nền tối: `border-white/15…20`, `border-slate-800`.
- Bóng: `shadow-sm` (logo), `shadow-lg shadow-primary/30` (nút chính), `hover:shadow-xl hover:shadow-primary/40`, `shadow-2xl` (khung form).

---

## 6. Component

### 6.1 Nút

| Loại              | Class                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| Primary           | `inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all` |
| Secondary (nền tối, kiểu kính) | `px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold backdrop-blur-sm transition-all` |
| Submit form       | Giống Primary nhưng `w-full py-4 text-sm sm:text-base`                                                  |
| Link chữ          | `text-sm font-semibold text-primary hover:text-primary/80` + icon `ArrowRight w-4 h-4`                  |

Chưa có component `Button` dùng chung; nút đang được viết bằng `<a>` hoặc `<button>` với class lặp lại.

### 6.2 Form (Contact, trên nền tối)

- Input: `w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-accent`
- Icon trong input: lucide `w-4 h-4 text-slate-400 absolute left-3 top-3.5`
- Label: `block text-xs font-medium text-slate-300 mb-1.5`
- Khung form: `bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl`
- Thông báo kết quả: `ui/Notification.tsx`
- Chống spam: reCAPTCHA v3 (`providers/RecaptchaProvider.tsx`)

### 6.3 Header và Footer

- **Header** (`layout/Header.tsx`): `bg-white/90 backdrop-blur-md border-b border-slate-200/80`. Logo và chữ "Jastech" `text-xl font-bold text-navy`. Link nav `text-sm font-medium text-slate-600 hover:text-primary`. Có nút đổi ngôn ngữ và menu mobile (`Menu`/`X` từ lucide) dưới breakpoint `lg`.
- **Footer** (`layout/Footer.tsx`): `bg-navy text-slate-300 pt-16 pb-12`, grid `1 → md:2 → lg:4` cột, link `hover:text-white transition`.

### 6.4 Icon

- Bộ chính: **lucide-react** (cấu hình trong `components.json`). Cỡ chuẩn `w-4 h-4` (inline) và `w-5 h-5` (trong nút lớn).
- `@tabler/icons-react` đang được dùng trong `animated-testimonials.tsx`. Nên chỉ giữ một bộ icon.

### 6.5 Component hiệu ứng (`src/components/ui/`)

| Component                  | Dùng ở                                          | Ghi chú                                                               |
| -------------------------- | ----------------------------------------------- | --------------------------------------------------------------------- |
| `EncryptedText`            | Hero trang chủ (H1)                             | Chữ "giải mã" dần. Phần chữ chạy có `translate="no"` để Google Translate không làm kẹt hiệu ứng; có `prefers-reduced-motion` |
| `DiaTextReveal`            | (đã comment trong Hero)                         | Dải gradient quét qua chữ; có preset màu                              |
| `FanCards`                 | Services                                        | 3 card xòe hình quạt, spring animation                                 |
| `LayoutGrid`               | Case Studies, Delivery, Insights                | Grid ảnh, bấm để mở chi tiết. ⚠️ Tiêu đề chỉ hiện sau khi bấm, ảnh có `alt="thumbnail"` |
| `SwipeCarousel`            | Process, Why Jastech                            | Carousel vuốt                                                          |
| `AnimatedTestimonials`     | Testimonial (About)                             | Đổi testimonial tự động                                                |
| `ContainerScroll`          | Hero trang About                                | Khung nghiêng 3D theo scroll                                           |
| `BackgroundCubesGrid`      | Hero trang Capabilities                         | Nền lưới khối (three.js, ~900 dòng)                                    |

Thư viện hiệu ứng: `motion` (`motion/react`), `three`, `tw-animate-css`. Keyframe riêng trong Tailwind: `animate-fade-in` (0.5s), `animate-slide-in` (0.3s).

Quy tắc khi thêm hiệu ứng mới:

1. Kiểm tra `useReducedMotion()` và hiện ngay trạng thái cuối nếu người dùng tắt chuyển động.
2. Nội dung quan trọng (tiêu đề, CTA) phải đọc được khi không có hiệu ứng, kể cả lúc chưa hydrate xong.
3. Chữ do JS thay đổi liên tục phải có `translate="no"` và một bản `sr-only` cho trình đọc màn hình.

---

## 7. Cấu trúc trang

| Trang                   | Section (theo thứ tự)                                                    |
| ----------------------- | ------------------------------------------------------------------------ |
| `/[locale]` (Home)      | Hero (tối, ảnh GIF nền) → Services (`slate-50/60`) → Case Studies (trắng) |
| `/[locale]/about`       | Hero (ContainerScroll) → Testimonial → Why Jastech → Delivery Capability |
| `/[locale]/capabilities`| Hero (BackgroundCubesGrid) → Process → Insights                          |
| `/[locale]/contact`     | Contact CTA + form (gradient navy, nền tối)                              |

Anchor đang dùng: `#services`, `#case-studies`, `#process`, `#why-jastech`, `#delivery`, `#insights`, `#testimonials`, `#contact`.

---

## 8. Responsive

- Breakpoint mặc định của Tailwind: `sm` 640, `md` 768, `lg` 1024, `xl` 1280.
- Thiết kế mobile-first. Nav desktop hiện từ `lg`; dưới `lg` dùng menu mobile.
- Grid: `grid-cols-1` → `md:grid-cols-2` → `lg:grid-cols-4` (footer), `lg:grid-cols-12` (hero, nội dung chiếm `lg:col-span-7`).
- CTA xếp dọc trên mobile: `flex-col sm:flex-row`.

---

## 9. Truy cập (accessibility)

- Ảnh trang trí: `alt=""` + `aria-hidden="true"` (ảnh nền hero).
- Ảnh có nội dung: `alt` lấy từ bản dịch (ví dụ tiêu đề dịch vụ). Không dùng `alt="thumbnail"`.
- Focus: input có `focus:ring-2 focus:ring-accent`; base style `outline-ring/50`. Nút và link cần thêm `focus-visible:ring` (hiện chưa có).
- Độ tương phản: chữ `slate-400` trên nền trắng chưa đạt AA cho chữ nhỏ. Trên nền sáng nên dùng tối thiểu `slate-500`/`slate-600`.

---

## 10. Nợ kỹ thuật và đề xuất cho giao diện mới

Thứ tự ưu tiên:

1. **Gộp token màu** (mục 2.4): một định dạng, một `:root`, một `.dark`; sửa `bg-background`/`text-foreground`.
2. **Tách component dùng chung**: `SectionHeader`, `Button` (primary / secondary / link), `Section` (padding + container + biến thể sáng/tối).
3. **Đưa màu hard-code vào token** (fan cards, DiaTextReveal).
4. **Font**: bỏ `@import` Google Fonts, đặt `<html lang>` theo locale.
5. **Một bộ icon**: giữ lucide; `@tabler/icons-react` hiện chỉ dùng trong `animated-testimonials.tsx`, có thể thay bằng icon lucide rồi gỡ package.
6. **LayoutGrid**: hiện tiêu đề và CTA ngay trên card, sửa `alt`.
7. **Footer**: link `#tech-stack` đang không trỏ tới đâu vì `TechStackSection` đã bị bỏ khỏi trang Capabilities.
8. **Focus state** cho nút và link.
