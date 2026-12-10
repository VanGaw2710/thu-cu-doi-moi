# DMX staging catalog — 02/10/2026

**Tóm tắt:** Có 1.681 sản phẩm thật lấy từ `staging.dienmayxanh.com/?webnew=2`, chia 28 cate. Mỗi SP có đủ 7 nhóm thông tin (ảnh ô SP, gallery, giá, giá gạch/%, khuyến mãi, gói dịch vụ, ưu đãi thanh toán). Ảnh là link CDN gốc. Mục đích: **thay toàn bộ dữ liệu SP demo đang dùng trên Claude Design**.

Định dạng chọn là **JSON**: AI đọc chính xác cấu trúc lồng nhau (gallery, KM, gói DV), code prototype nạp thẳng được. Mỗi SP nằm trên 1 dòng nên tra theo `id` rất nhanh.

---

## 1. Đưa vào Claude Design (3 bước)

1. Upload cả thư mục này vào project Claude Design. Nếu giới hạn dung lượng, tối thiểu cần `README.md`, `index.json`, `catalog-lite.json` và các file `products/NN-*.json` của cate đang demo.
2. Dán prompt mẫu ở dưới.
3. Soát nhanh 3 điểm: ảnh ô SP không còn link `TimerThumb`/`timerseo` cũ; giá gạch chỉ hiện ở SP có `original`; PDP có đủ khối KM, gói DV, ưu đãi thanh toán.

```text
Thay TOÀN BỘ dữ liệu sản phẩm demo hiện tại bằng bộ dữ liệu trong thư mục
dmx_staging_catalog_2026-10-02. Xoá hết dữ liệu và link ảnh SP cũ, không trộn.

Đọc README.md và index.json trước để hiểu cấu trúc.
- Trang chủ / trang ngành hàng (ô sản phẩm): dùng catalog-lite.json.
  Ảnh ô SP = card_image_plain nếu khác null, ngược lại dùng card_image.
  Ảnh hiển thị object-fit: contain trên nền trắng, khung vuông.
- Trang chi tiết: tra products/<NN>-<slug>.json theo id.
  Gallery = images.gallery (giữ thứ tự). Giá = price. Khuyến mãi = promotions.items.
  Gói dịch vụ = service_packages. Ưu đãi thanh toán = payment_offers.
- Thông số kỹ thuật / điểm nổi bật: specs/<NN>-<slug>.json (nối bằng id).
- Field null hoặc mảng rỗng = staging không có dữ liệu đó → ẩn khối UI tương ứng,
  KHÔNG tự bịa số liệu.
- Giữ nguyên số tiền (VND, số nguyên); text hiển thị dùng các field *_text có sẵn.
```

---

## 2. File nào dùng cho màn nào

| File | Dùng cho | Ghi chú |
|---|---|---|
| `catalog-lite.json` | Ô SP: trang chủ, listing, carousel | 1.681 SP, chỉ field của card |
| `products/NN-slug.json` | Trang chi tiết (PDP) | Đủ 7 nhóm thông tin |
| `specs/NN-slug.json` | Thông số, điểm nổi bật | Tách riêng cho nhẹ |
| `payment-offers.json` | Popup điều kiện ưu đãi thanh toán | Từ điển theo `id` |
| `index.json` | Danh sách 28 cate, độ phủ dữ liệu | Đọc đầu tiên |
| `preview-card-images.html` | Người xem nhanh ảnh | Mở bằng trình duyệt |
| `_build/` | Tái tạo bộ file không cần cào lại | Dữ liệu thô + script |

---

## 3. Map field vào UI

### 3.1 Ô sản phẩm (`catalog-lite.json`)

| Phần tử UI | Field | Quy tắc |
|---|---|---|
| Ảnh | `card_image_plain` ?? `card_image` | Xem mục 5 về ảnh |
| Tên trên ô SP | `card_name` | Tên rút gọn staging đang dùng |
| Giá bán | `price_text` | Luôn có |
| Giá gạch | `original_price_text` | Chỉ hiện khi khác null |
| % giảm | `discount_text` | Chỉ hiện khi khác null |
| Chip phụ | `badges` | Text chip ("Trả chậm 0%…", "Quà 650.000₫"), không vẽ đè lên ảnh |
| Chỉ bán online | `online_only` | true → dòng "Chỉ bán online" |
| Đánh giá | `rating`, `sold_text` | VD "5 • Đã bán 419" |
| Giá sốc | `has_deal` | true → có đếm ngược ở PDP |

### 3.2 Trang chi tiết (`products/NN-slug.json`)

