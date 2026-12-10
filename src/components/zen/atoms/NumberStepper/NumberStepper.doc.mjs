// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "NumberStepper",
  "level": "Atom",
  "slug": "number-stepper",
  "status": "DỰNG",
  "description": "Ô số có nút − / + để tăng giảm từng đơn vị (số lượng, số khách) — giới hạn min / max, có bàn phím.",
  "keywords": [
    "số lượng",
    "tăng giảm số lượng",
    "nút cộng trừ",
    "chọn số khách",
    "số người",
    "quantity",
    "number stepper",
    "stepper input"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { NumberStepper } from '@/components/atoms/NumberStepper';",
  "source": [
    "src/components/atoms/NumberStepper/NumberStepper.tsx"
  ],
  "docsPage": "/docs/number-stepper",
  "rule": "content/components/number-stepper.md",
  "examples": "src/examples/number-stepper.tsx",
  "components": [
    {
      "name": "NumberStepper",
      "file": "NumberStepper.tsx",
      "props": [
        {
          "name": "value",
          "type": "number",
          "required": true
        },
        {
          "name": "onChange",
          "type": "(next: number) => void",
          "required": true
        },
        {
          "name": "min",
          "type": "number",
          "default": "0"
        },
        {
          "name": "max",
          "type": "number",
          "default": "Number.MAX_SAFE_INTEGER"
        },
        {
          "name": "step",
          "type": "number",
          "default": "1"
        },
        {
          "name": "unit",
          "type": "string",
          "description": "VD 'người', 'hộp', 'kg'"
        },
        {
          "name": "size",
          "type": "'md' | 'sm'",
          "values": "'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "disabled",
          "type": "boolean"
        },
        {
          "name": "label",
          "type": "string",
          "description": "Nhãn cho trình đọc màn hình",
          "default": "'Số lượng'"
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
          "default": "'number-stepper'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "NumberStepperProps",
      "kind": "type",
      "from": "@/components/atoms/NumberStepper/NumberStepper"
    }
  ],
  "variants": [
    {
      "id": "Sizes",
      "title": "Biến thể · Size & State",
      "description": "Stepper md / sm / disabled · Slider có vạch / disabled."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "số lượng nhỏ (1–20) → Stepper; khoảng liên tục (giá, bán kính) → Slider."
      },
      {
        "guidance": true,
        "description": "giá trị tiền theo chuẩn VN qua `formatValue` (`2.600.000đ`)."
      },
      {
        "guidance": false,
        "description": "chọn trong khoảng liên tục (giá, bán kính) → `RangeSlider` · số lớn cần nhập chính xác (số tiền, số điện thoại) → `TextField`."
      }
    ],
    "animation": [
      "Stepper: số đổi → `animate-pop`; nút `pressable`.",
      "Slider: nút kéo hover/kéo/focus phóng `1.1` `ease-smooth` + nhãn giá trị nổi (scale 0.75→1 + fade, mượt); thanh đầy chạy mượt khi bấm/bàn phím, bám tay khi kéo."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Vỏ stepper | `rounded-full border border-border-neutral-subtle bg-bg-surface` · nút `IconButton level=\"tertiary\"` |\n| Số | `font-bold tabular-nums` |\n| Thanh nền / đầy | `bg-bg-neutral-subtle` · `bg-bg-accent-solid` |\n| Nút kéo | `size-5 border-2 border-border-accent-solid bg-bg-surface shadow-action` |\n| Nhãn nổi | `bg-bg-neutral-solid text-content-inverse-strongest` |",
  "extra": {
    "Props API · NumberStepper": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `value` · `onChange` | `number` · `(n) => void` | — | Controlled, tự kẹp trong min/max |\n| `min` · `max` · `step` | `number` | `0` · ∞ · `1` | Nút tự disable ở 2 đầu |\n| `unit` | `string` | — | \"người\", \"kg\", \"hộp\" |\n| `size` | `'md' \\| 'sm'` | `'md'` | md = IconButton sm · sm = IconButton xs |\n| `label` | `string` | `'Số lượng'` | Nhãn trình đọc màn hình |\n| `disabled` · `dataId` | | `'number-stepper'` | `-minus` `-value` `-plus` |",
    "Props API · RangeSlider": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `value` · `onChange` | `number \\| [number, number]` | — | Cặp → 2 nút kéo, không cho vượt nhau |\n| `min` · `max` · `step` | `number` | `0` · `100` · `1` | |\n| `label` | `string` | — | Hàng nhãn + giá trị phía trên |\n| `formatValue` | `(v) => string` | `String` | `(v) => \\`${v} km\\`` · `${v.toLocaleString('vi-VN')}đ` |\n| `showTicks` | `boolean` | — | Tối đa 11 vạch |\n| `disabled` · `dataId` | | `'range-slider'` | `-value` `-thumb-{i}` |",
    "Bàn phím": "Stepper (focus ô số): `↑ ↓ PageUp PageDown Home End`. Slider: `← → ↑ ↓` 1 bước · `PageUp PageDown` 10% · `Home End`."
  }
};
