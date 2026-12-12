import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Dev chạy Turbopack (`next dev --turbopack`, 2026-11-24 — user báo chuyển tab lag). A/B ở DMX-AI-UI lúc máy nhẹ (load ~5), webpack → Turbopack:
  // sửa 1 file 2,5–4,5s → 0,7–2,7s · RAM server 2,75GB → 0,9GB · mở route lần đầu 6,6–9,5s → 1,1–4,5s; webpack còn bỏ route không mở sau 60s.
  // Đổi lại: Turbopack (Next 15.5) ghi lại 15 manifest + writeToDisk ở MỌI request → route handler (/proto · /assets · /shots) ~330ms/lần
  // (webpack 35–136ms). Cả lượt mở màn prototype / chuyển tab thì không nhanh hơn rõ → giữ Turbopack. Quay về webpack thì thêm `onDemandEntries`.
  // Build production vẫn webpack (giữ plugin icon bên dưới).
  // Repo nằm trong worktree → Next thấy thêm package-lock.json của repo cha và lấy NHẦM gốc là repo cha
  // (theo dõi cả .claude/worktrees/* — mỗi worktree ~380MB node_modules). Gốc = thư mục chạy lệnh (dev / build luôn chạy ở gốc dự án).
  turbopack: { root: process.cwd() },
  // Route /proto đọc prototype từ đĩa lúc chạy → khai để Vercel đóng gói kèm function (PLAN §5 Phase 3)
  outputFileTracingIncludes: {
    '/proto/**': ['./project/demos/**/*'],
    // Kho ảnh: route /assets đọc project/assets lúc chạy (content.md › Asset rule).
    // Key là glob khớp tên route — `[...path]` bị hiểu là lớp ký tự, KHÔNG khớp → dùng `/assets/**` (kiểm .nft.json ở DMX-AI-UI 2026-11-22)
    '/assets/**': ['./project/assets/files/*', './project/assets/manifest.json'],
    // Route động (/flow/…, /design-system/[lib], /api/notes…) đọc project/ qua src/lib/store lúc chạy — đường dẫn ghép từ
    // process.cwd() nên trace tĩnh không thấy → khai tay (file chữ nhỏ). Thiếu dòng này lên Vercel là 500
    // 2026-11-23 (Flow viewer v2): chỉ file chữ của flows — ảnh Tổng quan đóng gói riêng cho route /shots, không nhét vào mọi function
    '/**': ['./project/*.md', './project/*.json', './project/flows/**/*.md', './project/flows/**/*.json', './project/docs/handoff/*.md'],
    '/shots/**': ['./project/flows/*/shots/*.webp'],
    // Tab Research (2026-11-26): /research/… đọc project/research/*.json lúc chạy (ảnh đi qua route /assets)
    '/research/**': ['./project/research/*.json'],
    // Drawer xem tài liệu .md (tab Tổng quan) đọc file trong repo lúc chạy
    // Chế độ Asset tab Design System (PLAN §5.11 B): đọc ảnh demo ZEN · biến font trong tokens.css · manifest kho ảnh lúc chạy
    '/design-system/asset': ['./public/zen/**/*', './src/styles/tokens.css', './project/assets/manifest.json'],
    '/api/doc': ['./project/**/*.md', './knowledge/**/*.md', './docs/**/*.md'],
    // Trang component DS v2 (PLAN §5.11 E): hướng dẫn AID đọc lúc request (src/lib/store/ds-guide.ts) — thiếu dòng này lên live thì Description về bản dự phòng ZEN
    '/design-system/**': ['./docs/ds-guide/**/*.json'],
  },
  // Icon ZEN (1.585 glyph, 1,1MB): trang docs Iconography `import * as icons` → webpack coi MỌI export là "đang dùng" →
  // không tree-shake → cả bộ (237KB gzip) tải ở MỌI route. Cho riêng file đó 1 bản module tách (`?all`, nằm trong chunk
  // của trang Iconography) → bản chính chỉ còn icon thật sự dùng (First Load /overview 358 → 141KB). KHÔNG sửa file ZEN.
  // 2026-11-29 (PLAN §5.11 B): thêm src/lib/asset-icons.ts — lưới Asset cần cả bộ → bản `?all` chỉ nằm ở chunk trang /design-system/asset.
  // Chỉ build production (dev không tree-shake). Bỏ webpack (Turbopack) → phải làm lại cách khác.
  webpack(config, { webpack, dev, isServer }) {
    if (!dev && !isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/[\\/]atoms[\\/]Icon[\\/]icons$/, (r: { request: string; contextInfo?: { issuer?: string } }) => {
          if (/[\\/](?:docs[\\/]examples[\\/]iconography\.tsx|lib[\\/]asset-icons\.ts)$/.test(r.contextInfo?.issuer ?? '')) r.request += '?all';
        }),
      );
    }
    return config;
  },
};

export default nextConfig;