| Khối UI | Field | Quy tắc |
|---|---|---|
| Tiêu đề H1 | `name` | Tên đầy đủ |
| Gallery | `images.gallery[]` | Giữ thứ tự; ảnh đầu thường là ảnh chính |
| Giá | `price.text.current` / `.original` / `.discount` | `original` null → không gạch giá |
| Giá sốc | `price.deal` | `ends_at` cho đếm ngược, `quota_text` = "Còn 10/10 suất" |
| Khuyến mãi | `promotions` | `title` + `valid_until_text` + đánh số `items[].text` |
| Gói dịch vụ | `service_packages[]` | Radio chọn 1; `is_default`, `extra_price_text`, `badge` |
| Ưu đãi thanh toán | `payment_offers[]` | `title`, `method` + `headline`, `bank_logo` |
| Trả chậm | `installment` | Nhãn + các hình thức |
| Cam kết | `commitments[]` | Khối "Điện Máy Xanh cam kết" |

---

## 4. Quy tắc dữ liệu cần biết trước khi map

- **Khoá chính:** `id` = mã sản phẩm (productCode), duy nhất toàn bộ. `rank` = thứ tự sort "Nổi bật" trên trang danh mục staging.
- **null / [] nghĩa là staging không có**, không phải lỗi cào. Ví dụ:
  - Ưu đãi thanh toán chỉ có ở SP giá từ khoảng 8 triệu. Staging trả "Không tồn tại ưu đãi thanh toán cho mức giá…" cho SP rẻ hơn.
  - Gói dịch vụ chỉ có ở Tivi, Máy giặt, Tủ lạnh, Máy sấy, Máy lọc nước, Máy rửa chén. Máy lạnh và gia dụng nhỏ không có.
  - Giá gạch chỉ có ở SP đang giảm. Tivi và Máy lạnh trên staging gần như không gạch giá.
- **Giá có 2 mức:** một số SP vừa có giá thường vừa có "giá sốc" có đếm ngược và giới hạn suất. Bộ dữ liệu lấy đúng mức trang chi tiết đang hiển thị. Mức giá thường nằm ở `price.regular_price_outside_deal`.
- **Tiền:** số nguyên VND. Chuỗi hiển thị có sẵn dạng `17.990.000đ`.
- **Ưu đãi thanh toán:** toàn bộ 637 SP có ưu đãi đang dùng chung 4 chương trình (Nam Á Bank, LPBank × trả thẳng/trả chậm). Điều kiện chi tiết xem `payment-offers.json`.
- **Khu vực giá:** Hồ Chí Minh (provinceId 1027).

---

## 5. Về ảnh ô sản phẩm — đọc kỹ

`images.card` là **đúng ảnh ô SP staging đang dùng**. Lớp khung `frameImageUrl`/`frameIconUrl` mà site vẽ đè lên ảnh (100 SP có) đã được bỏ, không đưa vào.

Đã soát bằng mắt toàn bộ 1.681 ảnh. So với production, ảnh staging sạch hơn rõ: không còn khung giá và nhãn khuyến mãi. Nhưng ảnh vẫn chia 3 kiểu:

1. **Ảnh trơn:** Tivi, Tủ lạnh, Máy giặt, Quạt, phần lớn Máy lạnh.
2. **Template thông số mới của DMX:** logo hãng góc trái và cột icon thông số bên phải (VD "9 lõi", "Phòng 40m²", "23L"). Phổ biến ở Máy lọc nước, Máy lọc không khí, Lò vi sóng, Robot hút bụi, Nồi cơm, Nồi chiên, Máy sấy tóc, Máy xay.
3. **Sticker hoặc khung marketing dán sẵn trong ảnh:**
   - Sticker "Thợ Điện Máy Xanh" ở khoảng 37/100 máy lạnh.
   - Huy hiệu "3 năm bảo hành", "NEW 2026" trên vài Tivi.
   - Khiên "1 đổi 1" trên một số máy nước nóng.
   - Khung "CÔNG SUẤT… DUNG TÍCH…" ở Nồi cơm, Nồi chiên, Máy sấy tóc, Quạt, Bếp từ.

**Giải pháp:** `images.card_plain` là ảnh SP trơn trên nền trắng, chọn tự động từ gallery rồi soát lại bằng mắt. Đã loại 90 ảnh gallery là ảnh lifestyle, infographic hoặc cận cảnh. Có ảnh trơn cho **994/1.681 SP**. Khi `card_plain` là null nghĩa là không có ảnh trơn đạt chuẩn, dùng `card`.

- Muốn cả lưới SP đồng bộ ảnh trơn: dùng `card_plain ?? card`.
- Ảnh gallery thường 1020×680 (ngang), nên luôn dùng `object-fit: contain` trên nền trắng.
- Ảnh máy lạnh dạng `550x160` là ảnh ngang dẹt có chủ đích, không phải lỗi.

