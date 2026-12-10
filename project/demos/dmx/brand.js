/*
 * Lớp thương hiệu (2026-11-25, bước 2–3 TGDĐ) — 1 nguồn cho chữ / logo / hotline / domain của prototype.
 * Chọn brand: ?brand=tgdd | ?brand=dmx trên URL (ghi sessionStorage, giữ trong tab) — mặc định dmx.
 * Đặt <html data-brand="…"> để CSS theme (:root:root[data-brand="tgdd"]) đè token. Màn đọc window.dmxBrand (B) — CHƯA nối vào màn.
 * Nguồn TGDĐ: thegioididong.com live 25/11/2026 (THẬT): logo-tgdd.png · header #FFD500 chữ #252A31 · hotline footer.
 * PO 25/11: trợ lý "Trợ lý TGDĐ" (QC 2026-11-25 chiều: mascot đổi sang mascot thật TGDĐ) · "Thợ Điện Máy XANH" giữ nguyên tên ở cả 2 site · TGDĐ dùng data ICT.
 */
(function () {
  var BRANDS = {
    dmx: {
      id: 'dmx', name: 'Điện Máy Xanh', nameAlt: 'Điện máy XANH', short: 'ĐMX', social: 'DienmayXANH',
      assistant: 'Trợ lý ĐMX', domain: 'https://www.dienmayxanh.com',
      logo: '/assets/9988691dda9d9ae2.svg', logoMark: '/assets/1652541431b70f83.svg', mascot: '/assets/6ea605e9de993016.svg',
      hotline: { sale: '1900 232 461', complain: '1800.1063', warranty: '1900 232 465' },
      company: 'Công Ty Cổ Phần Đầu Tư Điện Máy Xanh',
    },
    tgdd: {
      id: 'tgdd', name: 'Thế Giới Di Động', nameAlt: 'Thế Giới Di Động', short: 'TGDĐ', social: 'Thegioididong',
      assistant: 'Trợ lý TGDĐ', domain: 'https://www.thegioididong.com',
      logo: '/assets/16be1275b4f7a6e5.svg', // THẬT — SVG PO gửi 25/11 (gốc d67538280a670cd4 140×44); QC 2026-11-25: cắt viewBox sát nội dung (119×20) → cao 40 rộng ~233 = cỡ logo ĐMX
      logoMark: '/assets/34a1431a4ed46399.svg', // cắt vòng tròn từ cùng SVG đó (viewBox vuông) — không vẽ mới
      mascot: 'https://cdnv2-tmdt.tgdd.vn/webmwg/devops/prod/chat-bot-dmx/icons/tgdd/mascot-v2.png', // QC 2026-11-25: THẬT — mascot nút chat thegioididong.com (đổi quyết định PO 25/11 sáng "giữ mascot ĐMX")
      hotline: { sale: '1900 232 460', complain: '1800.1062', warranty: '1900 232 464' },
      company: 'Công Ty Cổ Phần Đầu Tư Điện Máy Xanh', // footer TGDĐ live ghi đúng tên này
    },
  };
  var id = 'dmx';
  try {
    var q = new URLSearchParams(location.search).get('brand') || new URLSearchParams((location.hash.split('?')[1]) || '').get('brand');
    if (q && BRANDS[q]) sessionStorage.setItem('dmx-brand', q);
    var s = sessionStorage.getItem('dmx-brand');
    if (s && BRANDS[s]) id = s;
  } catch (e) {}
  var B = BRANDS[id];
  B.tel = function (k) { return 'tel:' + B.hotline[k || 'sale'].replace(/\D/g, ''); };
  B.telSale = B.tel('sale'); B.telComplain = B.tel('complain'); B.telWarranty = B.tel('warranty'); // template không gọi được hàm → chuỗi sẵn
  // Câu ghép sẵn cho chỗ đặt trong khung flex (DS Button, badge inline-flex): engine bọc {{ }} giữa chữ thành <span> riêng → thành ô flex, lệch gap / mất dấu cách
  B.say = { call: 'Gọi ' + B.hotline.sale, callCs: 'Gọi CSKH ' + B.hotline.sale, callAdvise: 'Gọi tư vấn ' + B.hotline.sale, ask: 'Hỏi ' + B.assistant, boughtAt: 'Đã mua tại ' + B.name };
  window.dmxBrand = B;
  window.dmxBrands = BRANDS; // QC 2026-11-25: popover chọn site ở logo header (Core Flow) liệt kê đủ brand
  document.documentElement.setAttribute('data-brand', id);
})();
