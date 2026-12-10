// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "ProgressBar",
  "level": "Atom",
  "slug": "progress",
  "description": "Thanh tiến độ ngang — theme Status (đổi màu theo mức), Accent, Neutral; có indeterminate.",
  "keywords": [
    "thanh tiến độ",
    "phần trăm hoàn thành",
    "đang tải",
    "tiến trình tải lên",
    "progress bar",
    "loading bar",
    "percent"
  ],
  "figma": "Progress › Progress-Bar",
  "import": "import { ProgressBar } from '@/components/atoms/ProgressBar';",
  "source": [
    "src/components/atoms/ProgressBar/ProgressBar.tsx"
  ],
  "docsPage": "/docs/progress",
  "rule": "content/components/progress.md",
  "examples": "src/examples/progress.tsx",
  "components": [
    {
      "name": "ProgressBar",
      "file": "ProgressBar.tsx",
      "props": [
        {
          "name": "value",
          "type": "number",
          "description": "0–100. Bỏ trống + indeterminate = đang chạy không rõ %",
          "default": "0"
        },
        {
          "name": "theme",
          "type": "ProgressTheme",
          "values": "'accent' | 'neutral' | 'status'",
          "default": "'accent'"
        },
        {
          "name": "label",
          "type": "React.ReactNode | null",
          "description": "Nhãn bên phải (mặc định hiện %) — truyền null để ẩn"
        },
        {
          "name": "indeterminate",
          "type": "boolean"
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
        },
        {
          "name": "aria-label",
          "type": "string"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "ProgressTheme",
      "kind": "type",
      "from": "@/components/atoms/ProgressBar/ProgressBar"
    },
    {
      "name": "ProgressBarProps",
      "kind": "type",
      "from": "@/components/atoms/ProgressBar/ProgressBar"
    }
  ],
  "variants": [
    {
      "id": "Status",
      "title": "Biến thể · Status",
      "description": "None / Low / Medium / Good / Done."
    },
    {
      "id": "Themes",
      "title": "Biến thể · Theme",
      "description": "Accent · Neutral · Indeterminate."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "Status cho chỉ số tốt/xấu (pin, độ đầy kho, điểm hồ sơ); Accent/Neutral cho tiến trình thao tác."
      },
      {
        "guidance": false,
        "description": "dùng cho bước nhiều giai đoạn có tên — dùng Stepper."
      }
    ],
    "animation": [
      "Fill **và con số %** chạy liền mạch từ giá trị cũ → mới bằng tween `requestAnimationFrame` (ease-out, 0 → 100% ≈ 900ms), số đếm 0, 1, 2… không nhảy nấc. Giá trị đổi liên tục (đang tải) → bám theo mượt, không khựng.",
      "KHÔNG dùng CSS transition + spring cho `width`: mỗi lần đổi giá trị lại tăng tốc – nảy – dừng, nhìn giật từng nấc.",
      "Theme Status: màu nền chuyển mượt khi vượt ngưỡng.",
      "Indeterminate: dải 40% trượt lặp `animate-indeterminate`."
    ],
    "a11y": "`role=\"progressbar\"` + `aria-valuenow`; truyền `aria-label` mô tả việc đang chạy."
  },
  "tokens": "| Phần | Token Figma | Class |\n|---|---|---|\n| Track | `Color/Background/Neutral/Subtle/Default` · cao 8 · bo full | `h-2 rounded-full bg-bg-neutral-subtle` |\n| Status Low | `Color/Background/Negative/Solid/Default` | `bg-bg-negative-solid` |\n| Status Medium | `Color/Background/Warning/Solid/Default` | `bg-bg-warning-solid` |\n| Status Good / Done | `Color/Background/Positive/Solid/Default` | `bg-bg-positive-solid` |\n| Accent | `Color/Background/Active/Accent/Solid` | `bg-bg-active-accent-solid` |\n| Neutral | `Color/Background/Active/Neutral/Solid` | `bg-bg-active-neutral-solid` |\n| Label | Body/Base Regular, `Content/Neutral/Strongest` | `text-body-base` |",
  "extra": {
    "Mức Status (theo Figma)": "None 0% · Low 20% (đỏ) · Medium 40% (vàng) · Good 80% · Done 100% (xanh). Ngưỡng code: `< 34` đỏ · `< 67` vàng · còn lại xanh."
  }
};
