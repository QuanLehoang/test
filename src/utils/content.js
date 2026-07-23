import { assetPath } from './paths';

export const copy = {
  vi: {
    nav: ['Trang chủ', 'Lịch sử', 'Sự kiện', 'Thông báo', 'Khuyến mãi', 'Thư viện', 'Liên hệ'],
    heroTitle: 'CHÀO MỪNG\nQUỐC KHÁNH 2/9',
    heroSubtitle:
      'Kỷ niệm ngày Quốc khánh nước Cộng hòa Xã hội Chủ nghĩa Việt Nam (02/09/1945 - 02/09/2026)',
    explore: 'Khám phá ngay',
    history: 'Tìm hiểu lịch sử',
    holidayTitle: 'Lịch nghỉ Quốc Khánh 2026',
    quote:
      'Không có gì quý hơn độc lập, tự do. Tinh thần ấy tiếp tục soi sáng hành trình xây dựng một Việt Nam hòa bình, thịnh vượng và nhân ái.',
    formTitle: 'Gửi lời chúc đến Việt Nam'
  },
  en: {
    nav: ['Home', 'History', 'Events', 'Notice', 'Offers', 'Gallery', 'Contact'],
    heroTitle: 'CELEBRATING\nVIETNAM NATIONAL DAY',
    heroSubtitle:
      'Honoring the National Day of the Socialist Republic of Vietnam (09/02/1945 - 09/02/2026)',
    explore: 'Explore now',
    history: 'Discover history',
    holidayTitle: 'National Day Holiday 2026',
    quote:
      'Nothing is more precious than independence and freedom. That spirit continues to guide Vietnam toward peace, prosperity, and compassion.',
    formTitle: 'Send a message to Vietnam'
  }
};

export const timeline = [
  {
    year: '1945',
    title: 'Tuyên ngôn Độc lập',
    text: 'Ngày 02/09/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.'
  },
  {
    year: '1954',
    title: 'Hòa bình lập lại ở miền Bắc',
    text: 'Chiến thắng Điện Biên Phủ và Hiệp định Genève mở ra giai đoạn xây dựng miền Bắc, tiếp tục đấu tranh thống nhất đất nước.'
  },
  {
    year: '1975',
    title: 'Thống nhất non sông',
    text: 'Đại thắng mùa Xuân năm 1975 kết thúc chiến tranh, đưa đất nước bước vào thời kỳ hòa bình và thống nhất.'
  },
  {
    year: '1976',
    title: 'Nước Cộng hòa Xã hội Chủ nghĩa Việt Nam',
    text: 'Quốc hội quyết định tên nước là Cộng hòa Xã hội Chủ nghĩa Việt Nam, khẳng định ý chí thống nhất và độc lập dân tộc.'
  },
  {
    year: '1986',
    title: 'Công cuộc Đổi mới',
    text: 'Đổi mới mở ra hướng phát triển kinh tế, hội nhập quốc tế và nâng cao đời sống nhân dân.'
  },
  {
    year: '2000+',
    title: 'Hội nhập và phát triển',
    text: 'Việt Nam tăng cường hợp tác quốc tế, phát triển hạ tầng, giáo dục, công nghệ và vị thế trên trường quốc tế.'
  },
  {
    year: '2025+',
    title: 'Khát vọng Việt Nam',
    text: 'Tinh thần Quốc Khánh tiếp tục nuôi dưỡng khát vọng xây dựng đất nước phồn vinh, hạnh phúc và bền vững.'
  }
];

export const features = [
  ['Độc lập', 'Chủ quyền dân tộc là nền tảng thiêng liêng cho mọi thế hệ.'],
  ['Tự do', 'Tự do nuôi dưỡng phẩm giá, sáng tạo và khát vọng vươn lên.'],
  ['Đoàn kết', 'Sức mạnh Việt Nam đến từ triệu trái tim cùng chung một nhịp.'],
  ['Khát vọng phát triển', 'Một Việt Nam hiện đại, nhân văn và bền vững trong thế kỷ mới.']
];

export const promotions = [
  ['20% Discount', 'Ưu đãi đặc biệt cho các sản phẩm và dịch vụ trong tuần lễ Quốc Khánh.'],
  ['Free Shipping', 'Miễn phí giao hàng toàn quốc cho đơn hàng kỷ niệm 2/9.'],
  ['Special Gifts', 'Quà tặng giới hạn lấy cảm hứng từ sắc đỏ sao vàng.'],
  ['Customer Appreciation', 'Tri ân khách hàng đã đồng hành trong hành trình phát triển.']
];

export const gallery = [
  { src: assetPath('images/flag-celebration.svg'), alt: 'Cờ đỏ sao vàng tung bay trong ngày hội', title: 'Cờ Tổ quốc' },
  { src: assetPath('images/badinh-square.svg'), alt: 'Quảng trường Ba Đình trong ánh bình minh', title: 'Quảng trường Ba Đình' },
  { src: assetPath('images/mausoleum.svg'), alt: 'Lăng Chủ tịch Hồ Chí Minh', title: 'Lăng Chủ tịch Hồ Chí Minh' },
  { src: assetPath('images/fireworks.svg'), alt: 'Pháo hoa mừng Quốc Khánh', title: 'Pháo hoa mừng lễ' }
];
