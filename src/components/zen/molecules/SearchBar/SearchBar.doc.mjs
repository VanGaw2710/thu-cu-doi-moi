// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "SearchBar",
  "level": "Molecule",
  "slug": "search-bar",
  "status": "DỰNG",
  "description": "Ô tìm kiếm có gợi ý theo từ khoá, lịch sử tìm gần đây, nút xoá nhanh và trạng thái đang tải — điều khiển bằng phím mũi tên.",
  "keywords": [
    "ô tìm kiếm",
    "tìm sản phẩm",
    "gợi ý tìm kiếm",
    "lịch sử tìm kiếm",
    "tìm gần đây",
    "từ khoá",
    "search bar",
    "search box",
    "autocomplete",
    "combobox"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { SearchBar } from '@/components/molecules/SearchBar';",
  "source": [
    "src/components/molecules/SearchBar/SearchBar.tsx"
  ],
  "docsPage": "/docs/search-bar",
  "rule": "content/components/search-bar.md",
  "examples": "src/examples/search-bar.tsx",
  "components": [
    {
      "name": "SearchBar",
      "file": "SearchBar.tsx",
      "props": [
        {
          "name": "value",
          "type": "string",
          "required": true
        },
        {
          "name": "onChange",
          "type": "(value: string) => void",
          "required": true
        },
        {
          "name": "onSubmit",
          "type": "(value: string) => void",
          "description": "Enter khi không chọn gợi ý nào"
        },
        {
          "name": "placeholder",
          "type": "string",
          "default": "'Tìm kiếm'"
        },
        {
          "name": "size",
          "type": "'lg' | 'md' | 'sm'",
          "values": "'sm' | 'md' | 'lg'",
          "default": "'md'"
        },
        {
          "name": "suggestions",
          "type": "SearchSuggestion[]",
          "description": "Gợi ý theo từ khoá hiện tại — component cha tự lọc",
          "default": "[]"
        },
        {
          "name": "recentSearches",
          "type": "string[]",
          "description": "Hiện khi ô đang trống",
          "default": "[]"
        },
        {
          "name": "onSelectSuggestion",
          "type": "(item: SearchSuggestion) => void"
        },
        {
          "name": "loading",
          "type": "boolean"
        },
        {
          "name": "disabled",
          "type": "boolean"
        },
        {
          "name": "autoFocus",
          "type": "boolean"
        },
        {
          "name": "label",
          "type": "string",
          "description": "Nhãn cho trình đọc màn hình",
          "default": "'Tìm kiếm'"
        },
        {
          "name": "className",
          "type": "string",
          "description": "Chỉ cho bố cục (margin, width, grid) — KHÔNG truyền class màu / bo / cao để đè"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`",
          "default": "'search-bar'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "SearchSuggestion",
      "kind": "type",
      "from": "@/components/molecules/SearchBar/SearchBar"
    },
    {
      "name": "SearchBarProps",
      "kind": "type",
      "from": "@/components/molecules/SearchBar/SearchBar"
    }
  ],
  "variants": [
    {
      "id": "States",
      "title": "Biến thể · Size & State",
      "description": "lg / md / sm · đang tải · disabled."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "lọc gợi ý ở cha (bỏ dấu), tối đa ~8 mục, có `category` khi trộn nhiều loại."
      },
      {
        "guidance": true,
        "description": "từ khoá không có kết quả → `EmptyState` + nút \"Xoá bộ lọc\" ở danh sách kết quả bên dưới."
      },
      {
        "guidance": false,
        "description": "dùng làm ô nhập form — dùng `Input`."
      }
    ],
    "animation": [
      "Nút xoá `animate-pop` khi bắt đầu gõ · spinner `animate-spin`.",
      "Danh sách `animate-scale-in` từ mép trên · item đổi nền `ease-standard`.",
      "Vỏ focus: viền + vòng 3px chuyển `--motion-fast` (từ Input)."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Vỏ | `fieldShell()` + `FIELD_SIZE[size]` của Input (nền, viền, vòng focus giống Input) |\n| Danh sách | `glass bg-bg-popover border-border-popover-subtle shadow-popover rounded-base` |\n| Phần khớp | `font-bold text-content-neutral-strongest` (so khớp bỏ dấu) |",
  "extra": {
    "Props API": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `value` · `onChange` | `string` · `(v) => void` | — | Controlled |\n| `onSubmit` | `(v) => void` | — | Enter khi không chọn gợi ý |\n| `suggestions` | `SearchSuggestion[]` | `[]` | **Cha tự lọc** theo `value` |\n| `recentSearches` | `string[]` | `[]` | Hiện khi ô trống |\n| `onSelectSuggestion` | `(item) => void` | — | Chọn bằng click hoặc Enter |\n| `size` | `'lg' \\| 'md' \\| 'sm'` | `'md'` | Dùng chung token `--input-*` |\n| `loading` | `boolean` | — | Spinner thay nút xoá |\n| `placeholder` · `disabled` · `autoFocus` · `label` | | | `label` = `aria-label` |\n| `dataId` | `string` | `'search-bar'` | `-input` `-clear` `-list` `-option-{id}` |\n\n`SearchSuggestion`: `id` · `label` · `category?` · `icon?: IconGlyph`.",
    "Bàn phím": "`↑ ↓` chọn gợi ý · `Enter` chọn / gửi · `Esc` đóng danh sách, bấm lần 2 xoá từ khoá."
  }
};
