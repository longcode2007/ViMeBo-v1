// =========================================================================
// ViMeBo Demo v1.1 — GAME SƠ CỨU & PHẢN XẠ Y KHOA TRỰC QUAN (52 THỬ THÁCH)
// - 40 câu đa chủ đề (AHA 2025, Bệnh lý, Thuốc, Cây thuốc) + 12 câu Đúng/Sai Lầm tưởng
// - 3 Chế độ: Phản xạ 25s (3 Tim + Combo) • Đúng/Sai Nhanh • Luyện theo Chủ đề
// - 100% Offline • Web Audio API Sound FX • TTS Đọc lời giải • 5 Huy hiệu Cấp bậc
// =========================================================================
(function () {
  const KEY_QUIZ_STATS = 'VMB_DEMO_V1::quiz_stats';

const QUIZ_BANK_40 = [
  // ===== CHỦ ĐỀ 1: SƠ CỨU KHẨN CẤP (10 CÂU — AHA 2025–2026) =====
  {
    id: 'Q01', cat: 'FIRSTAID', catLabel: '🚨 Sơ cứu AHA 2025',
    img: './assets/fa_heimlich.jpg',
    q: 'Theo cập nhật AHA 2025, khi người lớn hoặc trẻ > 1 tuổi bị hóc dị vật đường thở nặng (không ho, không nói được) nhưng CÒN TỈNH, bạn làm gì đầu tiên?',
    opts: ['Luân phiên 5 lần vỗ lưng giữa 2 xương bả vai rồi 5 lần ép bụng (Heimlich)', 'Cho uống thật nhiều nước lọc để trôi dị vật', 'Thọc ngón tay móc mù sâu trong họng'],
    ans: 0,
    exp: 'AHA 2025 thống nhất quy trình luân phiên 5 vỗ lưng → 5 ép bụng (Heimlich) ngay từ đầu cho người lớn & trẻ > 1 tuổi còn tỉnh để đẩy dị vật ra an toàn.',
    srcName: 'AHA First Aid & CPR Guidelines 2025',
    srcUrl: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines'
  },
  {
    id: 'Q02', cat: 'FIRSTAID', catLabel: '🚨 Sơ cứu AHA 2025',
    img: '',
    q: 'Trẻ 3 tuổi vừa nghi nuốt phải PIN CÚC ÁO trong vòng 12 giờ, trẻ vẫn tỉnh và nuốt được. Trên đường cấp cứu đi viện ngay, AHA 2025 khuyến cáo có thể cho trẻ uống gì để giảm bỏng thực quản?',
    opts: ['Gây nôn thật nhanh tại nhà', 'Uống từng thìa 10 ml mật ong (cách 10 phút) trên đường tới bệnh viện ngay', 'Cho uống sữa đặc hoặc nước chanh'],
    ans: 1,
    exp: 'Pin cúc áo có thể gây thủng thực quản trong 2 giờ! Với trẻ ≥ 1 tuổi, cho uống 10 ml mật ong mỗi 10 phút giúp tạo màng trung hòa kiềm tạm thời TRONG KHI ĐƯA ĐI VIỆN NGAY (không trì hoãn và CẤM mật ong cho trẻ < 1 tuổi).',
    srcName: 'AHA 2025 & Hội Nhi khoa — Xử trí nuốt Pin cúc áo',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q03', cat: 'FIRSTAID', catLabel: '🚨 Sơ cứu CPR',
    img: './assets/fa_cpr.jpg',
    q: 'Khi phát hiện nạn nhân bất tỉnh, KHÔNG thở bình thường (ngừng tim), tốc độ và độ sâu ép tim ngoài lồng ngực chuẩn cho người lớn là bao nhiêu?',
    opts: ['60–80 lần/phút, sâu 2 cm', '100–120 lần/phút, sâu 5–6 cm, để lồng ngực nảy lên hoàn toàn', '150 lần/phút, càng nhanh càng tốt không cần sâu'],
    ans: 1,
    exp: 'Ép mạnh và đều ở giữa xương ức với tần số 100–120 lần/phút (sâu 5–6 cm), gọi 115 và lấy máy khử rung AED càng sớm càng tốt.',
    srcName: 'AHA CPR 2025 • Bộ Y tế VN',
    srcUrl: 'https://cpr.heart.org'
  },
  {
    id: 'Q04', cat: 'FIRSTAID', catLabel: '🚨 Sơ cứu Bỏng',
    img: './assets/fa_burn.jpg',
    q: 'Người nhà vừa bị bỏng nước sôi ở cánh tay. Thao tác sơ cứu ĐÚNG NHẤT trong 20 phút đầu là gì?',
    opts: ['Bôi kem đánh răng, nước mắm hoặc chườm đá lạnh trực tiếp', 'Xả nước mát sạch (15–20°C) nhẹ nhàng liên tục 15–20 phút rồi che gạc vô khuẩn', 'Chọc vỡ ngay mọi bọng nước cho thoát dịch'],
    ans: 1,
    exp: 'Nước mát sạch chảy nhẹ 15–20 phút giúp hạ nhiệt mô sâu, giảm độ sâu bỏng. Tuyệt đối KHÔNG bôi kem đánh răng/nước mắm/đá lạnh và KHÔNG chọc bọng nước.',
    srcName: 'WHO & Hội Chữ thập đỏ — Sơ cứu bỏng nhiệt',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q05', cat: 'FIRSTAID', catLabel: '🚨 Đột quỵ FAST',
    img: './assets/fa_fast.jpg',
    q: 'Bác hàng xóm đột ngột méo 1 bên miệng, nói líu lưỡi, tay phải giơ không lên (dấu hiệu F.A.S.T). Việc sống còn cần làm NGAY là gì?',
    opts: ['Chích máu 10 đầu ngón tay và cho uống viên An cung ngưu hoàng hoàn', 'Ghi lại giờ khởi phát, đặt nằm nghiêng an toàn nếu nôn và GỌI 115 đưa tới BV có đơn vị Đột quỵ NGAY', 'Cho nằm nghỉ chờ 2 tiếng xem có tự hết không'],
    ans: 1,
    exp: 'Đột quỵ có "giờ vàng" (≤ 4,5 giờ tiêu sợi huyết). Chích máu ngón tay không có tác dụng, còn tự đổ thuốc vào miệng rất dễ gây sặc phổi tử vong!',
    srcName: 'Hội Đột quỵ Việt Nam & Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q06', cat: 'FIRSTAID', catLabel: '🚨 Sốc phản vệ',
    img: './assets/fa_anaphylaxis.jpg',
    q: 'Sau khi ăn hải sản hoặc tiêm/uống thuốc, người bệnh đột ngột nổi mề đay toàn thân, sưng môi mắt, khò khè khó thở, choáng váng. Xử trí chuẩn là gì?',
    opts: ['Gọi 115 ngay, ngừng tác nhân, đặt nằm đầu thấp kê cao chân (nếu không khó thở nặng), tiêm bắp Adrenalin nếu có sẵn theo chỉ định', 'Cho đi tắm nước lạnh và uống nước chanh đường', 'Đợi uống thuốc chống dị ứng thông thường 1 tiếng xem sao'],
    ans: 0,
    exp: 'Đây là dấu hiệu Sốc phản vệ nguy kịch (Thông tư 51/2017/TT-BYT). Cần cấp cứu Adrenalin và gọi 115 ngay lập tức.',
    srcName: 'Thông tư 51/2017/TT-BYT — Cấp cứu Phản vệ',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q07', cat: 'FIRSTAID', catLabel: '🚨 Đuối nước',
    img: './assets/fa_drowning.jpg',
    q: 'Sau khi vớt trẻ đuối nước lên bờ thấy trẻ bất tỉnh, KHÔNG thở. Hành động nào TUYỆT ĐỐI KHÔNG ĐƯỢC LÀM?',
    opts: ['Đặt nằm ngửa trên mặt phẳng cứng, mở đường thở, thổi ngạt và ép tim CPR ngay', 'Dốc ngược trẻ lên vai rồi chạy vòng quanh để "xóc nước"', 'Gọi người xung quanh gọi cấp cứu 115'],
    ans: 1,
    exp: 'Dốc ngược xóc nước hoàn toàn vô ích (lượng nước trong phổi rất ít) mà còn làm mất "thời gian vàng" cấp cứu ngạt thở và tăng nguy cơ trào ngược sặc thức ăn vào phổi!',
    srcName: 'WHO & AHA — Sơ cứu Đuối nước',
    srcUrl: 'https://www.who.int'
  },
  {
    id: 'Q08', cat: 'FIRSTAID', catLabel: '🚨 Ngộ độc khí CO',
    img: '',
    q: 'Cả nhà ngủ trong phòng kín đốt than tổ ong / chạy máy phát điện, sáng ra đau đầu dữ dội, buồn nôn, lơ mơ (nghi ngộ độc khí CO). Việc làm ĐẦU TIÊN là gì?',
    opts: ['Mở tung cửa thoáng khí, đưa ngay mọi người ra nơi có không khí trong lành và gọi 115', 'Đóng kín cửa cho khỏi trúng gió và pha trà gừng uống', 'Bật quạt thổi trong phòng kín rồi ngủ tiếp'],
    ans: 0,
    exp: 'Khí CO không màu không mùi, gắn chặt vào hồng cầu gây thiếu oxy não nhanh chóng. Phải mở cửa, đưa nạn nhân ra ngoài trời thoáng ngay và chuyển viện thở oxy.',
    srcName: 'Trung tâm Chống độc BV Bạch Mai & BYT',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q09', cat: 'FIRSTAID', catLabel: '🚨 Chi thể đứt lìa',
    img: '',
    q: 'Tai nạn lao động làm đứt lìa ngón tay. Cách bảo quản phần ngón tay đứt rời ĐÚNG chuẩn y khoa để bác sĩ có thể nối lại là gì?',
    opts: ['Ngâm trực tiếp ngón tay vào cốc nước đá lạnh hoặc cồn 70°', 'Bọc ngón tay trong gạc sạch ẩm nước muối sinh lý, cho vào túi nilon buộc kín, RỒI MỚI đặt túi đó vào xô nước đá lạnh', 'Để khô ngoài không khí mang theo'],
    ans: 1,
    exp: 'Ngâm trực tiếp vào đá lạnh gây bỏng lạnh chết tế bào không nối lại được! Phải bọc gạc ẩm cho vào túi kín rồi mới ướp lạnh gián tiếp ở 4°C và chuyển viện ngay.',
    srcName: 'Hướng dẫn Vi phẫu Chấn thương Chỉnh hình BYT',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q10', cat: 'FIRSTAID', catLabel: '🚨 Tăng huyết áp cấp',
    img: '',
    q: 'Người nhà đo huyết áp lên tới 190/120 mmHg kèm đau tức ngực và nhìn mờ. Bạn xử trí thế nào?',
    opts: ['Cho uống gấp 3 viên thuốc huyết áp ngay lập tức tại nhà', 'Cho ngồi nghỉ yên, nới lỏng quần áo và GỌI 115 đưa đi cấp cứu ngay (KHÔNG tự ý nhai thuốc hạ áp mạnh đột ngột)', 'Cạo gió và xông lá nóng'],
    ans: 1,
    exp: 'Huyết áp ≥ 180/120 mmHg kèm triệu chứng tổn thương cơ quan đích (đau ngực, khó thở, mờ mắt, yếu liệt) là Cơn tăng huyết áp cấp cứu — cần hạ áp có kiểm soát tại bệnh viện; tự hạ tụt quá nhanh dễ gây thiếu máu não!',
    srcName: 'Hội Tim mạch học Việt Nam & Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },

  // ===== CHỦ ĐỀ 2: BỆNH LÝ & CỜ ĐỎ MỌI ĐỘ TUỔI (10 CÂU) =====
  {
    id: 'Q11', cat: 'DISEASE', catLabel: '🩺 Sốt xuất huyết',
    img: '',
    q: 'Quan sát hình phân biệt 4 loại ban: Làm sao phân biệt nhanh chấm xuất huyết dưới da của Sốt xuất huyết với nốt phát ban đỏ thông thường?',
    opts: ['Ấn đáy cốc thủy tinh trong suốt hoặc kéo căng da — chấm đỏ KHÔNG biến mất', 'Chấm đỏ rất ngứa và biến mất ngay khi ấn tay vào', 'Luôn có mụn nước hình bầu dục ở lòng bàn tay'],
    ans: 0,
    exp: 'Chấm xuất huyết là máu thoát ra ngoài thành mạch nên khi ấn cốc kính/căng da màu đỏ KHÔNG mất đi. Giai đoạn nguy hiểm nhất của Sốt xuất huyết thường rơi vào ngày thứ 3–7 khi bắt đầu hạ sốt!',
    srcName: 'Quyết định 3848/QĐ-BYT — Sốt xuất huyết Dengue',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q12', cat: 'DISEASE', catLabel: '🩺 Tay Chân Miệng EV71',
    img: '',
    q: 'Trẻ bị Tay Chân Miệng đang chăm sóc tại nhà. Dấu hiệu CỜ ĐỎ đặc trưng của chủng EV71 báo hiệu biến chứng thần kinh phải đưa nhập viện NGAY là gì?',
    opts: ['Trẻ chảy dãi nhẹ do loét miệng', 'Trẻ GIẬT MÌNH CHỚI VỚI lúc thiu thiu ngủ (≥ 2 lần/30 phút), run chi, sốt cao > 39°C khó hạ', 'Có vài nốt phỏng nước nhỏ ở lòng bàn chân'],
    ans: 1,
    exp: 'Giật mình chới với, run chi, đi loạng choạng, mạch nhanh là dấu hiệu sớm tổn thương thân não do EV71 — cần nhập viện theo dõi ngay lập tức!',
    srcName: 'Phác đồ Tay Chân Miệng — Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q13', cat: 'DISEASE', catLabel: '🩺 Mắt — Cấp cứu Glôcôm',
    img: '',
    q: 'Quan sát hình Mắt: Người lớn tuổi đột ngột ĐỎ MẮT kèm đau nhức mắt dữ dội, nhức nửa đầu, buồn nôn và nhìn bóng đèn thấy QUẦNG CẦU VỒNG 7 SẮC. Đây là dấu hiệu nghi ngờ bệnh gì?',
    opts: ['Đau mắt đỏ thông thường, nhỏ nước muối vài ngày sẽ khỏi', 'Cơn Glôcôm góc đóng cấp (Thiên đầu thống) — CẤP CỨU NHÃN KHOA trong vài giờ kẻo mù vĩnh viễn!', 'Khô mắt do xem tivi nhiều'],
    ans: 1,
    exp: 'Glôcôm cấp tăng nhãn áp đột ngột gây đau nhức dữ dội + nhìn quầng cầu vồng + mờ mắt — tuyệt đối KHÔNG nhỏ thuốc chứa Corticoid mà phải đi cấp cứu chuyên khoa Mắt ngay.',
    srcName: 'Bệnh viện Mắt Trung ương & Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q14', cat: 'DISEASE', catLabel: '🩺 Nhi khoa — Sốt co giật',
    img: '',
    q: 'Trẻ 2 tuổi sốt cao đột ngột trợn mắt, gồng cứng co giật toàn thân. Cha mẹ cần làm gì ĐÚNG NHẤT?',
    opts: ['Nhét thìa inox/ngón tay vào miệng và vắt chanh để bé không cắn lưỡi', 'Đặt trẻ NẰM NGHIÊNG AN TOÀN trên mặt phẳng mềm, nới quần áo, nhìn đồng hồ đếm thời gian và gọi 115 nếu giật > 5 phút', 'Ôm ghì thật chặt tay chân bé để hết giật'],
    ans: 1,
    exp: 'Nhét vật cứng vào miệng dễ gây gãy răng, tắc đường thở! Đặt nằm nghiêng an toàn giúp đờm dãi chảy ra ngoài, tuyệt đối không đổ thuốc/chanh vào miệng khi đang giật.',
    srcName: 'Hướng dẫn Nhi khoa — Sốt co giật (BYT)',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q15', cat: 'DISEASE', catLabel: '🩺 Soi họng — Bạch hầu',
    img: '',
    q: 'Quan sát hình soi họng: Điểm khác biệt đáng sợ nhất giúp nghi ngờ BỆNH BẠCH HẦU (cấp cứu truyền nhiễm) so với viêm amidan mủ thông thường là gì?',
    opts: ['Mảng giả mạc màu TRẮNG XÁM dày bám chặt dai ở họng, dễ chảy máu khi chạm vào kèm cổ sưng bạnh', 'Họng hơi đỏ rát nhẹ, không sốt', 'Chỉ có vài chấm mủ trắng nhỏ dễ bong'],
    ans: 0,
    exp: 'Mảng giả mạc trắng xám bám chắc dễ chảy máu là dấu hiệu đặc trưng của Bạch hầu — KHÔNG tự cạy bóc mảng trắng, phải cách ly hô hấp và đi viện truyền huyết thanh kháng độc tố ngay!',
    srcName: 'Cục Y tế Dự phòng — Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q16', cat: 'DISEASE', catLabel: '🩺 Đái tháo đường',
    img: '',
    q: 'Người bệnh Đái tháo đường đột ngột vã mồ hôi lạnh, run tay, tim đập nhanh, đo đường huyết chỉ còn 3,2 mmol/L (còn tỉnh táo). Xử trí chuẩn theo Quy tắc 15–15 là gì?',
    opts: ['Tiêm thêm 1 mũi Insulin ngay cho ổn định', 'Uống ngay 15g đường hấp thu nhanh (nửa ly nước ngọt có đường / 3 viên đường), chờ 15 phút đo lại đường huyết', 'Nằm ngủ chờ tự hồi phục'],
    ans: 1,
    exp: 'Hạ đường huyết (< 3,9 mmol/L) nguy hiểm chết người nhanh hơn tăng đường huyết! Quy tắc 15–15 giúp nâng đường huyết kịp thời; nếu đã lơ mơ/hôn mê thì KHÔNG đổ nước vào miệng mà gọi 115 ngay.',
    srcName: 'Hướng dẫn Đái tháo đường Type 2 — Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q17', cat: 'DISEASE', catLabel: '🩺 Gan Mật & Sơ sinh',
    img: '',
    q: 'Trẻ sơ sinh bị vàng da. Dấu hiệu nào sau đây cảnh báo VÀNG DA BỆNH LÝ cần đưa đi viện đo Bilirubin NGAY (không được chỉ phơi nắng ở nhà)?',
    opts: ['Vàng xuất hiện sớm TRONG 24 GIỜ ĐẦU sau sinh, vàng lan xuống bụng/tay chân, hoặc phân bạc trắng như phân cò', 'Vàng nhẹ ở mặt vào ngày thứ 3, bé bú rất tốt và ngủ ngoan', 'Da hơi ửng hồng khi bé khóc'],
    ans: 0,
    exp: 'Vàng da sớm trong 24h đầu, vàng tới lòng bàn tay/chân hoặc phân bạc màu là cờ đỏ vàng da bệnh lý/teo đường mật — cần chiếu đèn chuyên dụng tại bệnh viện để tránh tổn thương não vĩnh viễn.',
    srcName: 'Hướng dẫn Chăm sóc Sơ sinh — Bộ Y tế',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q18', cat: 'DISEASE', catLabel: '🩺 Ung thư — Cảnh báo sớm',
    img: '',
    q: 'Theo khuyến cáo tầm soát 5 Ung thư phổ biến tại Việt Nam, người mang virus Viêm gan B/C mạn tính hoặc xơ gan nên tầm soát sớm Ung thư gan bằng cách nào?',
    opts: ['Đợi khi nào đau bụng và vàng da mới đi khám', 'Siêu âm gan và xét nghiệm máu AFP định kỳ mỗi 6 tháng', 'Chỉ cần uống nước mát gan hàng ngày là đủ'],
    ans: 1,
    exp: 'Ung thư gan giai đoạn đầu gần như không có triệu chứng. Siêu âm ổ bụng + xét nghiệm AFP mỗi 6 tháng giúp phát hiện khối u nhỏ khi còn khả năng điều trị triệt để.',
    srcName: 'Bệnh viện K & Bộ Y tế — Tầm soát Ung thư',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q19', cat: 'DISEASE', catLabel: '🩺 Thai kỳ — Tiền sản giật',
    img: '',
    q: 'Thai phụ ở tuần thai thứ 30 đo huyết áp 160/105 mmHg kèm đau đầu dữ dội, nhìn mờ chớp sáng và đau tức vùng thượng vị. Đây là tình huống gì?',
    opts: ['Mệt mỏi bình thường do mang thai tháng cuối', 'Dấu hiệu Tiền sản giật nặng có nguy cơ sản giật — PHẢI ĐẾN CẤP CỨU SẢN KHOA NGAY LẬP TỨC!', 'Thiếu ngủ nhẹ, chỉ cần uống nước đường nằm nghỉ'],
    ans: 1,
    exp: 'HA tăng cao kèm đau đầu dữ dội, rối loạn thị giác, đau thượng vị ở thai phụ là cờ đỏ Tiền sản giật nặng đe dọa tính mạng cả mẹ và thai nhi.',
    srcName: 'Hướng dẫn Quốc gia Chăm sóc Sức khỏe Sinh sản — BYT',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q20', cat: 'DISEASE', catLabel: '🩺 Lão khoa — Sepsis',
    img: '',
    q: 'Ở người cao tuổi (≥ 75 tuổi), một cơn viêm phổi nặng hoặc Nhiễm trùng huyết (Sepsis) thường có dấu hiệu cảnh báo sớm bất ngờ nào dễ bị người nhà bỏ sót?',
    opts: ['Luôn sốt cao 40°C rõ ràng như người trẻ', 'Đột ngột LÚ LẪN, ngủ gà, bỏ ăn, thở nhanh dù KHÔNG sốt cao (thậm chí hạ thân nhiệt < 36°C)', 'Chỉ hắt hơi nhẹ'],
    ans: 1,
    exp: 'Người cao tuổi đáp ứng sốt yếu! Khi ông bà đột ngột lú lẫn/li bì trong vài giờ kèm thở nhanh ≥ 22 lần/phút hoặc tụt huyết áp, phải nghĩ ngay tới Nhiễm trùng huyết/Viêm phổi nặng và đưa đi viện ngay!',
    srcName: 'Bệnh viện Lão khoa Trung ương & WHO',
    srcUrl: 'https://moh.gov.vn'
  },

  // ===== CHỦ ĐỀ 3: AN TOÀN DÙNG THUỐC & ĐƠN THUỐC TT 26/2025 (8 CÂU) =====
  {
    id: 'Q21', cat: 'DRUG', catLabel: '💊 An toàn Thuốc',
    img: '', wikiEn: 'Ibuprofen', wikiVi: 'Ibuprofen',
    q: 'Đang mùa dịch Sốt xuất huyết, bạn bị sốt cao 39°C và đau nhức đầu. Nhóm thuốc giảm đau hạ sốt nào TUYỆT ĐỐI PHẢI TRÁNH khi chưa loại trừ Sốt xuất huyết?',
    opts: ['Paracetamol (Acetaminophen) đúng liều', 'Ibuprofen, Aspirin và các thuốc kháng viêm NSAID (vì làm tăng nguy cơ xuất huyết tiêu hóa nặng!)', 'Oresol bù nước điện giải'],
    ans: 1,
    exp: 'Ibuprofen và Aspirin ức chế tiểu cầu và kích ứng niêm mạc dạ dày, dễ gây xuất huyết ồ ạt đe dọa tính mạng ở người Sốt xuất huyết!',
    srcName: 'Quyết định 3848/QĐ-BYT & Cục Quản lý Dược',
    srcUrl: 'https://dichvucong.dav.gov.vn'
  },
  {
    id: 'Q22', cat: 'DRUG', catLabel: '💊 Trùng hoạt chất',
    img: '', wikiEn: 'Paracetamol', wikiVi: 'Paracetamol',
    q: 'Một người đang uống viên cảm cúm tổng hợp (có chứa Paracetamol 500mg), lại uống thêm 1 viên hạ sốt Panadol/Efferalgan 500mg cùng lúc. Nguy cơ nguy hiểm nhất là gì?',
    opts: ['Tăng hiệu quả hạ sốt gấp đôi rất tốt', 'QUÁ LIỀU TRÙNG HOẠT CHẤT PARACETAMOL gây tổn thương gan cấp nguy hiểm tính mạng!', 'Không ảnh hưởng gì vì khác tên thương mại'],
    ans: 1,
    exp: 'Rất nhiều thuốc cảm cúm tổng hợp đã chứa sẵn Paracetamol! Uống chồng lên nhau dễ vượt ngưỡng tối đa (4g/ngày người lớn, 60mg/kg/ngày trẻ em) gây suy gan cấp.',
    srcName: 'Cục Quản lý Dược — Bộ Y tế & OpenFDA',
    srcUrl: 'https://dichvucong.dav.gov.vn'
  },
  {
    id: 'Q23', cat: 'DRUG', catLabel: '💊 Pha Oresol chuẩn',
    img: '', wikiEn: 'Oral_rehydration_therapy', wikiVi: 'Oresol',
    q: 'Khi trẻ bị tiêu chảy cấp, cha mẹ pha gói Oresol (loại pha 200 ml nước). Cách pha nào ĐÚNG chuẩn Bộ Y tế?',
    opts: ['Chia đôi gói Oresol pha với nửa cốc cho bé dễ uống hết', 'Pha ĐÚNG NGUYÊN 1 GÓI với ĐÚNG 200 ml nước đun sôi để nguội (không pha đặc hơn, không pha bằng sữa/nước ngọt)', 'Pha thật đặc với 50 ml nước để bé uống 1 ngụm cho đủ chất'],
    ans: 1,
    exp: 'Pha Oresol quá đặc làm tăng natri máu gây co giật, tổn thương não ở trẻ nhỏ! Luôn pha đúng lượng nước ghi trên bao bì và bỏ dung dịch quá 24 giờ.',
    srcName: 'WHO & Bộ Y tế — Xử trí tiêu chảy cấp',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q24', cat: 'DRUG', catLabel: '💊 Hạn mở nắp TT 23/2023',
    img: '',
    q: 'Một lọ thuốc nhỏ mắt còn hạn sử dụng (HSD) trên vỏ hộp tới năm 2028, nhưng đã mở nắp dùng từ 2 tháng trước. Bạn nên làm gì?',
    opts: ['Dùng tiếp bình thường vì HSD in trên hộp vẫn còn tận 2 năm', 'BỎ NGAY — hầu hết thuốc nhỏ mắt chỉ dùng tối đa 15–30 ngày sau khi mở nắp (theo TT 23/2023/TT-BYT) vì nguy cơ nhiễm khuẩn', 'Rửa đầu lọ bằng nước sôi rồi nhỏ tiếp'],
    ans: 1,
    exp: 'Hạn sử dụng (HSD) chỉ áp dụng khi chưa mở nắp! Thuốc nhỏ mắt/siro sau khi mở nắp dễ nhiễm vi khuẩn gây loét giác mạc — luôn ghi ngày mở nắp lên thân lọ.',
    srcName: 'Thông tư 23/2023/TT-BYT — Ghi nhãn & Hạn sau mở nắp',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q25', cat: 'DRUG', catLabel: '💊 Đông – Tây kết hợp',
    img: '',
    q: 'Khi người bệnh cần dùng cả Thuốc Tây (theo đơn) và Thuốc Nam/Thuốc Bắc bổ trợ, khoảng cách thời gian tối thiểu giữa 2 loại thuốc nên là bao lâu?',
    opts: ['Uống chung một ngụm nước thuốc sắc cho tiện', 'Uống CÁCH NHAU ÍT NHẤT 2 GIỜ (và luôn kiểm tra tương tác thuốc chống đông/huyết áp/tiểu đường)', 'Cách nhau 5 phút là đủ'],
    ans: 1,
    exp: 'Tanin, chất xơ và hoạt chất trong thảo dược có thể kết tủa hoặc làm thay đổi hấp thu thuốc Tây. Luôn uống cách nhau ≥ 2 giờ và hỏi bác sĩ với các vị tương tác cao.',
    srcName: 'Hướng dẫn Phối hợp Đông – Tây y an toàn (BYT)',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q26', cat: 'DRUG', catLabel: '📋 Đơn thuốc TT 26/2025',
    img: '',
    q: 'Theo Thông tư 26/2025/TT-BYT (hiệu lực từ 01/07/2025), một đơn thuốc ngoại trú hợp lệ có giá trị mua/lĩnh thuốc trong thời hạn bao nhiêu ngày kể từ ngày kê đơn?',
    opts: ['Trong vòng 05 ngày kể từ ngày kê đơn', 'Trong vòng 06 tháng, mua lại bao nhiêu lần tùy thích', 'Không có thời hạn'],
    ans: 0,
    exp: 'Đơn thuốc có giá trị mua/lĩnh trong 05 ngày; mẫu mới TT 26/2025/TT-BYT bổ sung bắt buộc Số định danh cá nhân/CCCD, cân nặng & bố mẹ nếu trẻ < 72 tháng, và số lượng < 10 phải ghi số 0 phía trước (vd: 05 viên).',
    srcName: 'Thông tư 26/2025/TT-BYT — Quy định Đơn thuốc',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q27', cat: 'DRUG', catLabel: '🍯 Mật ong & Trẻ nhỏ',
    img: '', wikiEn: 'Honey', wikiVi: 'Mật_ong',
    q: 'Quan sát ảnh Mật ong tự nhiên: Vì sao WHO và Bộ Y tế CẤM TUYỆT ĐỐI không dùng mật ong (dù chỉ 1 giọt rơ lưỡi) cho trẻ DƯỚI 12 THÁNG TUỔI?',
    opts: ['Vì mật ong quá ngọt làm bé lười bú', 'Vì mật ong có thể chứa bào tử vi khuẩn Clostridium botulinum gây liệt cơ, ngộ độc tử vong ở trẻ < 1 tuổi!', 'Vì mật ong gây sâu răng sữa'],
    ans: 1,
    exp: 'Hệ tiêu hóa trẻ < 1 tuổi chưa đủ sức ngăn bào tử Botulinum nảy mầm tiết độc tố thần kinh! Chỉ dùng mật ong dịu ho đêm cho trẻ TỪ 1 TUỔI TRỞ LÊN.',
    srcName: 'WHO & AHA — An toàn Mật ong ở trẻ nhũ nhi',
    srcUrl: 'https://www.who.int'
  },
  {
    id: 'Q28', cat: 'DRUG', catLabel: '💊 Ranh giới thuốc Rx',
    img: '', wikiEn: 'Amoxicillin', wikiVi: 'Amoxicillin',
    q: 'Trẻ bị cảm lạnh chảy nước mũi trong, ho nhẹ 2 ngày (90% do virus). Có nên tự ra mua kháng sinh Amoxicillin uống cho "chắc ăn" không?',
    opts: ['KHÔNG — kháng sinh không diệt được virus, tự uống bừa bãi gây kháng kháng sinh, loạn khuẩn ruột và dị ứng sốc phản vệ', 'Nên uống ngay 2 ngày thấy đỡ thì ngưng', 'Nên dùng lại đơn kháng sinh cũ của người khác'],
    ans: 0,
    exp: 'Kháng sinh là thuốc kê đơn (Rx) — chỉ diệt vi khuẩn khi bác sĩ khám xác định nhiễm khuẩn và phải uống đủ liều, đủ ngày.',
    srcName: 'Chiến lược Quốc gia Phòng chống Kháng thuốc — BYT',
    srcUrl: 'https://moh.gov.vn'
  },

  // ===== CHỦ ĐỀ 4: NHÌN ẢNH THỰC TẾ NHẬN DIỆN CÂY THUỐC NAM & THUỐC BẮC (12 CÂU) =====
  {
    id: 'Q29', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Ginger', wikiVi: 'Gừng',
    q: 'Nhìn ảnh thực tế (Gừng — Zingiber officinale): Công dụng nổi bật nhất của Gừng tươi là ấm bụng, chống nôn/say xe. Tuy nhiên trường hợp nào NÊN TRÁNH dùng Gừng liều cao?',
    opts: ['Người đang bị lạnh bụng, say tàu xe', 'Người đang sốt cao, chảy máu cam/trĩ xuất huyết hoặc loét dạ dày đang chảy máu', 'Người vừa đi mưa lạnh về'],
    ans: 1,
    exp: 'Gừng có tính cay ấm, hoạt huyết nhẹ — rất tốt cho cảm lạnh/đầy bụng hàn nhưng không phù hợp khi đang sốt cao hoặc xuất huyết.',
    srcName: 'Dược điển Việt Nam V • Viện Dược liệu BYT',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q30', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Houttuynia_cordata', wikiVi: 'Diếp_cá',
    q: 'Nhìn ảnh thực tế cây thuốc Nam có lá hình TIM nhọn đầu, thân hơi tím, vò ra có mùi TANH CÁ đặc trưng. Đây là cây gì và công dụng chính?',
    opts: ['Rau Diếp cá (Ngư tinh thảo) — thanh nhiệt, hỗ trợ táo bón nhẹ & trĩ độ 1', 'Lá Lốt — làm ấm khớp', 'Cây Ngải cứu — chườm đau lưng'],
    ans: 0,
    exp: 'Diếp cá mọc khỏe nơi râm ẩm cả 3 miền, giàu flavonoid & chất xơ hỗ trợ thanh nhiệt và trĩ nhẹ — nhớ rửa thật kỹ ngâm nước muối loãng nếu dùng tươi.',
    srcName: 'Cây thuốc Việt Nam (Đỗ Tất Lợi) • Viện Dược liệu',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q31', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Turmeric', wikiVi: 'Nghệ',
    q: 'Nhìn ảnh củ Nghệ vàng (Curcuma longa — ruột vàng cam rực rỡ): Tại sao người bị LOÉT DẠ DÀY CÓ NGUY CƠ CHẢY MÁU phải phân biệt thật kỹ Nghệ vàng với Nghệ đen (Nga truật)?',
    opts: ['Vì Nghệ đen (ruột tím xanh) có tính PHÁ HUYẾT hành khí mạnh — có thể làm vết loét dạ dày chảy máu nặng hơn!', 'Hai loại hoàn toàn giống nhau, dùng loại nào cũng được', 'Nghệ đen chỉ ngọt hơn Nghệ vàng'],
    ans: 0,
    exp: 'Rất nhiều người nhầm lẫn! Nghệ vàng (Curcumin) hỗ trợ làm dịu niêm mạc dạ dày, còn Nghệ đen có tính phá huyết KHÔNG dùng cho người loét dạ dày xuất huyết hoặc phụ nữ mang thai!',
    srcName: 'Dược điển Việt Nam V • Viện Dược liệu BYT',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q32', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Phyllanthus_urinaria', wikiVi: 'Diệp_hạ_châu',
    q: 'Nhìn ảnh thực tế cây Diệp hạ châu (Chó đẻ răng cưa): Dấu hiệu nhận diện "vàng" ngoài tự nhiên và KIÊNG KỴ tuyệt đối của cây này là gì?',
    opts: ['Có hàng quả tròn nhỏ xếp đều ngay DƯỚI MẶT LÁ • CẤM TUYỆT ĐỐI cho phụ nữ mang thai!', 'Lá to hình tim có gai • Chỉ dùng cho phụ nữ mang thai', 'Hoa màu vàng to • Uống thay nước lọc quanh năm không sao'],
    ans: 0,
    exp: '"Diệp hạ châu" nghĩa là hạt ngọc dưới lá! Cây hỗ trợ mát gan lợi tiểu từng đợt ngắn, nhưng CẤM phụ nữ mang thai (nguy cơ co bóp tử cung) và KHÔNG thay thuốc kháng virus Viêm gan B/C.',
    srcName: 'Viện Dược liệu Bộ Y tế — Diệp hạ châu',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q33', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Aloe_vera', wikiVi: 'Lô_hội',
    q: 'Nhìn ảnh thực tế cây Lô hội (Nha đam): Trước khi lấy phần gel trong bôi làm dịu da cháy nắng (bỏng nhẹ độ 1), thao tác sơ chế BẮT BUỘC là gì?',
    opts: ['Dựng lá chảy hết nhựa, gọt sạch hoàn toàn vỏ xanh & lớp NHỰA VÀNG (Aloin) rồi rửa sạch gel trong', 'Xay nguyên cả vỏ xanh và nhựa vàng đắp thẳng lên vết bỏng sâu', 'Nướng cháy vỏ rồi đắp nóng'],
    ans: 0,
    exp: 'Lớp nhựa vàng (Aloin/Latex) sát vỏ gây kích ứng rát da mạnh và tiêu chảy mất nước/hạ kali nếu uống! Chỉ dùng gel trong sạch trên vùng da đỏ lành lặn (không bôi vết bỏng hở).',
    srcName: 'WHO Monographs & Dược điển VN V',
    srcUrl: 'https://www.who.int'
  },
  {
    id: 'Q34', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Centella_asiatica', wikiVi: 'Rau_má',
    q: 'Nhìn ảnh thực tế cây Rau má (Centella asiatica — lá tròn hình thận mép khía tai bèo): Lưu ý an toàn quan trọng khi dùng Rau má là gì?',
    opts: ['Rửa sạch ngâm nước muối kỹ phòng ký sinh trùng, tối đa ~30–40g tươi/ngày, không uống thay nước lọc liên tục > 4 tuần', 'Uống càng nhiều (2–3 lít/ngày) thay nước lọc càng tốt cho mọi người', 'Không cần rửa kỹ vì cây mọc dưới đất rất sạch'],
    ans: 0,
    exp: 'Rau má mọc sát đất ẩm dễ nhiễm trứng sán/vi khuẩn nếu rửa ẩu; uống quá nhiều kéo dài dễ gây lạnh bụng, đầy hơi hoặc tương tác thuốc an thần.',
    srcName: 'Dược điển Việt Nam V • Viện Dược liệu',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q35', cat: 'HERB', catLabel: '🌿 Cây Thuốc Nam',
    img: '', wikiEn: 'Artemisia_vulgaris', wikiVi: 'Ngải_cứu',
    q: 'Nhìn ảnh thực tế cây Ngải cứu (lá xẻ thùy sâu, mặt trên xanh sẫm, mặt dưới TRẮNG BẠC có lông nhung): Cách dùng nào tại nhà AN TOÀN & hiệu quả cho đau mỏi cổ vai gáy do lạnh?',
    opts: ['Sao nóng Ngải cứu với muối hạt + gừng, bọc khăn dày chườm ấm 15 phút (kiểm tra nhiệt tránh bỏng)', 'Xay uống 2 cốc nước cốt Ngải cứu sống mỗi ngày cho phụ nữ mang thai', 'Đắp trực tiếp khi khớp đang sưng nóng đỏ cấp'],
    ans: 0,
    exp: 'Chườm ấm muối ngải cứu ngoài da giúp giãn cơ rất an toàn; ngược lại, uống nước cốt ngải cứu liều cao kéo dài chứa thujone và CẤM ở phụ nữ mang thai.',
    srcName: 'Viện Dược liệu Bộ Y tế — Ngải cứu',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q36', cat: 'HERB', catLabel: '🍵 Cây Thuốc Bắc',
    img: '', wikiEn: 'Lonicera_japonica', wikiVi: 'Kim_ngân',
    q: 'Nhìn ảnh thực tế dây leo có bông hoa MỚI NỞ MÀU TRẮNG rồi chuyển sang MÀU VÀNG trên cùng một cành. Đây là vị thuốc Bắc/Nam quý nào?',
    opts: ['Kim ngân hoa (Lonicera japonica) — thanh nhiệt giải độc, thường phối Liên kiều trong bài Ngân Kiều Tán', 'Cam thảo Bắc', 'Hoàng kỳ'],
    ans: 0,
    exp: 'Vì trên cành luôn có cả hoa trắng (Ngân) và hoa vàng (Kim) nên gọi là Kim ngân hoa — trồng rất tốt ở miền núi phía Bắc Việt Nam, thu hái lúc nụ sắp nở là giàu dược chất nhất.',
    srcName: 'Dược điển Việt Nam V • Kim ngân hoa',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q37', cat: 'HERB', catLabel: '🍵 Cây Thuốc Bắc',
    img: '', wikiEn: 'Liquorice', wikiVi: 'Cam_thảo',
    q: 'Nhìn ảnh thực tế vị thuốc Bắc Cam thảo (Glycyrrhiza — vị ngọt đậm, hay dùng điều hòa thang thuốc). Nhóm bệnh nhân nào KIÊNG KỴ dùng Cam thảo kéo dài?',
    opts: ['Người bị TĂNG HUYẾT ÁP, SUY TIM, PHÙ hoặc đang uống thuốc lợi tiểu (vì Glycyrrhizin gây giữ muối nước & hạ kali máu!)', 'Người bình thường uống 1 lần bài Cát Cánh Thang 3 ngày', 'Không ai cần kiêng vì Cam thảo rất lành'],
    ans: 0,
    exp: 'Glycyrrhizin trong Cam thảo làm giữ natri, mất kali và tăng huyết áp rõ rệt khi dùng liên tục — đồng thời tuyệt đối tránh nhầm hạt Cam thảo dây (đỏ đen kịch độc!).',
    srcName: 'Dược điển Việt Nam V & Cảnh báo tương tác BYT',
    srcUrl: 'https://dichvucong.dav.gov.vn'
  },
  {
    id: 'Q38', cat: 'HERB', catLabel: '🍵 Cây Thuốc Bắc',
    img: '', wikiEn: 'Salvia_miltiorrhiza', wikiVi: 'Đan_sâm',
    q: 'Nhìn ảnh thực tế cây Đan sâm (vỏ rễ màu ĐỎ GẠCH đặc trưng) và Đương quy: Cảnh báo TƯƠNG TÁC ĐỎ nguy hiểm nhất khi dùng các vị hoạt huyết này là gì?',
    opts: ['Tương tác mạnh với thuốc CHỐNG ĐÔNG MÁU / KHÁNG TIỂU CẦU (Warfarin, Aspirin, Clopidogrel) gây nguy cơ XUẤT HUYẾT NẶNG!', 'Làm buồn ngủ nhẹ vào buổi sáng', 'Không có bất kỳ tương tác nào với thuốc Tây'],
    ans: 0,
    exp: 'Đan sâm, Đương quy và cả Bạch quả (Ginkgo) đều làm tăng tác dụng chống đông máu — tuyệt đối không tự phối hợp khi đang uống thuốc tim mạch/chống đông hoặc sắp phẫu thuật!',
    srcName: 'Cảnh báo tương tác Dược liệu – Tân dược (BYT & WHO)',
    srcUrl: 'https://moh.gov.vn'
  },
  {
    id: 'Q39', cat: 'HERB', catLabel: '🍵 Cây Thuốc Bắc',
    img: '', wikiEn: 'Angelica_sinensis', wikiVi: 'Đương_quy',
    q: 'Tại Việt Nam, các vị thuốc Bắc quý như Đương quy, Cát cánh, Đảng sâm, Đan sâm đã được di thực trồng thành công đạt chuẩn GACP-WHO tốt nhất ở vùng khí hậu nào?',
    opts: ['Vùng núi cao mát mẻ (> 800–1.500m) như Sa Pa/Bắc Hà (Lào Cai), Hà Giang, Đà Lạt (Lâm Đồng), Kon Tum', 'Vùng ngập mặn ven biển quanh năm', 'Vùng sa mạc nắng nóng > 42°C'],
    ans: 0,
    exp: 'Các cây thuốc Bắc ưa khí hậu á ôn đới mát (15–22°C) và đất mùn thoát nước tốt — Sa Pa, Bắc Hà, Hà Giang, Kon Tum và Đà Lạt là những "thủ phủ" trồng di thực rất thành công của Việt Nam.',
    srcName: 'Quy hoạch vùng trồng Dược liệu — Viện Dược liệu BYT',
    srcUrl: 'https://nimm.org.vn'
  },
  {
    id: 'Q40', cat: 'HERB', catLabel: '🌼 Tự nhiên Phương Tây',
    img: '', wikiEn: 'Ginkgo_biloba', wikiVi: 'Bạch_quả',
    q: 'Nhìn ảnh thực tế lá hình chiếc quạt xẻ đôi của cây Bạch quả (Ginkgo biloba): Điều nào SAU ĐÂY LÀ ĐÚNG về an toàn khi sử dụng Bạch quả?',
    opts: ['Chỉ dùng dạng cao khô chuẩn hóa đã loại acid ginkgolic có SĐK Bộ Y tế; TUYỆT ĐỐI KHÔNG ăn hạt Bạch quả tươi sống vì chứa độc tố gây co giật!', 'Hái lá tươi ăn sống và ăn thật nhiều hạt tươi mỗi ngày càng bổ não', 'Dùng chung thoải mái với thuốc chống đông Warfarin'],
    ans: 0,
    exp: 'Hạt Bạch quả sống chứa độc tố Ginkgotoxin có thể gây co giật (đặc biệt nguy hiểm ở trẻ em), và Ginkgo tương tác mạnh với thuốc chống đông máu!',
    srcName: 'EMA European Union Herbal Monograph — Ginkgo biloba',
    srcUrl: 'https://www.ema.europa.eu'
  }
];

  // ===== 12 THỬ THÁCH ĐÚNG / SAI NHANH — PHÁ BỎ LẦM TƯỞNG CHẾT NGƯỜI =====
  const MYTH_BANK_12 = [
    { id: 'M01', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: './assets/fa_burn.jpg', q: 'Bôi kem đánh răng hoặc nước mắm lên vết bỏng nước sôi giúp làm dịu nhanh và tránh phồng rộp?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG! Kem đánh răng/nước mắm giữ nhiệt, gây bỏng sâu hơn và nhiễm trùng nặng. Chỉ xả nước mát sạch 15–20 phút rồi che gạc vô khuẩn.', srcName: 'WHO & Hội Chữ thập đỏ' },
    { id: 'M02', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: './assets/fa_fast.jpg', q: 'Khi nghi người nhà bị đột quỵ (méo miệng, yếu tay), cần chích máu 10 đầu ngón tay và cho uống thuốc ngay?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG CHẾT NGƯỜI! Chích máu hoàn toàn vô ích, tự đổ thuốc vào miệng dễ gây sặc phổi. Phải ghi giờ khởi phát và gọi 115 ngay!', srcName: 'Hội Đột quỵ Việt Nam' },
    { id: 'M03', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: './assets/fa_drowning.jpg', q: 'Trẻ đuối nước vớt lên bờ bị bất tỉnh, không thở: cần dốc ngược lên vai chạy vòng quanh để xóc nước ra trước?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG! Xóc nước làm mất thời gian vàng cứu não và gây trào ngược thức ăn vào phổi. Phải đặt nằm ngửa, thổi ngạt và ép tim CPR ngay!', srcName: 'AHA 2025 & WHO' },
    { id: 'M04', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Nhi khoa', img: '', q: 'Khi trẻ sốt cao co giật, tuyệt đối KHÔNG nhét thìa, đũa hay ngón tay vào miệng trẻ?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 0, exp: 'ĐÚNG! Nhét vật cứng vào miệng gây gãy răng, chấn thương nướu và tắc đường thở. Chỉ đặt trẻ nằm nghiêng an toàn, nới quần áo và gọi 115 nếu giật > 5 phút.', srcName: 'Hướng dẫn Nhi khoa BYT' },
    { id: 'M05', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: '', q: 'Khi bị chảy máu cam, nên ngửa cổ thật cao ra sau để máu không chảy ra ngoài?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG! Ngửa cổ khiến máu chảy ngược xuống họng gây sặc hoặc nôn. Đúng chuẩn là CÚI ĐẦU NHẸ VỀ TRƯỚC và bóp chặt hai cánh mũi 10–15 phút.', srcName: 'AHA First Aid 2025' },
    { id: 'M06', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: '', q: 'Khi bị rắn cắn, cần rạch vết cắn, dùng miệng hút nọc độc và ga-rô thật chặt phía trên vết cắn?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG NGUY HIỂM! Rạch/hút nọc gây chảy máu ồ ạt, nhiễm trùng; ga-rô chặt gây hoại tử phải cắt cụt chi. Hãy trấn an, bất động chi thấp hơn tim và chuyển viện có huyết thanh kháng nọc ngay.', srcName: 'Trung tâm Chống độc BV Bạch Mai' },
    { id: 'M07', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: '', q: 'Ngón tay bị đứt lìa cần bọc trong gạc sạch ẩm nước muối sinh lý, cho vào túi nilon buộc kín rồi mới đặt túi vào xô nước đá?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 0, exp: 'ĐÚNG CHUẨN VI PHẪU! Không bao giờ ngâm trực tiếp phần chi đứt rời vào nước đá vì sẽ gây bỏng lạnh chết tế bào.', srcName: 'Chấn thương Chỉnh hình BYT' },
    { id: 'M08', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Thuốc', img: '', q: 'Trẻ bị sốt xuất huyết có thể tự mua Ibuprofen hoặc Aspirin uống cho hạ sốt nhanh hơn Paracetamol?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG CỰC NGUY HIỂM! Ibuprofen và Aspirin gây xuất huyết tiêu hóa nặng và rối loạn đông máu ở bệnh nhân sốt xuất huyết. Chỉ dùng Paracetamol đúng liều!', srcName: 'QĐ 3848/QĐ-BYT' },
    { id: 'M09', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: './assets/fa_heimlich.jpg', q: 'Theo AHA 2025, người lớn hóc dị vật nặng còn tỉnh cần luân phiên 5 lần vỗ lưng và 5 lần ép bụng (Heimlich)?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 0, exp: 'ĐÚNG! AHA 2025 khuyến cáo luân phiên 5 vỗ lưng giữa hai xương bả vai và 5 ép bụng (Heimlich) cho tới khi dị vật bật ra.', srcName: 'AHA Guidelines 2025' },
    { id: 'M10', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Thuốc', img: '', q: 'Uống thuốc Tây cùng lúc với nước sắc thuốc Nam/Bắc sẽ giúp bệnh nhanh khỏi gấp đôi?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 1, exp: 'LẦM TƯỞNG! Nhiều dược liệu tương tác với thuốc Tây làm giảm tác dụng hoặc tăng độc tính gan/thận. Luôn uống cách nhau tối thiểu 2 giờ và hỏi dược sĩ/bác sĩ.', srcName: 'Dược điển Việt Nam V' },
    { id: 'M11', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Sơ cứu', img: './assets/fa_cpr.jpg', q: 'Tốc độ ép tim ngoài lồng ngực chuẩn cho người lớn là 100–120 lần/phút, sâu 5–6 cm?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 0, exp: 'ĐÚNG! Ép mạnh và đều 100–120 lần/phút (gần 2 nhịp/giây), để lồng ngực nảy lên hoàn toàn sau mỗi nhịp ép.', srcName: 'AHA CPR 2025' },
    { id: 'M12', cat: 'MYTH', catLabel: '⚡ Lầm tưởng Cấp cứu', img: '', q: 'Người bệnh đái tháo đường bị hạ đường huyết (vã mồ hôi lạnh, run tay, còn tỉnh) cần uống ngay 15g đường nhanh (nửa ly nước ngọt) theo quy tắc 15–15?', opts: ['✅ ĐÚNG chuẩn y khoa', '❌ LẦM TƯỞNG nguy hiểm'], ans: 0, exp: 'ĐÚNG! Quy tắc 15–15 cứu não kịp thời khi đường huyết tụt < 3,9 mmol/L. Nếu bệnh nhân đã lơ mơ/hôn mê thì KHÔNG đổ nước vào miệng mà gọi 115 ngay.', srcName: 'Hướng dẫn Đái tháo đường BYT' }
  ];

  const RANKS = [
    { min: 0,  icon: '🌱', title: 'Tân binh Sơ cứu', color: '#0F766E' },
    { min: 8,  icon: '🩹', title: 'Người bảo vệ Gia đình', color: '#0284C7' },
    { min: 18, icon: '🩺', title: 'Kỹ thuật viên Phản xạ', color: '#7C3AED' },
    { min: 32, icon: '🚑', title: 'Đội trưởng Giờ Vàng', color: '#D97706' },
    { min: 45, icon: '👑', title: 'Bậc thầy Sơ cứu ViMeBo', color: '#DC2626' }
  ];

  let qState = {
    mode: 'SPEED', // SPEED | MYTH | TOPIC
    topic: 'ALL',
    questions: [],
    idx: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    hearts: 3,
    answered: false,
    timeLeft: 25,
    timerId: null,
    soundOn: true,
    correctCount: 0
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(KEY_QUIZ_STATS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { bestScore: 0, bestStreak: 0, mastered: [], gamesPlayed: 0 };
  }

  function saveStats(st) {
    try { localStorage.setItem(KEY_QUIZ_STATS, JSON.stringify(st)); } catch (e) {}
  }

  function getRank(masteredCount) {
    let cur = RANKS[0];
    for (let i = 0; i < RANKS.length; i++) {
      if (masteredCount >= RANKS[i].min) cur = RANKS[i];
    }
    return cur;
  }

  // ---- WEB AUDIO API SOUND FX (100% OFFLINE, ZERO MP3 FILES) ----
  let audioCtx = null;
  function playTone(type) {
    if (!qState.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'ok') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.3, now);
        osc.frequency.setValueAtTime(880, now + 0.09);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (type === 'bad') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(150, now + 0.22);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (type === 'win') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        osc.frequency.setValueAtTime(1046.5, now + 0.3);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
        osc.start(now);
        osc.stop(now + 0.52);
      }
    } catch (e) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function clearTimer() {
    if (qState.timerId) { clearInterval(qState.timerId); qState.timerId = null; }
  }

  function stopQuizTts() {
    if ('speechSynthesis' in window) try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  function buildVisualScene(q) {
    if (q.img) {
      return `<div class="qa-visual-img-wrap"><img src="${esc(q.img)}" alt="${esc(q.catLabel)}" onerror="this.parentElement.style.display='none'" /></div>`;
    }
    const palette = {
      FIRSTAID: { bg: 'linear-gradient(135deg,#FEE2E2,#FECACA)', ink: '#991B1B', ico: '🚨', sub: 'Tình huống Sơ cứu Cấp cứu' },
      DISEASE:  { bg: 'linear-gradient(135deg,#E0F2FE,#BAE6FD)', ink: '#075985', ico: '🩺', sub: 'Nhận diện Bệnh lý & Cờ đỏ' },
      DRUG:     { bg: 'linear-gradient(135deg,#CCFBF1,#99F6E4)', ink: '#115E59', ico: '💊', sub: 'An toàn Dùng thuốc & Đơn BYT' },
      HERB:     { bg: 'linear-gradient(135deg,#DCFCE7,#BBF7D0)', ink: '#166534', ico: '🌿', sub: 'Thảo dược & Cây thuốc Nam–Bắc' },
      MYTH:     { bg: 'linear-gradient(135deg,#FEF3C7,#FDE68A)', ink: '#92400E', ico: '⚡', sub: 'Đúng chuẩn hay Lầm tưởng?' }
    };
    const p = palette[q.cat] || palette.FIRSTAID;
    return `
      <div class="qa-visual-svg" style="background:${p.bg};color:${p.ink};">
        <div class="qa-svg-pulse">${p.ico}</div>
        <div>
          <div style="font-weight:900;font-size:0.95rem;">${esc(q.catLabel)}</div>
          <div style="font-size:0.78rem;opacity:0.85;">${p.sub}</div>
        </div>
      </div>
    `;
  }

  window.renderQuizHomeBanner = function () {
    const el = document.getElementById('quizBannerStats');
    if (!el) return;
    const st = loadStats();
    const mCount = (st.mastered || []).length;
    const rank = getRank(mCount);
    el.innerHTML = `
      <span class="badge b-brand">${rank.icon} ${esc(rank.title)}</span>
      <span class="badge b-sky">🏆 Kỷ lục: ${st.bestScore}đ</span>
      <span class="badge b-ok">✓ Đã chinh phục: ${mCount}/52</span>
    `;
  };

  window.openQuizArena = function (presetMode) {
    clearTimer();
    stopQuizTts();
    const modal = document.getElementById('quizModal');
    if (!modal) return;
    modal.classList.add('open');
    if (presetMode) {
      startQuizMode(presetMode, 'ALL');
    } else {
      renderQuizLobby();
    }
  };

  window.closeQuizArena = function () {
    clearTimer();
    stopQuizTts();
    const modal = document.getElementById('quizModal');
    if (modal) modal.classList.remove('open');
    window.renderQuizHomeBanner();
  };

  window.toggleQuizSound = function () {
    qState.soundOn = !qState.soundOn;
    const btn = document.getElementById('qaSoundBtn');
    if (btn) btn.textContent = qState.soundOn ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
  };

  function renderQuizLobby() {
    clearTimer();
    const st = loadStats();
    const mCount = (st.mastered || []).length;
    const rank = getRank(mCount);
    const pct = Math.min(100, Math.round((mCount / 52) * 100));

    document.getElementById('quizModalBody').innerHTML = `
      <div class="qa-rank-card">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="qa-rank-ico" style="background:${rank.color};">${rank.icon}</div>
          <div style="flex:1;">
            <div style="font-size:0.74rem;font-weight:800;color:var(--muted);text-transform:uppercase;">Cấp bậc Sơ cứu hiện tại</div>
            <div style="font-size:1.1rem;font-weight:900;color:var(--ink);">${esc(rank.title)}</div>
            <div class="qa-prog-track"><div class="qa-prog-fill" style="width:${pct}%;"></div></div>
            <div class="muted" style="margin-top:3px;">Đã chinh phục <strong>${mCount}/52</strong> câu • Kỷ lục: <strong>${st.bestScore} điểm</strong> • Chuỗi dài nhất: <strong>🔥 ${st.bestStreak}</strong></div>
          </div>
        </div>
      </div>

      <h4 style="margin:12px 0 8px;">Chọn chế độ luyện phản xạ (100% Offline):</h4>
      <div class="qa-mode-grid">
        <button type="button" class="qa-mode-card m-speed" onclick="startQuizMode('SPEED','ALL')">
          <div style="font-size:1.6rem;">⚡</div>
          <div style="font-weight:900;font-size:0.95rem;">Phản xạ 25 giây</div>
          <div class="muted">10 câu cấp tốc • 3 trái tim ❤️❤️❤️ • Nhân điểm Combo 🔥</div>
        </button>
        <button type="button" class="qa-mode-card m-myth" onclick="startQuizMode('MYTH','ALL')">
          <div style="font-size:1.6rem;">🎯</div>
          <div style="font-weight:900;font-size:0.95rem;">Đúng hay Sai? (12 câu)</div>
          <div class="muted">Phá bỏ 12 lầm tưởng sơ cứu chết người hay gặp nhất ở VN</div>
        </button>
      </div>

      <h4 style="margin:14px 0 8px;">Hoặc luyện chuyên sâu từng nhóm kiến thức (40 câu):</h4>
      <div class="grid-2">
        <button type="button" class="btn btn-soft btn-sm" onclick="startQuizMode('TOPIC','FIRSTAID')">🚨 Sơ cứu AHA 2025 (10 câu)</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="startQuizMode('TOPIC','DISEASE')">🩺 Bệnh lý &amp; Cờ đỏ (10 câu)</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="startQuizMode('TOPIC','DRUG')">💊 An toàn Thuốc (10 câu)</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="startQuizMode('TOPIC','HERB')">🌿 Cây Thuốc Nam–Bắc (10 câu)</button>
      </div>
    `;
  }

  window.startQuizMode = function (mode, topic) {
    clearTimer();
    stopQuizTts();
    let pool = [];
    if (mode === 'MYTH') {
      pool = shuffle(MYTH_BANK_12);
    } else if (mode === 'SPEED') {
      pool = shuffle(QUIZ_BANK_40.concat(MYTH_BANK_12)).slice(0, 10);
    } else {
      pool = topic === 'ALL'
        ? shuffle(QUIZ_BANK_40).slice(0, 10)
        : shuffle(QUIZ_BANK_40.filter(x => x.cat === topic));
    }

    qState = Object.assign(qState, {
      mode,
      topic,
      questions: pool,
      idx: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      hearts: 3,
      answered: false,
      timeLeft: mode === 'SPEED' ? 25 : 0,
      correctCount: 0
    });
    renderQuestion();
  };

  function renderQuestion() {
    clearTimer();
    stopQuizTts();
    const q = qState.questions[qState.idx];
    if (!q) {
      renderQuizResult();
      return;
    }

    qState.answered = false;
    qState.timeLeft = qState.mode === 'SPEED' ? 25 : 0;

    const heartsHtml = qState.mode === 'SPEED'
      ? `<span class="qa-hearts">${'❤️'.repeat(qState.hearts)}${'🖤'.repeat(Math.max(0, 3 - qState.hearts))}</span>`
      : '';
    const streakHtml = qState.streak >= 2 ? `<span class="badge b-warn">🔥 Combo x${qState.streak}</span>` : '';

    document.getElementById('quizModalBody').innerHTML = `
      <div class="qa-hud">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge b-brand">Câu ${qState.idx + 1}/${qState.questions.length}</span>
          <span class="badge b-sky">⭐ ${qState.score}đ</span>
          ${heartsHtml}
          ${streakHtml}
        </div>
        <button type="button" class="btn btn-soft btn-sm" id="qaSoundBtn" onclick="toggleQuizSound()">${qState.soundOn ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt'}</button>
      </div>

      ${qState.mode === 'SPEED' ? `
        <div class="qa-timer-wrap">
          <div class="qa-timer-bar" id="qaTimerBar" style="width:100%;"></div>
        </div>
        <div class="muted" id="qaTimerText" style="text-align:right;font-weight:800;margin-bottom:8px;">⏱️ 25 giây</div>
      ` : ''}

      ${buildVisualScene(q)}

      <div class="qa-question-text">${esc(q.q)}</div>

      <div class="qa-options" id="qaOptions">
        ${q.opts.map((opt, i) => `
          <button type="button" class="qa-opt-btn" id="qaOpt_${i}" onclick="answerQuiz(${i})">
            <span class="qa-opt-letter">${String.fromCharCode(65 + i)}</span>
            <span>${esc(opt)}</span>
          </button>
        `).join('')}
      </div>

      <div id="qaExplainBox" style="display:none;"></div>
    `;

    if (qState.mode === 'SPEED') {
      qState.timerId = setInterval(() => {
        qState.timeLeft--;
        const bar = document.getElementById('qaTimerBar');
        const txt = document.getElementById('qaTimerText');
        const pct = Math.max(0, (qState.timeLeft / 25) * 100);
        if (bar) {
          bar.style.width = pct + '%';
          bar.style.background = qState.timeLeft <= 7 ? '#DC2626' : (qState.timeLeft <= 14 ? '#D97706' : '#0F766E');
        }
        if (txt) txt.textContent = `⏱️ ${qState.timeLeft} giây`;
        if (qState.timeLeft <= 0) {
          clearTimer();
          answerQuiz(-1); // Timeout
        }
      }, 1000);
    }
  }

  window.answerQuiz = function (pickedIdx) {
    if (qState.answered) return;
    qState.answered = true;
    clearTimer();

    const q = qState.questions[qState.idx];
    const isCorrect = pickedIdx === q.ans;

    q.opts.forEach((_, i) => {
      const btn = document.getElementById('qaOpt_' + i);
      if (!btn) return;
      btn.disabled = true;
      if (i === q.ans) btn.classList.add('correct');
      else if (i === pickedIdx) btn.classList.add('wrong');
    });

    if (isCorrect) {
      qState.correctCount++;
      qState.streak++;
      if (qState.streak > qState.maxStreak) qState.maxStreak = qState.streak;
      const bonus = qState.mode === 'SPEED' ? Math.max(0, qState.timeLeft * 2) : 0;
      const gained = 100 + (qState.streak >= 2 ? qState.streak * 20 : 0) + bonus;
      qState.score += gained;
      playTone('ok');

      // Record mastered ID
      const st = loadStats();
      if (!st.mastered.includes(q.id)) st.mastered.push(q.id);
      saveStats(st);
    } else {
      qState.streak = 0;
      if (qState.mode === 'SPEED') qState.hearts = Math.max(0, qState.hearts - 1);
      playTone('bad');
    }

    const outOfHearts = qState.mode === 'SPEED' && qState.hearts <= 0;
    const isLast = qState.idx >= qState.questions.length - 1 || outOfHearts;

    const expBox = document.getElementById('qaExplainBox');
    if (expBox) {
      expBox.style.display = 'block';
      expBox.innerHTML = `
        <div class="qa-exp-card ${isCorrect ? 'is-ok' : 'is-bad'}">
          <div style="font-weight:900;font-size:0.95rem;margin-bottom:4px;">
            ${isCorrect ? '🎉 CHÍNH XÁC! Phản xạ rất tốt!' : (pickedIdx === -1 ? '⏱️ HẾT GIỜ! Hãy ghi nhớ quy tắc chuẩn:' : '⚠️ CHƯA CHÍNH XÁC — Lưu ý quy tắc an toàn:')}
          </div>
          <div style="font-size:0.86rem;line-height:1.5;">${esc(q.exp)}</div>
          <div class="muted" style="margin-top:6px;">📚 Nguồn tham khảo: <strong>${esc(q.srcName || 'Bộ Y tế / AHA 2025')}</strong></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn btn-soft btn-sm" onclick="speakQuizExplanation()">🔊 Đọc lời giải</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="${isLast ? 'renderQuizResult()' : 'nextQuizQuestion()'}">
              ${isLast ? '🏆 Xem kết quả &amp; Huy hiệu' : 'Câu tiếp theo →'}
            </button>
          </div>
        </div>
      `;
    }
  };

  window.speakQuizExplanation = function () {
    const q = qState.questions[qState.idx];
    if (!q || !('speechSynthesis' in window)) return;
    stopQuizTts();
    const u = new SpeechSynthesisUtterance(q.exp);
    u.lang = 'vi-VN';
    u.rate = 0.98;
    window.speechSynthesis.speak(u);
  };

  window.nextQuizQuestion = function () {
    qState.idx++;
    renderQuestion();
  };

  window.renderQuizResult = function () {
    clearTimer();
    stopQuizTts();
    playTone('win');

    const st = loadStats();
    st.gamesPlayed = (st.gamesPlayed || 0) + 1;
    if (qState.score > (st.bestScore || 0)) st.bestScore = qState.score;
    if (qState.maxStreak > (st.bestStreak || 0)) st.bestStreak = qState.maxStreak;
    saveStats(st);

    const mCount = (st.mastered || []).length;
    const rank = getRank(mCount);
    const acc = qState.questions.length ? Math.round((qState.correctCount / qState.questions.length) * 100) : 0;

    document.getElementById('quizModalBody').innerHTML = `
      <div style="text-align:center;padding:8px 0;">
        <div style="font-size:3rem;">${acc >= 80 ? '🏆' : (acc >= 50 ? '🎖️' : '💪')}</div>
        <h3 style="margin:6px 0 4px;font-size:1.25rem;font-weight:900;">Hoàn thành phiên luyện tập!</h3>
        <div class="muted">Độ chính xác: <strong>${qState.correctCount}/${qState.questions.length} (${acc}%)</strong> • Điểm: <strong>${qState.score}đ</strong> • Combo cao nhất: <strong>🔥 ${qState.maxStreak}</strong></div>

        <div class="qa-rank-card" style="margin:14px 0;text-align:left;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="qa-rank-ico" style="background:${rank.color};">${rank.icon}</div>
            <div>
              <div class="muted">Danh hiệu hiện tại của bạn</div>
              <div style="font-weight:900;font-size:1.05rem;">${esc(rank.title)} (${mCount}/52 câu)</div>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" onclick="startQuizMode('${qState.mode}','${qState.topic}')">🔄 Chơi lại ngay</button>
          <button type="button" class="btn btn-soft" onclick="openQuizArena()">🎮 Chọn chế độ khác</button>
          <button type="button" class="btn btn-soft" onclick="closeQuizArena()">Đóng</button>
        </div>
      </div>
    `;
    window.renderQuizHomeBanner();
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.renderQuizHomeBanner();
  });
})();
