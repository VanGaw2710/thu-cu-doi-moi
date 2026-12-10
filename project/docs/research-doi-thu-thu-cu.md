---
# THẬT (2026-12-10) — Claude chạy thử trực tiếp trên web desktop (1280px) các bên. Data đi kèm: research-doi-thu-thu-cu.csv · research-gia-iphone13-theo-loai.csv · research-fpt-bang-gia-iphone.csv
title: Research — Luồng thu cũ đổi mới của đối thủ (CellphoneS, FPT Shop, Hoàng Hà, Di Động Việt, Apple) + TGDĐ hiện tại
---

# Research UX/UI — Luồng thu cũ đổi mới đối thủ

> **THẬT** — chạy thử ngày 2026-12-10 trên web desktop. Cùng 1 kịch bản cho mọi bên:
> **máy cũ iPhone 13 128GB, tình trạng Loại 1 → lên đời iPhone 17 Pro Max 256GB.**
> Đối chiếu với yêu cầu họp 14/10 (`hop-2026-10-14-tom-tat.md`). Giá là giá ngày chụp, chỉ để so cách hiển thị.

## 1. Kết luận nhanh

| Yêu cầu họp | Ai làm tốt nhất để học | TGDĐ hiện tại |
|---|---|---|
| Ô search máy cũ đầu trang, nhanh | **CellphoneS** (lọc tức thì, kết quả theo dung lượng) · Hoàng Hà | Đã có lại ô search, gợi ý theo dung lượng |
| Tách **chỉ bán** vs **lên đời** | **Hoàng Hà** (3 nút "Tôi muốn": lên đời / chỉ bán / máy nát) · CellphoneS (2 nút cuối bước) | **Không có** — chỉ có lên đời |
| Hiện giá theo **từng loại** trước khi chọn | **CellphoneS**, **Hoàng Hà** (giá in ngay cạnh mô tả loại) | Không — dropdown loại không có giá, chọn xong cũng chưa thấy giá thu riêng |
| Tách giá thu / trợ giá / tiền bù | **FPT** (thẻ máy mới: niêm yết → sau KM → − giá máy cũ → − trợ giá → cần bù) · **Di Động Việt** (giá thu + trợ giá + D-Member = giá thu cuối) | Gộp "tiền xác + hỗ trợ" thành 1 số |
| Top máy mới trợ giá tốt | **Hoàng Hà** ("Top máy được lên đời nhiều nhất" + "Trợ giá đến") | Không |
| Định giá ngay ở **PDP** máy mới | **CellphoneS** ("Lên đời chỉ từ … · Trợ giá đến …" + "Định giá nhanh" mở modal, máy mới chọn sẵn) | Chỉ 1 dòng text + link về trang chung (theo họp) |
| Tồn kho theo shop | **CellphoneS** PDP ("Có 49 chi nhánh có hàng" lọc tỉnh/quận) · FPT landing (danh sách shop theo phường) | — |
| URL / SEO theo hãng | **CellphoneS** `/thu-cu-doi-moi/trade-in-iphone`, `/trade-in-samsung`… · **FPT** `/thu-cu-doi-moi/samsung` | 1 landing chung |
| Khoảng giá | **Không ai** hiện khoảng giá. Tất cả hiện **1 số "thu đến / dự kiến"** + lưu ý "giá tham khảo, thẩm định tại shop" | — |

**Điểm mới với TGDĐ:** chưa đối thủ nào hiện *khoảng giá* — nếu làm theo hướng họp (khoảng giá thật) thì TGDĐ khác biệt, nhưng cần thiết kế để khoảng giá không trông "kém hấp dẫn" hơn số "thu đến" của đối thủ.

## 2. Từng bên

### 2.1 CellphoneS — `cellphones.com.vn/thu-cu-doi-moi` (tham khảo chính)

**Luồng:** landing → ô search + chip hãng → lưới thẻ máy cũ ("Giá thu đến" + "Trợ giá thu cũ đến") → bấm thẻ mở **modal 4 bước có stepper**:
1. Chọn máy thu cũ → 2. Xác định tình trạng → 3. Chọn máy lên đời → 4. Xác nhận thông tin đăng ký.

