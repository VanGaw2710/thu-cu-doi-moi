// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Pagination",
  "level": "Molecule",
  "slug": "pagination",
  "description": "Chia tập dữ liệu lớn thành trang, điều hướng trước/sau hoặc nhảy trang.",
  "keywords": [
    "phân trang",
    "trang trước",
    "trang sau",
    "chuyển trang",
    "số trang",
    "số dòng mỗi trang",
    "pagination",
    "pager"
  ],
  "figma": "Pagination › Pagination · .Primitives/Pagination/Item",
  "import": "import { Pagination } from '@/components/molecules/Pagination';",
  "source": [
    "src/components/molecules/Pagination/Pagination.tsx"
  ],
  "docsPage": "/docs/pagination",
  "rule": "content/components/pagination.md",
  "examples": "src/examples/pagination.tsx",
  "components": [
    {
      "name": "Pagination",
      "file": "Pagination.tsx",
      "props": [
        {
          "name": "page",
          "type": "number",
          "required": true
        },
        {
          "name": "total",
          "type": "number",
          "required": true
        },
        {
          "name": "onChange",
          "type": "(page: number) => void",
          "required": true
        },
        {
          "name": "variant",
          "type": "'primary' | 'secondary' | 'inline' | 'manually'",
          "description": "primary: số trang, trang chọn nền đặc (Active/Neutral/Solid) · secondary: trang chọn nền nhạt (Active/Neutral/Subtle)\ninline: \"1 - 50 of 100\" + chọn số dòng + mũi tên · manually: ô nhập số trang + mũi tên",
          "default": "'primary'"
        },
        {
          "name": "theme",
          "type": "'primary' | 'secondary' | 'inline' | 'manually'",
          "deprecated": "Dùng `variant` — sẽ gỡ ở bản sau"
        },
        {
          "name": "size",
          "type": "'sm' | 'xs'",
          "values": "'xs' | 'sm'",
          "default": "'sm'"
        },
        {
          "name": "pageSize",
          "type": "number",
          "description": "inline/manually: số dòng mỗi trang + tổng bản ghi để hiện \"1 - 50 / 100\"",
          "default": "10"
        },
        {
          "name": "totalItems",
          "type": "number"
        },
        {
          "name": "pageSizeOptions",
          "type": "number[]",
          "default": "[10, 20, 50]"
        },
        {
          "name": "onPageSizeChange",
          "type": "(n: number) => void"
        },
        {
          "name": "className",
          "type": "string",
          "description": "Chỉ cho bố cục (margin, width, grid) — KHÔNG truyền class màu / bo / cao để đè"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "pageRange",
      "kind": "function",
      "from": "@/components/molecules/Pagination/Pagination"
    },
    {
      "name": "PaginationProps",
      "kind": "type",
      "from": "@/components/molecules/Pagination/Pagination"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Variant",
      "description": "`variant`: `primary` · `secondary` · `inline` · `manually`."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "luôn hiện trang đầu + cuối, `…` ở giữa (`pageRange` xử lý, siblings = 1)."
      },
      {
        "guidance": true,
        "description": "mobile e-commerce ưu tiên \"Xem thêm\" / cuộn vô hạn; Pagination cho desktop & bảng."
      },
      {
        "guidance": false,
        "description": "disable mà ẩn mũi tên — giữ vị trí, chỉ disabled."
      }
    ],
    "animation": [
      "Nền trang chọn **trượt** sang trang mới `450ms ease-smooth`; số mới **pop**.",
      "Hover nền `200ms`, mũi tên nhấn co. Inline: dòng \"1 - 50\" fade khi đổi trang."
    ],
    "a11y": "`<nav aria-label=\"Phân trang\">`, trang hiện tại `aria-current=\"page\"`."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Item chọn Primary | `Color/Background/Active/Neutral/Solid` + `Color/Content/Inverse/Strongest` | `bg-bg-active-neutral-solid text-content-inverse-strongest` |\n| Item chọn Secondary | `Color/Background/Active/Neutral/Subtle` + `Content/Neutral/Strongest` | `bg-bg-active-neutral-subtle` |\n| Item hover | `Color/Background/Neutral/Flat/Hover` | `hover:bg-bg-neutral-flat-hover` |\n| Item size | Small 32 · XSmall 24, tròn | `size-8` · `size-6` `rounded-full` |\n| Chữ | Inter Medium 14/20 | `text-body-base font-medium` |\n| Mũi tên | `Button/Icon-Main` Tertiary XSmall | `IconButton level=\"tertiary\" size=\"xs\"` |\n| Gap | trang 4 · cụm 16 | `gap-1` · `gap-4` |",
  "extra": {
    "Variant (Figma: Theme)": "| `variant` | Dùng khi |\n|---|---|\n| Primary | Danh sách sản phẩm, kết quả tìm kiếm (mặc định) |\n| Secondary | Bảng dữ liệu trong card, nhẹ thị giác |\n| Inline | Bảng admin: \"1 - 50 / 100 kết quả\" + số dòng/trang |\n| Manually | Dữ liệu rất nhiều trang: nhập số trang |"
  }
};
