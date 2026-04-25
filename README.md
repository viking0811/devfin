# DevFin (Fiimee)

> **VI:** Nền tảng web Angular cho trải nghiệm tài chính số (trang người dùng + trang quản trị nội dung/danh mục/đối tác...).  
> **EN:** Angular-based web platform for digital finance experiences (user-facing site + admin modules for content/categories/partners, etc.).

---

## 🇻🇳 Tiếng Việt

## Giới thiệu

**DevFin (fiimee)** là dự án frontend xây dựng bằng **Angular 14**, tập trung vào:

- Giao diện người dùng cho website sản phẩm/dịch vụ tài chính
- Các module quản trị nội dung (content manager, categories manager, feedbacks, investors...)
- Tích hợp UI component phong phú (Angular Material, Bootstrap, CKEditor, carousel, charts...)

> Hiện README này mô tả theo cấu trúc source hiện có. Bạn có thể bổ sung thêm phần nghiệp vụ cụ thể (đối tượng khách hàng, luồng chính, screenshot) để hoàn thiện hơn.

## Công nghệ chính

- **Framework:** Angular 14
- **UI:** Angular Material, Bootstrap, ng-bootstrap
- **Editor:** CKEditor 4/5
- **Charting:** Highcharts
- **i18n:** ngx-translate
- **State:** @ngrx/store
- **Backend/Services:** Firebase (@angular/fire, firebase)

## Cấu trúc thư mục (rút gọn)

```bash
src/app/
  components/      # Reusable UI components
  layouts/         # Header / Footer / Sidebar
  modules/         # Feature modules (home, login, content-manager...)
  directive/       # Custom directives
  helpers/         # Interceptor & helpers
```

## Yêu cầu môi trường

- **Node.js**: khuyến nghị LTS (>= 16)
- **npm**: đi kèm Node
- **Angular CLI**: 14.x

Cài Angular CLI (nếu chưa có):

```bash
npm install -g @angular/cli@14
```

## Cài đặt

```bash
# 1) Clone project
git clone https://github.com/viking0811/devfin.git
cd devfin

# 2) Cài dependencies
npm install
```

## Chạy local

```bash
npm start
```

Mặc định app chạy tại: <http://localhost:4200>

Mở tự động trình duyệt:

```bash
npm run starts
```

## Build production

```bash
npm run build
```

Output build nằm trong thư mục `dist/`.

## Test

```bash
npm test
```

## Scripts hữu ích

- `npm start` – Chạy dev server
- `npm run starts` – Chạy dev server + mở browser
- `npm run build` – Build project
- `npm run watch` – Build chế độ development watch
- `npm test` – Chạy unit tests
- `npm run comp` – Generate component
- `npm run ser` – Generate service
- `npm run inte` – Generate interceptor

## Triển khai (Deployment)

Repo có `firebase.json`, có thể dùng Firebase Hosting tùy cấu hình môi trường.

Luồng tham khảo:

1. Build production: `npm run build`
2. Cấu hình Firebase project phù hợp
3. Deploy bằng Firebase CLI

> Lưu ý: cần cấu hình file environment và Firebase project theo từng môi trường (dev/staging/prod) trước khi deploy.

## Đóng góp

1. Fork repo
2. Tạo nhánh feature: `git checkout -b feature/ten-tinh-nang`
3. Commit: `git commit -m "feat: ..."`
4. Push: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request

## License

Chưa khai báo license trong repository. Nên bổ sung `LICENSE` nếu cần public/OSS rõ ràng.

---

## 🇬🇧 English

## Overview

**DevFin (fiimee)** is an **Angular 14** frontend project focused on:

- User-facing pages for financial product/service experiences
- Admin-oriented modules (content manager, categories manager, feedbacks, investors, etc.)
- Rich UI integrations (Angular Material, Bootstrap, CKEditor, carousel, charts)

> This README is based on the current source structure. You can improve it further with business context, main user flows, and screenshots.

## Tech Stack

- **Framework:** Angular 14
- **UI:** Angular Material, Bootstrap, ng-bootstrap
- **Editor:** CKEditor 4/5
- **Charting:** Highcharts
- **i18n:** ngx-translate
- **State:** @ngrx/store
- **Backend/Services:** Firebase (@angular/fire, firebase)

## Project Structure (short)

```bash
src/app/
  components/      # Reusable UI components
  layouts/         # Header / Footer / Sidebar
  modules/         # Feature modules (home, login, content-manager...)
  directive/       # Custom directives
  helpers/         # Interceptor & helpers
```

## Requirements

- **Node.js**: LTS recommended (>= 16)
- **npm**: bundled with Node.js
- **Angular CLI**: 14.x

Install Angular CLI (if needed):

```bash
npm install -g @angular/cli@14
```

## Installation

```bash
# 1) Clone repository
git clone https://github.com/viking0811/devfin.git
cd devfin

# 2) Install dependencies
npm install
```

## Run locally

```bash
npm start
```

Default URL: <http://localhost:4200>

Open browser automatically:

```bash
npm run starts
```

## Production build

```bash
npm run build
```

Build artifacts are generated in `dist/`.

## Testing

```bash
npm test
```

## Useful scripts

- `npm start` – Start dev server
- `npm run starts` – Start dev server and open browser
- `npm run build` – Build project
- `npm run watch` – Development watch build
- `npm test` – Run unit tests
- `npm run comp` – Generate component
- `npm run ser` – Generate service
- `npm run inte` – Generate interceptor

## Deployment

A `firebase.json` file exists, so Firebase Hosting deployment is possible depending on your environment setup.

Typical flow:

1. Build production: `npm run build`
2. Configure the correct Firebase project
3. Deploy via Firebase CLI

> Note: make sure environment files and Firebase project settings are properly configured for each environment (dev/staging/prod) before deployment.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "feat: ..."`
4. Push branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

No license is currently specified in this repository. Consider adding a `LICENSE` file for clarity.