- **Bước 2:** danh sách loại dạng thẻ radio, **giá in bên phải từng loại** (Máy đã kích hoạt 5.932.500 · Loại 1 5.650.000 · L2 4.950.000 · L3 4.150.000 · L4 1.000.000). Có tuỳ chọn phụ "Phụ kiện và bảo hành – chưa kích hoạt +2%". Footer dính đáy: **"Giá thu cũ dự kiến"** + 2 nút **"Thu cũ và lên đời"** / **"Chỉ thu cũ"**. Lưu ý pin ≥ 90%, < 400 lần sạc.
  - Lỗi nhỏ: chọn Loại 1 thì nút "Chỉ thu cũ" **biến mất** (chỉ thấy khi chọn "Máy đã kích hoạt") — dễ gây rối.
- **Bước 3:** chip hãng + search, thẻ máy mới có bảng con: Giá máy mới · Giá máy cũ · Tổng trợ giá · **"Bù chỉ từ"** (đóng khung xanh). Máy mới nhất xếp đầu.
- **Bước 4:** tóm tắt máy cũ + máy mới, chọn **phiên bản / màu** ngay trong modal, footer **"Giá bù dự kiến"** + "Mua ngay" + thêm giỏ.
- Có lối riêng: nhập **IMEI** (gói S-BuyBack) và **"Định giá chuyên sâu tại App"** (QR).
- **PDP máy mới:** block "**Lên đời chỉ từ 31.650.000đ · Trợ giá đến 2.000.000đ**" ngay dưới khuyến mãi, 2 nút "Định giá máy chuyên sâu" / "**Định giá nhanh theo tình trạng máy**" → mở cùng modal, **bước 1 = máy lên đời đã chọn sẵn**, khách chỉ chọn máy cũ. Đây là mẫu đúng ý họp ("thằng Cone").
- **SEO:** mỗi hãng 1 URL con (`trade-in-iphone`, `trade-in-samsung`, `trade-in-xiaomi`, `trade-in-laptop`…).

| Bước | Ảnh |
|---|---|
| Landing | ![](/assets/9b494bd3bd3c625e-800.webp) |
| Bước 2 tình trạng | ![](/assets/3b4995b809e223c0-800.webp) |
| Bước 3 chọn máy mới | ![](/assets/50bade052b2b07c3-800.webp) |
| Bước 4 xác nhận | ![](/assets/3f33696290c71bb4-800.webp) |
| PDP — block lên đời | ![](/assets/2bf5e68452c53b14-800.webp) |
| PDP — modal (máy mới chọn sẵn) | ![](/assets/bfaac80c47399f15-800.webp) |

### 2.2 FPT Shop — `fptshop.com.vn/ctkm/thu-cu-doi-moi`

> `fptshop.com.vn/thu-cu-doi-moi` giờ chuyển sang bài thể lệ; tool nằm ở `/ctkm/thu-cu-doi-moi`.

**Luồng 1 trang, cuộn dọc** (không modal): thanh tab neo (Thẩm định giá nhanh · Thu máy nát · Hỏi đáp · Ghé shop thẩm định · Gọi 1800) → **"1. Chọn thiết bị bạn muốn được thu lại"** (ô search) → **"2. Chọn thiết bị bạn muốn được lên đời"**.

- Search máy cũ gợi ý tới **từng SKU màu + mã model** ("iPhone 13 128GB Đen MLPF3VN/A") — dài, lặp, khó đọc.
- Thẻ kết quả: "Giá thu mua lên đến 5.160.000đ" + nút Chọn.
- Chọn tình trạng: 5 loại dạng radio **không có giá** từng loại → "Tiếp tục" → hiện **"Giá thu mua dự kiến"** 1 số + lưu ý.
- **Không có lựa chọn "chỉ bán"** — đi thẳng sang chọn máy lên đời.
- "Gợi ý dành cho bạn" **kém**: toàn vòng đeo tay giá < 1tr, "Cần bù thêm 0đ".
- Thẻ máy mới **tách rõ nhất**: Giá niêm yết 37.990.000 · Giá sau KM 33.990.000 · Giá máy cũ −5.160.000 · Trợ giá dự kiến −1.000.000 · **Cần bù thêm (dự kiến) 27.830.000** + chip dung lượng ngay trên thẻ.
- Tổng kết: chọn màu, bảng tính lại, **"Đặt hàng ngay"**.
- Landing có **bảng giá thu iPhone tham khảo** + **bảng trợ giá theo khoảng giá trị máy cũ** (dưới 500K / 2tr / 5tr / 10tr / 15tr / trên 15tr) → xem `research-fpt-bang-gia-iphone.csv`. Có danh sách **117 shop HCM** lọc theo phường, cam kết "Bao giá — thấp hơn bù tiền", form đăng ký để tư vấn gọi lại.
- **SEO:** có URL hãng `/thu-cu-doi-moi/samsung`.

