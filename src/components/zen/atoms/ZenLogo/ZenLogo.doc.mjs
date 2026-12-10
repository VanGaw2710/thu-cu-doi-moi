// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "ZenLogo",
  "level": "Atom",
  "slug": null,
  "status": "Designathon — chưa có trang docs",
  "description": "ZEN Kaiz logo. Animation: hover thì 2 vòng cung tách nhẹ ra rồi khép lại (mượt) — gắn group/logo ở phần tử cha.",
  "keywords": [],
  "import": "import { ZenLogo } from '@/components/atoms/ZenLogo';",
  "source": [
    "src/components/atoms/ZenLogo/ZenLogo.tsx"
  ],
  "components": [
    {
      "name": "ZenLogo",
      "file": "ZenLogo.tsx",
      "props": [
        {
          "name": "variant",
          "type": "'mark' | 'full'",
          "description": "mark = biểu tượng 2 vòng cung · full = biểu tượng + chữ \"Zen\"",
          "default": "'mark'"
        },
        {
          "name": "tone",
          "type": "ZenLogoTone",
          "values": "'white' | 'black' | 'auto'",
          "default": "'auto'"
        },
        {
          "name": "size",
          "type": "number",
          "description": "Chiều cao px của biểu tượng (chữ tự co theo)",
          "default": "24"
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
      "name": "ZenLogoTone",
      "kind": "type",
      "from": "@/components/atoms/ZenLogo/ZenLogo"
    },
    {
      "name": "ZenLogoProps",
      "kind": "type",
      "from": "@/components/atoms/ZenLogo/ZenLogo"
    }
  ],
  "variants": []
};