---

## 6. Chất lượng dữ liệu

- **1.681 SP**, 0 trùng `id`. 100% có ảnh ô SP, gallery và giá. Mọi URL ảnh đều là `https://` CDN.
- **Gallery:** 121 SP staging không có gallery, đã bù từ trang chi tiết `www.dienmayxanh.com` (`images.gallery_source = "www.dienmayxanh.com"`).
- **1 ảnh ô SP lỗi 404** (bếp Chefs EH-MIX220) đã thay bằng ảnh gallery, có ghi chú ở `images.card_note`.
- **Tên:** 8 SP có `card_name` trên staging sai model so với trang chi tiết (chủ yếu Tivi TCL/Sony mới). Đã thay bằng tên trang chi tiết.
- **Thương hiệu:** 253 SP staging để trống brand, đã suy từ tên SP (`brand_inferred: true`). Còn 7 SP không xác định được.
- **Đã loại 8 SP** lỗi dữ liệu staging:
  - 3 SP không có URL trang chi tiết: 2 máy lọc không khí, 1 quạt.
  - 5 SP có ảnh ô SP là của sản phẩm khác: 2 Tivi TCL, 1 máy lọc nước Sunhouse, 2 quạt Senko (ảnh là đồng hồ).
  - Chi tiết từng SP xem `index.json → excluded`.

## 7. Danh sách 28 cate và độ phủ dữ liệu

18 cate chính lấy tối đa 100 SP. 10 nhóm gia dụng khác (cate 19–28) lấy 20 SP/nhóm. Máy pha cà phê chỉ có 15 SP trên staging (dưới mức tối thiểu 20) nên đã thay bằng Máy xay thịt.

| Cate | SP / có trên site | Độ phủ: gói DV · ưu đãi TT · giá gạch · ảnh trơn |
|---|---|---|
| 01 Tivi | 98 / 297 | 78 · 93 · 2 · 31 |
| 02 Máy lạnh | 100 / 178 | 0 · 95 · 0 · 66 |
| 03 Máy giặt | 100 / 194 | 100 · 75 · 85 · 62 |
| 04 Tủ lạnh | 100 / 264 | 94 · 74 · 95 · 75 |
| 05 Máy sấy quần áo | 33 / 35 | 33 · 27 · 31 · 24 |
| 06 Máy lọc nước | 99 / 145 | 80 · 73 · 29 · 68 |
| 07 Máy nước nóng | 86 / 86 | 0 · 4 · 0 · 80 |
| 08 Máy lọc không khí | 71 / 74 | 0 · 19 · 67 · 61 |
| 09 Lò vi sóng | 52 / 52 | 0 · 3 · 44 · 8 |
| 10 Máy rửa chén | 45 / 45 | 45 · 42 · 44 · 39 |
| 11 Robot hút bụi | 79 / 82 | 0 · 61 · 77 · 31 |
| 12 Nồi cơm điện | 100 / 224 | 0 · 5 · 92 · 44 |
| 13 Quạt | 97 / 254 | 0 · 0 · 89 · 84 |
| 14 Bếp từ | 100 / 172 | 0 · 39 · 63 · 70 |
| 15 Nồi chiên không dầu | 100 / 139 | 0 · 1 · 80 · 41 |
| 16 Máy sấy tóc | 65 / 65 | 0 · 0 · 53 · 47 |
| 17 Máy ép trái cây | 56 / 56 | 0 · 0 · 34 · 15 |
| 18 Máy xay sinh tố | 100 / 132 | 0 · 0 · 75 · 20 |
| 19 Máy hút bụi | 20 / 143 | 0 · 9 · 19 · 12 |
| 20 Bàn ủi | 20 / 95 | 0 · 0 · 12 · 19 |
| 21 Bình đun siêu tốc | 20 / 138 | 0 · 0 · 14 · 18 |
| 22 Nồi áp suất | 20 / 32 | 0 · 0 · 15 · 8 |
| 23 Lò nướng | 20 / 29 | 0 · 2 · 15 · 11 |
| 24 Lẩu điện | 20 / 46 | 0 · 0 · 16 · 12 |
| 25 Máy làm sữa hạt | 20 / 47 | 0 · 0 · 15 · 1 |
| 26 Máy hút mùi | 20 / 67 | 0 · 15 · 0 · 20 |
| 27 Quạt sưởi | 20 / 69 | 0 · 0 · 20 · 20 |
| 28 Máy xay thịt | 20 / 35 | 0 · 0 · 20 · 7 |
| **Tổng** | **1681** | 430 · 637 · 1106 · 994 |