| Bước | Ảnh |
|---|---|
| Gợi ý search (SKU màu) | ![](/assets/9f8e163994b33188-800.webp) |
| Chọn tình trạng (không giá) | ![](/assets/8a8ce5bafcd1de3f-800.webp) |
| Giá thu dự kiến + bước 2 | ![](/assets/0aad6d5449aa0a82-800.webp) |
| Gợi ý máy mới kém | ![](/assets/e6753be7b961ee49-800.webp) |
| Thẻ máy mới tách giá | ![](/assets/04a171ee1c74b64f-800.webp) |
| Tổng kết | ![](/assets/64c60fca7f1c5cde-800.webp) |

### 2.3 Hoàng Hà Mobile — `hoanghamobile.com/thu-cu-doi-moi`

- Landing: tab neo (Máy lên đời nhiều nhất · Sản phẩm thu cũ · Thu mua máy nát · Hỏi đáp · Ghé shop), social proof "**Hôm nay đã có 128 khách hàng lên đời**", lưới máy cũ có giá + "Chọn thu cũ", **"TOP MÁY ĐƯỢC LÊN ĐỜI NHIỀU NHẤT"** (16 máy mới + "Trợ giá đến") — đúng ý "Top 10" của họp.
- Luồng là **trang riêng có URL** (`/thu-cu-doi-moi/buoc-2?oldId=24&newId=0`) + stepper 4 bước — chia sẻ / quay lại được.
- Bước 2 có hàng nút **"Tôi muốn: Thu cũ đổi mới lên đời | Tôi chỉ muốn bán máy của tôi | Thu mua máy nát"** — tách ý định rõ nhất. Giá in dưới từng loại (Fullbox 5.250.000 · L1 5.000.000 · L2 4.400.000 · L3 3.400.000 · L4 2.400.000).
  - Đổi sang "chỉ bán" thì **giá thu đổi** (Fullbox 6.300.000, L1 6.000.000, L2 5.280.000) — chỉ bán lại **cao hơn** lên đời → khó hiểu, cần soi lại (có thể giá lên đời tách trợ giá ở bước sau).
- 3 bước truyền thông: Tra giá trên web → Thẩm định tại shop → Lên đời.

| Bước | Ảnh |
|---|---|
| Tìm máy cũ | ![](/assets/332a58fd887f0712-800.webp) |
| Bước 2 — Tôi muốn: lên đời | ![](/assets/b6b95c06368badb1-800.webp) |
| Bước 2 — Tôi chỉ muốn bán | ![](/assets/356ae44fb8ebb2d3-560.webp) |

### 2.4 Di Động Việt — `didongviet.vn/trade-in.html`

- Chip nhóm (iPhone · Samsung · Xiaomi/OPPO/Tecno · Đồng hồ/Tai nghe · MacBook/iPad), URL lọc `?tiGroup=`.
- Thẻ máy cũ **cộng dồn công khai**: Giá thu cũ + Trợ giá lên đến + Trợ giá D-Member = **Giá thu cuối** (vd 17 Pro Max 256GB: 23.692.500 + 3.000.000 + 500.000 = 27.192.500).
- Chính sách truyền thông: định giá 6 cấp, **giữ giá 7 ngày**, thu tận nhà, "3 Không" (xách tay, không hộp, không phụ kiện vẫn thu).
- Chỉ đọc landing, chưa chạy hết luồng.

### 2.5 Apple Trade In — `apple.com/vn/shop/trade-in` (mẫu trang tổng họp nhắc)

- Hero 1 câu + bảng "Giá trị đổi cũ lấy mới ước tính" **"Lên tới …"** theo model (17 Pro Max lên tới 26.500.000đ), khoảng "900.000đ – 26.500.000đ".
- 3 bước (ước tính → chuẩn bị thiết bị → gửi máy), FAQ chia nhóm, nhánh **tái chế miễn phí** khi máy không đủ điều kiện.
- Tối giản, ít chữ — hợp làm hướng thị giác cho vùng hero.

### 2.6 TGDĐ hiện tại — `thegioididong.com/thu-cu-doi-moi` (mốc so)

