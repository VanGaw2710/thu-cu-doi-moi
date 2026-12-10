// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Input",
  "level": "Molecule",
  "slug": "input",
  "description": "Ô nhập liệu — Text Field, Select Field, Text Area với 4 size và đủ 9 state Figma (focus, lỗi, chỉ đọc, disabled).",
  "keywords": [
    "ô nhập",
    "ô nhập liệu",
    "nhập chữ",
    "số điện thoại",
    "đăng nhập",
    "email",
    "mật khẩu",
    "họ tên",
    "địa chỉ",
    "báo lỗi dưới ô",
    "chọn từ danh sách",
    "ghi chú nhiều dòng",
    "form",
    "text field",
    "select",
    "dropdown",
    "textarea",
    "input"
  ],
  "figma": "Input › Input/Text-Field · Input/Select-Field · Input/Text-Area · .Primitives/Input/Field-Only",
  "import": "import { Field, TextField, TextArea, SelectField } from '@/components/molecules/Input';",
  "source": [
    "src/components/molecules/Input/Input.tsx"
  ],
  "docsPage": "/docs/input",
  "rule": "content/components/input.md",
  "examples": "src/examples/input.tsx",
  "components": [
    {
      "name": "Field",
      "file": "Input.tsx",
      "props": [
        {
          "name": "label",
          "type": "ReactNode"
        },
        {
          "name": "required",
          "type": "boolean",
          "description": "Dấu * bắt buộc"
        },
        {
          "name": "helpText",
          "type": "ReactNode",
          "description": "Help text (Theme=Neutral)"
        },
        {
          "name": "error",
          "type": "ReactNode",
          "description": "Thông báo lỗi — có giá trị = state Error (Help-Text Theme=Negative)"
        },
        {
          "name": "success",
          "type": "ReactNode",
          "description": "Thông báo thành công (Help-Text Theme=Positive)"
        },
        {
          "name": "htmlFor",
          "type": "string"
        },
        {
          "name": "counter",
          "type": "ReactNode"
        },
        {
          "name": "className",
          "type": "string",
          "description": "Chỉ cho bố cục (margin, width, grid) — KHÔNG truyền class màu / bo / cao để đè"
        },
        {
          "name": "children",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        },
        {
          "name": "outerGap",
          "type": "string"
        }
      ]
    },
    {
      "name": "TextField",
      "file": "Input.tsx",
      "props": [
        {
          "name": "prefix",
          "type": "ReactNode",
          "description": "Nội dung cố định trước/sau (vd \"+84\", \"đ\")"
        },
        {
          "name": "label",
          "type": "ReactNode"
        },
        {
          "name": "helpText",
          "type": "ReactNode"
        },
        {
          "name": "error",
          "type": "ReactNode"
        },
        {
          "name": "success",
          "type": "ReactNode"
        },
        {
          "name": "size",
          "type": "InputSize",
          "values": "'sm' | 'md' | 'lg' | 'xl'",
          "default": "'md'"
        },
        {
          "name": "leadingIcon",
          "type": "IconGlyph"
        },
        {
          "name": "suffix",
          "type": "ReactNode"
        },
        {
          "name": "clearable",
          "type": "boolean",
          "description": "Hiện nút xoá khi có giá trị"
        },
        {
          "name": "onClear",
          "type": "() => void"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        },
        {
          "name": "fieldClassName",
          "type": "string"
        },
        {
          "name": "...rest",
          "type": "HTML attributes",
          "description": "Nhận thêm thuộc tính HTML gốc của phần tử"
        }
      ]
    },
    {
      "name": "TextArea",
      "file": "Input.tsx",
      "props": [
        {
          "name": "label",
          "type": "ReactNode"
        },
        {
          "name": "helpText",
          "type": "ReactNode"
        },
        {
          "name": "error",
          "type": "ReactNode"
        },
        {
          "name": "size",
          "type": "'sm' | 'md' | 'lg'",
          "default": "'md'"
        },
        {
          "name": "showCount",
          "type": "boolean",
          "description": "Hiện bộ đếm ký tự (cần maxLength)"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        },
        {
          "name": "...rest",
          "type": "HTML attributes",
          "description": "Nhận thêm thuộc tính HTML gốc của phần tử"
        }
      ]
    },
    {
      "name": "SelectField",
      "file": "Input.tsx",
      "props": [
        {
          "name": "label",
          "type": "ReactNode"
        },
        {
          "name": "helpText",
          "type": "ReactNode"
        },
        {
          "name": "error",
          "type": "ReactNode"
        },
        {
          "name": "size",
          "type": "InputSize",
          "values": "'sm' | 'md' | 'lg' | 'xl'",
          "default": "'md'"
        },
        {
          "name": "options",
          "type": "SelectOption[]",
          "required": true
        },
        {
          "name": "value",
          "type": "string"
        },
        {
          "name": "onChange",
          "type": "(value: string) => void"
        },
        {
          "name": "placeholder",
          "type": "string",
          "default": "'Chọn…'"
        },
        {
          "name": "disabled",
          "type": "boolean"
        },
        {
          "name": "readOnly",
          "type": "boolean"
        },
        {
          "name": "required",
          "type": "boolean"
        },
        {
          "name": "leadingIcon",
          "type": "IconGlyph"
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
      "name": "InputSize",
      "kind": "type",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "FIELD_SIZE",
      "kind": "const",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "fieldShell",
      "kind": "function",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "FieldProps",
      "kind": "type",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "TextFieldProps",
      "kind": "type",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "TextAreaProps",
      "kind": "type",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "SelectOption",
      "kind": "type",
      "from": "@/components/molecules/Input/Input"
    },
    {
      "name": "SelectFieldProps",
      "kind": "type",
      "from": "@/components/molecules/Input/Input"
    }
  ],
  "variants": [
    {
      "id": "States",
      "title": "Biến thể · State",
      "description": "Default · Focused (click vào) · Inputted · Read-Only · Disabled · Error · Success."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "sm 32 · md 40 · lg 48 · xl 56 (Compact). Đổi Density → +8px mỗi size."
    },
    {
      "id": "Types",
      "title": "Biến thể · Loại field",
      "description": "Leading icon (tìm kiếm), prefix/suffix (+84, đ), mật khẩu (hiện/ẩn), Select có icon + mô tả, Text Area."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "luôn có `label` (không dùng placeholder thay label). Lỗi phải nói cách sửa: \"Số điện thoại cần 10 số\"."
      },
      {
        "guidance": true,
        "description": "form mobile dùng `md`/`lg`; `inputMode` đúng (`numeric`, `tel`, `email`)."
      },
      {
        "guidance": false,
        "description": "báo lỗi khi người dùng đang gõ lần đầu — validate khi blur/submit."
      },
      {
        "guidance": false,
        "description": "dùng `<select>` native cho select có icon/mô tả — dùng `SelectField`."
      }
    ],
    "anatomy": "`Label` (+ `*` bắt buộc, + bộ đếm) → `Field` [Leading icon/prefix · Content · Clear · Trailing/suffix] → `Help-Text` (Neutral · Negative · Positive).",
    "animation": [
      "Nền/viền/vòng focus `200ms ease-standard`.",
      "Chuyển sang lỗi: field **rung** 360ms (Web Animations API); help text **trượt xuống** + fade.",
      "Nút xoá & icon mắt mật khẩu **pop**. Select: chevron xoay 180° `ease-smooth`, danh sách **scale-in** từ trên, dấu check pop."
    ],
    "a11y": "Label gắn `htmlFor`; lỗi đặt `aria-invalid`. Select là `role=\"combobox\"` + `listbox`, bàn phím ↑↓ Enter Esc."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Nền | `Input/Background/{Default,Hover,Focused}` (= Neutral/Pale) | `--c-input-bg[-hover/-focused]` |\n| Viền mặc định | `Input/Border/{Default,Hover}` (trong suốt) | `--c-input-border` |\n| Viền focus (trong) | `Color/Focus/Neutral/Solid` 1px | `border-focus-neutral-solid` |\n| Vòng focus (ngoài) | `Color/Border/Active/Neutral/Subtle` 3px OUTSIDE | `shadow-[0_0_0_3px_var(--color-border-active-neutral-subtle)]` |\n| Viền lỗi | `Color/Border/Negative/Solid/Default` | `border-border-negative-solid` |\n| Read-only | bỏ nền + `Color/Border/Neutral/Subtle` | `border-border-neutral-subtle` |\n| Hiệu ứng | Effect style `Effect/Input` (inner shadow 3 + 1) | `shadow-input` |\n| Cao | `Input/Size/{Small,Medium,Large,XLarge}` 32/40/48/56 (Compact) | `--input-{sm,md,lg,xl}-h` |\n| Padding | `Input/Spacing/{Size}/{Horizontal,Vertical}-Padding` | `--input-md-px` · `--input-md-py` |\n| Gap trong / ngoài | `Inside-Field-Gap` 8 · `Outside-Field-Gap` 8 (sm 4) | `--input-md-inner-gap` · `--input-md-outer-gap` |\n| Bo góc | `Corner-Radius/Input/{Size}` 8/12/16/16 (Rounded) | `rounded-input-{sm,md,lg,xl}` |\n| Text Area cao | `Text-Area/Size/{Small,Medium,Large}` 96/112/144 | `--text-area-{sm,md,lg}-h` |\n| Placeholder | `Color/Content/Placeholder` | `placeholder:text-content-placeholder` |\n| Label / Help | `Body/Small` Medium / Regular | `text-body-small` |",
  "extra": {
    "State (9 state Figma)": "| State | Hiển thị |\n|---|---|\n| Default | nền Pale, không viền |\n| Hover | nền Pale/Hover |\n| Focused / Typing | viền trong Focus/Neutral/Solid + vòng ngoài 3px |\n| Inputted | như Default, có giá trị (+ nút xoá nếu `clearable`) |\n| Read-Only | không nền, viền Neutral/Subtle, icon khoá |\n| Disabled | chữ Content/Disabled, không hover |\n| Inputted-Error / Blank-Error | viền Negative/Solid, help text đỏ có icon |"
  }
};