Khuyến mãi có ở 1638/1681 SP. Thông số kỹ thuật có ở 1370/1681 SP. Điểm nổi bật có ở 428/1681 SP. Giá sốc có đếm ngược có ở 78 SP.

---

## 8. Nguồn dữ liệu và cách tái tạo

- **Thời điểm cào:** 02/10/2026, khoảng 14:45–14:55 (giờ VN). Giá và khuyến mãi là ảnh chụp tại thời điểm này.
- **Danh sách SP:** `POST https://stag-api.dienmayxanh.com/gw/bus-dmx-tmdt/api/Cate/GetproductCateV2`
  - Body: `{"pageIndex":0,"pageSize":100,"provinceId":1027,"urlCate":"<slug>","cateId":"","filters":[{"filterId":1,"filterTypeId":6,"sortName":"FEATURED_PRODUCTS","url":""}]}`
  - Lưu ý: `pageIndex` **bắt đầu từ 0**.
  - Slug Nồi chiên là `noi-chien-khong-dau`. Slug `/noi-chien` trả về cate "Nồi" (bộ nồi nhôm).
- **Trang chi tiết:** `GET https://staging.dienmayxanh.com/<url>?webnew=2&code=<id>`. Dữ liệu nằm trong RSC payload (react-query): `PRODUCT_DETAIL`, `PRODUCT_GALLERY`, `FETCH_PRODUCT_EXTENDED`, `FETCH_SELL_POLICY`, `FETCH_PRODUCT_PAYMENT_OFFER`.
- **Ưu đãi thanh toán** (khi RSC không có): `GET .../api/Payment/GetProductPaymentOffers?modelCode=&productCode=&saleProgramId=&siteId=2&provinceId=1027&paymentType=0&showType=0`
- **Header API** (không cần đăng nhập): `os: WebDMX`, `platform: 1`, `siteid: 2`, `provinceid: 1027`, `deviceid: <uuid bất kỳ>`.
- **Cách chạy:** cào bằng trình duyệt tích hợp (fetch same-origin). Dữ liệu thô tải về máy dưới dạng 1 file gzip, kiểm tra SHA-256 khớp tuyệt đối, rồi build bằng `_build/build.py`:

```bash
python3 _build/build.py _build/raw.json.gz _build/www_gallery.json <thư_mục_output> _build/card_plain_final.json
```

---

## Bổ sung 05/11/2026 — 3 ngành ICT (Điện thoại · Tai nghe · Camera giám sát)

PO chọn data **TGDĐ live** (gộp từ worktree `run-6c79c3`): `ict-live.json` — 59 SP crawl thegioididong.com 05/11 (19 điện thoại · 20 tai nghe · 20 camera, slug `dien-thoai` · `tai-nghe` · `camera`, `group: "ict"`), chi tiết nằm sẵn trong file (`detail`).

| File | Nội dung |
|---|---|
| `ict-live.json` | Ô SP + thông số + chi tiết (gallery, đặc điểm nổi bật, trả chậm). Cam kết là DỰNG theo mẫu TGDĐ, chưa có khuyến mãi / ưu đãi thanh toán |
| `ict-staging.json` | THẬT staging.dienmayxanh.com 05/11 cho **14 SP trùng mã** với `ict-live`: khuyến mãi (`pr`), ưu đãi thanh toán (`po`), cam kết (`cm`), màu (`cl`); phiên bản (`vs`) chỉ khi giá phiên bản đang xem = giá TGDĐ; gallery (`g`) chỉ khi TGDĐ ≤ 1 ảnh |
| `may-loc-nuoc-live.json` | Máy lọc nước 48 SP crawl dienmayxanh.com 05/11 thay 99 SP staging cũ (từ `run-6c79c3`) |

- Nạp: `catalog-data.js` (ICT_LIVE + ICT_STG đè `vs`/`cl`) · `catalog-media.js` (chi tiết ICT = `ict-live.detail` + `ict-staging.detail`).
- Ngành ICT KHÔNG vào `ALL_PRODUCTS` (Flash Sale, gợi ý, ô ngành trang chủ giữ 28 ngành); có trong `EXTRA_PRODUCTS` → PDP / listing / tìm kiếm.
- **Khuyến mãi PDP ngành ICT = KM THẬT** (PO chọn 05/11): SP trùng mã staging hiện khung KM thật (`pr.items`), SP khác chưa có KM → ẩn khung (không dựng).
- Bản crawl staging 45 SP (`detail/29–31`, `specs/29–31`, dòng 3 ngành trong `catalog.json`) đã gỡ sau khi PO chọn TGDĐ — phần trùng mã giữ ở `ict-staging.json`.