- Banner tách 2 nhóm: Điện thoại/Tablet "Trợ giá đến 5 triệu **qua Ecoswap**" · Laptop/Đeo "đến 3 triệu **qua LeoTrading**" + QR — lộ tên đối tác.
- Ô search **đã có** ("Định giá máy cũ bạn đang dùng"), gợi ý theo dung lượng.
- Chọn máy → **modal "THU CŨ ĐỔI MỚI"** dạng form: 3 dropdown (máy cũ · tình trạng · sản phẩm muốn đổi), khung máy mới để trống "NO IMAGE AVAILABLE" + giá "xx.xxx.xxxđ", phía dưới **bắt nhập họ tên + SĐT** → "Xác nhận".
- Dropdown tình trạng 5 loại **không kèm giá**; chọn xong **không thấy giá thu riêng**.
- Dropdown máy mới mặc định Galaxy A07 (máy rẻ), gõ "17 Pro Max" chỉ ra **bản 2TB** (thiếu 256/512/1TB — phải chọn lại bằng chip sau).
- Kết quả: niêm yết 60.990.000 · "Giá máy cũ (tiền xác + hỗ trợ) 6.785.000" (**gộp**) · cần thanh toán thêm 54.205.000 + danh sách khuyến mãi thêm.
- Không có "chỉ bán", không có top máy trợ giá, không có tồn kho.

| Bước | Ảnh |
|---|---|
| Landing | ![](/assets/611a64ea35daaf3b-800.webp) |
| Modal trống (placeholder) | ![](/assets/f73a847a9920856e-800.webp) |
| Dropdown tình trạng | ![](/assets/f1d74c68bec2bc4d-800.webp) |
| Kết quả (giá gộp) | ![](/assets/7aede1902424102a-800.webp) |

## 3. Gợi ý cho luồng mới (đối chiếu họp)

1. **Search máy cũ** kiểu CellphoneS: lọc tức thì, kết quả gộp theo **model + dung lượng** (không tách màu / mã SKU như FPT).
2. **Chọn tình trạng = thẻ radio có khoảng giá bên phải từng loại** (mô tả loại lấy từ khai báo của Tận Tâm, không hardcode). Footer dính đáy: giá thu dự kiến + 2 nút **"Chỉ bán máy"** / **"Bán và lên đời"** (luôn hiện cả 2, tránh lỗi CellphoneS). Hoặc đặt câu hỏi ý định lên trước như Hoàng Hà.
3. **Thẻ máy mới tách 4 dòng** kiểu FPT: giá máy mới · giá thu máy cũ · trợ giá · **cần bù (khoảng)**. Gợi ý máy mới = **top trợ giá tốt** cùng nhóm hãng / tầm giá, không gợi ý đồ đeo rẻ như FPT.
4. **Landing 3 vùng** đúng họp: hero (tham khảo Apple) → **Top 10 trợ giá** (Hoàng Hà) → định giá.
5. **PDP:** block "Lên đời chỉ từ … · Trợ giá đến …" + nút "Định giá máy cũ" mở luồng với **máy mới chọn sẵn** (CellphoneS).
6. Luồng có **URL từng bước** (Hoàng Hà) — gửi link được, quay lại không mất.
7. **Tồn kho theo shop** ở bước cuối (CellphoneS PDP / FPT landing) — chỉ tham khảo, không giữ hàng.
8. **URL theo hãng** (`/thu-cu-doi-moi/iphone`, `/samsung`) dùng chung 1 khung, chỉ lọc sẵn hãng + đoạn nội dung riêng — nhẹ hơn 10 landing.
9. Bỏ form bắt nhập tên/SĐT trước khi thấy giá (TGDĐ hiện tại) — đối thủ đều cho xem giá trước.

## Nguồn
- https://cellphones.com.vn/thu-cu-doi-moi · https://cellphones.com.vn/thu-cu-doi-moi/trade-in-iphone · https://cellphones.com.vn/iphone-17-pro-max.html
- https://fptshop.com.vn/ctkm/thu-cu-doi-moi · https://fptshop.com.vn/thu-cu-doi-moi/samsung
- https://hoanghamobile.com/thu-cu-doi-moi
- https://didongviet.vn/trade-in.html
- https://www.apple.com/vn/shop/trade-in
- https://www.thegioididong.com/thu-cu-doi-moi
