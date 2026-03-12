# Next.js SSR + MUI (Common Wrapper Components)

Project mẫu Next.js (App Router, SSR) dùng MUI, có sẵn:

- `components/common`: nơi chứa các component bọc từ MUI (`AppButton`, `AppTextField`, ...)
- `theme/theme-variables.ts`: nơi cấu hình biến theme (màu, spacing, borderRadius, font)
- `theme/theme.ts`: map variables vào MUI theme
- `theme/ThemeRegistry.tsx`: tích hợp SSR cho MUI trong Next.js App Router

## Chạy project

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

## Tùy chỉnh theme bằng biến

Chỉnh giá trị trong `theme/theme-variables.ts`, ví dụ:

```ts
themeVariables.colors.primary = '#FF5722'
```

Sau đó toàn bộ component dùng `primary` sẽ nhận màu mới.
