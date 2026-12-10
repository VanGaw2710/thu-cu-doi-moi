// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "DatePicker",
  "level": "Molecule",
  "slug": "date-picker",
  "status": "DỰNG",
  "description": "Chọn ngày và khung giờ — dải ngày trượt ngang cho mobile hoặc lịch tháng, kèm chọn nhanh, chấm đánh dấu ngày có lịch, giới hạn min/max.",
  "keywords": [
    "chọn ngày",
    "lịch",
    "chọn giờ",
    "khung giờ",
    "đặt lịch hẹn",
    "ngày giao hàng",
    "dải ngày",
    "date picker",
    "calendar",
    "time slot",
    "booking"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { DatePicker } from '@/components/molecules/DatePicker';",
  "source": [
    "src/components/molecules/DatePicker/DatePicker.tsx"
  ],
  "docsPage": "/docs/date-picker",
  "rule": "content/components/date-picker.md",
  "examples": "src/examples/date-picker.tsx",
  "components": [
    {
      "name": "DatePicker",
      "file": "DatePicker.tsx",
      "props": [
        {
          "name": "mode",
          "type": "'strip' | 'calendar'",
          "description": "'strip' = dải ngày trượt ngang (mobile) · 'calendar' = lịch tháng",
          "default": "'strip'"
        },
        {
          "name": "value",
          "type": "Date | null"
        },
        {
          "name": "onChange",
          "type": "(date: Date) => void",
          "required": true
        },
        {
          "name": "startDate",
          "type": "Date",
          "description": "Ngày neo: đầu dải (strip) / tháng hiển thị đầu tiên (calendar). Mặc định value → minDate.\nLUÔN truyền 1 trong 3 — không truyền thì dùng ngày hiện tại của máy, có thể lệch giữa server (UTC) và client."
        },
        {
          "name": "days",
          "type": "number",
          "description": "Số ngày của dải strip",
          "default": "14"
        },
        {
          "name": "minDate",
          "type": "Date"
        },
        {
          "name": "maxDate",
          "type": "Date"
        },
        {
          "name": "quickPresets",
          "type": "{ label: string; date: Date }[]",
          "description": "VD Hôm nay · Ngày mai · +7 ngày"
        },
        {
          "name": "showTimeSlots",
          "type": "boolean"
        },
        {
          "name": "timeSlots",
          "type": "string[]",
          "default": "[]"
        },
        {
          "name": "selectedTime",
          "type": "string"
        },
        {
          "name": "onTimeChange",
          "type": "(time: string) => void"
        },
        {
          "name": "highlightDates",
          "type": "{ date: Date; status?: DateStatus }[]",
          "description": "Chấm trạng thái dưới ngày (lịch hẹn, hạn dùng sắp hết…)",
          "default": "[]"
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
          "default": "'date-picker'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "DateStatus",
      "kind": "type",
      "from": "@/components/molecules/DatePicker/DatePicker"
    },
    {
      "name": "DatePickerProps",
      "kind": "type",
      "from": "@/components/molecules/DatePicker/DatePicker"
    }
  ],
  "variants": [
    {
      "id": "Calendar",
      "title": "Biến thể · Lịch tháng",
      "description": "Giới hạn trong 2 tháng, chấm vàng/đỏ = lịch đã có."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "đặt lịch trên mobile → strip + quick presets + time slots trong `BottomSheet`."
      },
      {
        "guidance": true,
        "description": "đánh dấu ngày đã có lịch / sắp hết hạn bằng `highlightDates`."
      },
      {
        "guidance": false,
        "description": "chọn khoảng ngày dài (chưa hỗ trợ range) — dùng 2 picker hoặc preset."
      }
    ],
    "animation": [
      "Ô chọn `animate-pop`; ô ngày `pressable`.",
      "Strip: ngày chọn tự cuộn vào giữa (smooth), snap theo ô.",
      "Calendar: đổi tháng trượt theo hướng — sau `animate-slide-in-right`, trước `zen-slide-in-left`; tiêu đề tháng `animate-fade-in`."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Ô chọn | `bg-bg-accent-solid text-content-on-accent` |\n| Ô hover | `bg-bg-neutral-flat-hover` |\n| Ô strip | `h-16 w-12 rounded-base` · số `text-body-extra font-bold` |\n| Chấm trạng thái | `bg-bg-accent-solid` · `bg-bg-warning-solid` · `bg-bg-negative-solid` |",
  "extra": {
    "Props API": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `mode` | `'strip' \\| 'calendar'` | `'strip'` | Mobile ưu tiên strip |\n| `value` · `onChange` | `Date \\| null` · `(d) => void` | — | Ngày trả về đã cắt giờ (00:00) |\n| `startDate` | `Date` | `value` → `minDate` | **Luôn truyền ngày neo** (xem lưu ý) |\n| `days` | `number` | `14` | Độ dài dải strip |\n| `minDate` · `maxDate` | `Date` | — | Ngoài khoảng → disabled |\n| `quickPresets` | `{ label; date }[]` | — | Chip chọn nhanh phía trên |\n| `showTimeSlots` · `timeSlots` · `selectedTime` · `onTimeChange` | | | Khung giờ dạng Chip |\n| `highlightDates` | `{ date; status?: 'accent'\\|'warning'\\|'negative' }[]` | `[]` | Chấm dưới ngày |\n| `dataId` | `string` | `'date-picker'` | `-day-{y-m-d}` `-preset-{label}` `-time-{t}` `-prev` `-next` |\n\n**Lưu ý hydration:** không truyền `startDate` / `value` / `minDate` thì component dùng ngày của máy — server (UTC) và client (ICT) có thể lệch 1 ngày quanh nửa đêm. Data demo dùng ngày cố định."
  }
};
