# DevFin (Fiimee)

> **VI:** Nền tảng web Angular cho trải nghiệm tài chính/bảo hiểm số, gồm website người dùng và trang quản trị nội dung, danh mục, sản phẩm, đối tác, voucher...
>
> **EN:** Angular-based web platform for digital finance/insurance experiences, including user-facing pages and admin modules for content, categories, products, partners, vouchers, etc.

---

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tổng quan chức năng](#tổng-quan-chức-năng)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu môi trường](#yêu-cầu-môi-trường)
- [Cài đặt](#cài-đặt)
- [Chạy dự án](#chạy-dự-án)
- [Build](#build)
- [Cấu hình môi trường](#cấu-hình-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Các route chính](#các-route-chính)
- [Scripts npm](#scripts-npm)
- [Kiểm thử](#kiểm-thử)
- [Ghi chú phát triển](#ghi-chú-phát-triển)

## Giới thiệu

**DevFin (Fiimee)** là dự án frontend xây dựng bằng **Angular 14**, phục vụ nền tảng web tài chính/bảo hiểm trực tuyến.

Dự án cung cấp giao diện người dùng để xem/tìm hiểu sản phẩm bảo hiểm, so sánh gói bảo hiểm, đăng ký/thanh toán, đọc tin tức và các trang webview phục vụ luồng mobile/payment. Ngoài phần public site, dự án có khu vực quản trị để quản lý sản phẩm, danh mục, bài viết, phản hồi, voucher, slider và các dữ liệu vận hành khác.

## Tổng quan chức năng

### Public site

- Trang chủ Fiimee.
- Giới thiệu, liên hệ, điều khoản sử dụng và chính sách quyền riêng tư.
- Danh sách/tin tức và trang chi tiết bài viết.
- Trang sản phẩm bảo hiểm theo `meta`.
- Luồng so sánh bảo hiểm và hiển thị kết quả so sánh.
- Luồng đăng nhập/đăng ký cộng tác viên.
- Xác nhận thanh toán.
- Các trang webview cho mobile/app như thanh toán, ký hợp đồng và thông báo.

### Admin site

- Xác minh/đăng nhập quản trị viên.
- Dashboard thống kê.
- Quản lý đăng ký sản phẩm/giỏ hàng.
- Quản lý danh mục.
- Quản lý sản phẩm và chỉnh sửa sản phẩm.
- Quản lý bài viết và chỉnh sửa bài viết.
- Quản lý phản hồi.
- Quản lý nhà đầu tư/đối tác/nhãn hàng/người dùng/cài đặt hệ thống.
- Quản lý voucher và chỉnh sửa voucher.
- Quản lý slider/trình chiếu.

## Công nghệ sử dụng

- Angular `14.1.x`
- Angular CLI `14.1.x`
- TypeScript `~4.7.2`
- RxJS `~7.5.0`
- Firebase / AngularFire
- NgRx Store
- Angular Material / CDK
- Bootstrap 5, ng-bootstrap, ngx-bootstrap
- CKEditor 4/5, ngx-editor
- Highcharts / angular-highcharts
- ngx-slick-carousel, angular-ui-carousel
- lodash-es, moment, xlsx, file-saver

## Yêu cầu môi trường

Khuyến nghị dùng Node.js phiên bản tương thích với Angular 14.

- Node.js: `16.x` hoặc `18.x` LTS
- npm: đi kèm Node.js
- Angular CLI: `14.1.x`

Kiểm tra phiên bản:

```bash
node -v
npm -v
npx ng version
```

Cài Angular CLI nếu máy chưa có:

```bash
npm install -g @angular/cli@14.1.0
```

## Cài đặt

Clone/lấy source code về máy, sau đó cài dependencies:

```bash
git clone https://github.com/viking0811/devfin.git
cd devfin
npm install
```

Nếu gặp lỗi dependency peer conflict trên npm đời mới, có thể thử:

```bash
npm install --legacy-peer-deps
```

## Chạy dự án

Chạy development server:

```bash
npm start
```

Hoặc:

```bash
npx ng serve
```

Mở trình duyệt tại:

```text
http://localhost:4200/
```

Chạy và tự mở browser:

```bash
npm run starts
```

## Build

Build mặc định:

```bash
npm run build
```

Build production:

```bash
npx ng build --configuration production
```

File build sẽ nằm trong thư mục:

```text
dist/
```

## Cấu hình môi trường

Dự án sử dụng cấu hình trong:

```text
src/environments/environment.ts
src/environments/environment.prod.ts
```

Các giá trị chính:

| Biến | Ý nghĩa |
| --- | --- |
| `production` | Bật/tắt chế độ production |
| `title` | Tên ứng dụng theo môi trường |
| `baseURL` | Domain web chính |
| `apiURL` | API backend chính |
| `enURL` | API backend phiên bản EN |
| `vbiURL` | API đối tác/bảo hiểm VBI |
| `firebase` | Cấu hình Firebase |
| `description` | Mô tả môi trường/ứng dụng |

Môi trường development hiện trỏ về các endpoint test:

```text
https://test.finme.vn/
https://api-test.finme.vn/
https://api-test-en.finme.vn/
https://apitest1.evbi.vn/
```

Môi trường production hiện trỏ về các endpoint production:

```text
https://finme.vn/
https://api.finme.vn/
https://api-en.finme.vn/
https://api.evbi.vn
```

> Lưu ý: Không commit secret/private key thật vào repository. Firebase web config thường là public config, nhưng vẫn nên quản lý theo môi trường và phân quyền kỹ trên Firebase Console/API backend.

## Cấu trúc thư mục

```text
src/
├── app/
│   ├── components/      # Component dùng chung
│   ├── directive/       # Directive tùy chỉnh
│   ├── helpers/         # Interceptor/helper dùng toàn app
│   ├── layouts/         # Layout header/footer/admin/public
│   ├── modules/         # Các màn hình/chức năng chính
│   ├── payments/        # Thành phần/luồng liên quan thanh toán
│   ├── services/        # Service gọi API, auth, products, GPAY, ...
│   ├── app.module.ts
│   └── app-routing.module.ts
├── assets/              # Ảnh, style, file tĩnh
├── environments/        # Cấu hình môi trường dev/prod
├── models/              # Model/interface dùng chung
└── styles.scss          # Global styles
```

Một số alias TypeScript được cấu hình trong `tsconfig.json`:

```text
@apps/*        -> src/app/*
@components/*  -> src/app/components/*
@modules/*     -> src/app/modules/*
@models/*      -> src/models/*
@services/*    -> src/app/services/*
@utils/*       -> src/utils/*
@payments/*    -> src/app/payments/*
```

## Các route chính

### Public routes

| Route | Màn hình |
| --- | --- |
| `/` | Trang chủ |
| `/login` | Đăng nhập |
| `/register/:user` | Đăng ký cộng tác viên theo mã user |
| `/download` | Tải ứng dụng / active |
| `/introduce` | Giới thiệu |
| `/compare` | So sánh bảo hiểm |
| `/compare-result` | Kết quả so sánh |
| `/news` | Tin tức |
| `/news/:meta` | Chi tiết bài viết |
| `/contact` | Liên hệ |
| `/terms-of-use` | Điều khoản sử dụng |
| `/privacy-policy` | Chính sách quyền riêng tư |
| `/san-pham/:meta` | Chi tiết sản phẩm |
| `/san-pham/:meta/:user` | Chi tiết sản phẩm theo mã user/cộng tác viên |
| `/paymentconfirm` | Xác nhận thanh toán |
| `/webview/sign-contract/:info` | Webview ký hợp đồng |
| `/webview/notification` | Webview thông báo |
| `/webview/:meta&USER_CODE` | Webview thanh toán/luồng app |

### Admin routes

Các route admin được bảo vệ bằng `AuthGuard` trừ trang đăng nhập admin.

| Route | Chức năng |
| --- | --- |
| `/admin/login` | Đăng nhập/xác minh quản trị viên |
| `/admin/dashboard` | Dashboard thống kê |
| `/admin/cart-manager` | Quản lý đăng ký sản phẩm |
| `/admin/categories-manager` | Quản lý danh mục |
| `/admin/products-manager` | Quản lý sản phẩm |
| `/admin/product-edit/:id` | Chỉnh sửa sản phẩm |
| `/admin/content-manager` | Quản lý bài viết |
| `/admin/content-edit/:id` | Chỉnh sửa bài viết |
| `/admin/feedback-manager` | Quản lý phản hồi |
| `/admin/partners-manager` | Quản lý đối tác |
| `/admin/apartments-manager` | Quản lý nhà đầu tư |
| `/admin/brands-manager` | Quản lý nhãn hàng |
| `/admin/vouchers-manager` | Quản lý phiếu giảm giá |
| `/admin/voucher-edit/:id` | Chỉnh sửa voucher |
| `/admin/slider-manager` | Quản lý trình chiếu |
| `/admin/users-manager` | Quản lý người dùng |
| `/admin/settings` | Cài đặt hệ thống |

Route không khớp sẽ hiển thị trang `Not Found`.

## Scripts npm

| Script | Lệnh | Mô tả |
| --- | --- | --- |
| `npm start` | `ng serve` | Chạy dev server |
| `npm run starts` | `ng serve --open` | Chạy dev server và mở browser |
| `npm run build` | `ng build` | Build dự án |
| `npm run watch` | `ng build --configuration development` | Build development |
| `npm run comp` | `ng generate component` | Tạo component mới |
| `npm run ser` | `ng generate service` | Tạo service mới |
| `npm run inte` | `ng generate interceptor` | Tạo interceptor mới |
| `npm test` | `ng test` | Chạy unit test |

Ví dụ tạo component:

```bash
npm run comp modules/example
```

Ví dụ tạo service:

```bash
npm run ser services/example/example
```

## Kiểm thử

Chạy unit test bằng Karma/Jasmine:

```bash
npm test
```

Hiện dự án chưa cấu hình sẵn end-to-end test trong `package.json`. Nếu cần E2E, có thể bổ sung Cypress/Playwright tùy nhu cầu.

## Ghi chú phát triển

- Routing chính nằm tại `src/app/app-routing.module.ts`.
- HTTP interceptor nằm trong `src/app/helpers`.
- Service gọi API nằm trong `src/app/services`.
- Cấu hình Firebase/API theo môi trường nằm trong `src/environments`.
- Khu vực admin dùng `AuthGuard` để chặn truy cập khi chưa xác thực.
- Khi thêm màn hình mới, nên đặt trong `src/app/modules` nếu là page/feature chính, hoặc `src/app/components` nếu là component dùng lại.
- Khi thêm API mới, nên gom logic gọi API vào service thay vì gọi trực tiếp trong component.
- Khi build production, kiểm tra kỹ endpoint trong `environment.prod.ts` trước khi deploy.
