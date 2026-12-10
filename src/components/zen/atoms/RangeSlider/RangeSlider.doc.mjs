// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "RangeSlider",
  "level": "Atom",
  "slug": "number-stepper",
  "status": "DỰNG",
  "description": "Thanh kéo chọn 1 giá trị hoặc 1 khoảng (giá từ – đến) trong miền liên tục — 1 hoặc 2 núm, nhãn giá trị nổi, có bàn phím.",
  "keywords": [
    "thanh kéo",
    "khoảng giá",
    "lọc theo giá",
    "giá từ đến",
    "chọn khoảng",
    "bán kính",
    "ngân sách",
    "slider",
    "range slider"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { RangeSlider } from '@/components/atoms/RangeSlider';",
  "source": [
    "src/components/atoms/RangeSlider/RangeSlider.tsx"
  ],
  "docsPage": "/docs/number-stepper",
  "rule": "content/components/number-stepper.md",
  "examples": "src/examples/number-stepper.tsx",
  "components": [
    {
      "name": "RangeSlider",
      "file": "RangeSlider.tsx",
      "props": [
        {
          "name": "value",
          "type": "V",
          "required": true,
          "description": "Số đơn → 1 nút kéo · cặp [min, max] → 2 nút kéo"
        },
        {
          "name": "onChange",
          "type": "(next: V) => void",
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
          "default": "100"
        },
        {
          "name": "step",
          "type": "number",
          "default": "1"
        },
        {
          "name": "label",
          "type": "string"
        },
        {
          "name": "formatValue",
          "type": "(v: number) => string",
          "description": "VD (v) => `${v} km` · (v) => `${v.toLocaleString('vi-VN')}đ`",
          "default": "(v) => String(v)"
        },
        {
          "name": "showTicks",
          "type": "boolean"
        },
        {
          "name": "disabled",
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
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`",
          "default": "'range-slider'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "RangeSliderProps",
      "kind": "type",
      "from": "@/components/atoms/RangeSlider/RangeSlider"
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
