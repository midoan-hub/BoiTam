export interface BoiTamCard {
  id: number;
  code: string;
  lines: [string, string, string, string];
  prompt: string;
  themeBg: string;
  accentColor: string;
  washSecondary: string;
  illustration: string;
}

export interface PostComment {
  id: string;
  author: string;
  course: string;
  text: string;
  time: string;
}

export type PracticePillar =
  | 'Thiền tập'
  | 'Chữa lành'
  | 'Sự nghiệp tỉnh thức'
  | 'Phụng sự';

export interface CommunityPost {
  id: string;
  author: string;
  course: string;
  timestamp: string;
  cardId: number;
  pillar: PracticePillar;
  cardFeeling: string;
  yearReview: string;
  intentions2027: string;
  empathyCount: number;
  empathizedByMe: boolean;
  comments: PostComment[];
}

export const BOI_TAM_CARDS: BoiTamCard[] = [
  {
    id: 1,
    code: 'Quẻ 01 · Trí Tuệ & Vị Tha',
    lines: [
      'Lấy trí tuệ ngời đèn',
      'Thắp lên vùng ánh sáng',
      'Mượn con mắt vị tha',
      'Nhìn đâu cũng tỏa rạng',
    ],
    prompt:
      'Khi soi chiếu một vấn đề bằng sự hiểu biết và lòng bao dung, góc khuất nào trong bạn hoặc người thương sẽ được sưởi ấm?',
    themeBg: 'from-[#FCF9F3] via-[#F9EFE3] to-[#F3E2CE]',
    accentColor: '#B56455',
    washSecondary: '#E7B98A',
    illustration: 'torii',
  },
  {
    id: 2,
    code: 'Quẻ 02 · Thế Đứng Vững Chãi',
    lines: [
      'Như muôn đời sông chảy',
      'Mặc tuyết phủ sương giăng',
      'Ta đã tìm thế đứng',
      'Hay vẫn còn lăng xăng?',
    ],
    prompt:
      'Giữa những biến động của đời sống mưu sinh, đâu là điểm tựa bình yên bên trong giúp bạn đứng vững mà không bị cuốn trôi?',
    themeBg: 'from-[#F7FAFC] via-[#EBF2F6] to-[#DCE8EE]',
    accentColor: '#4B748A',
    washSecondary: '#9EC1CF',
    illustration: 'snow-walkers',
  },
  {
    id: 3,
    code: 'Quẻ 03 · Yêu Sự Thật',
    lines: [
      'Tạm biệt tôi hôm qua',
      'Chưa biết yêu sự thật',
      'Sáng nay nhìn đóa hoa',
      'Cảm được lòng trời đất',
    ],
    prompt:
      'Có điều gì của ngày hôm qua bạn sẵn sàng buông xuống để đón nhận trọn vẹn sự thật mầu nhiệm đang có mặt hôm nay?',
    themeBg: 'from-[#FDF9F5] via-[#FAF0E6] to-[#F4DEC9]',
    accentColor: '#C27D4E',
    washSecondary: '#EBBFA4',
    illustration: 'flower-girl',
  },
  {
    id: 4,
    code: 'Quẻ 04 · Trở Lại Chân Thật',
    lines: [
      'Bất thường nằm ở đâu',
      'Trong cái tôi giả lập?',
      'Xin đi lại từ đầu',
      'Mới bén duyên chân thật',
    ],
    prompt:
      'Nếu được bắt đầu lại một điều gì đó một cách mộc mạc, không gồng mình chứng tỏ, bạn sẽ chọn làm gì đầu tiên?',
    themeBg: 'from-[#FAF8FC] via-[#F1ECF7] to-[#E5DDF0]',
    accentColor: '#6B5B8C',
    washSecondary: '#B9ADD3',
    illustration: 'cosmos',
  },
  {
    id: 5,
    code: 'Quẻ 05 · Giọt Nắng Niềm Tin',
    lines: [
      'Chưa tìm thấy chính mình',
      'Càng đi càng lạc lối',
      'Hãy thắp lại niềm tin',
      'Trong từng giọt nắng mới',
    ],
    prompt:
      "Thay vì tìm kiếm câu trả lời ở thật xa, một 'giọt nắng mới' nhỏ bé nào ngay trong hiện tại đang nuôi dưỡng niềm tin của bạn?",
    themeBg: 'from-[#FEFCF6] via-[#FAF3DF] to-[#F2E4C2]',
    accentColor: '#A57C34',
    washSecondary: '#E6C987',
    illustration: 'sunbeams',
  },
  {
    id: 6,
    code: 'Quẻ 06 · Hạnh Phúc Ở Đây Rồi',
    lines: [
      'Mỉm cười nhìn đóa hoa',
      'Lòng nghi ngờ tan vỡ',
      'Hạnh phúc ở đây rồi',
      'Đại khờ tìm muôn thuở',
    ],
    prompt:
      'Những điều kiện bình an nào đã có sẵn quanh bạn ngay giây phút này mà bấy lâu bạn vô tình đi tìm ở nơi khác?',
    themeBg: 'from-[#F6FAFD] via-[#E8F2F9] to-[#D7E8F4]',
    accentColor: '#467494',
    washSecondary: '#9AC0D9',
    illustration: 'blue-flower',
  },
  {
    id: 7,
    code: 'Quẻ 07 · Đột Phá Khuôn Mẫu',
    lines: [
      'Tìm đâu ra chính mình',
      'Trong điều đầy khuôn mẫu',
      'Thử chút trò đột phá',
      'Cũng nhân duyên hoa đậu',
    ],
    prompt:
      'Có thói quen hay vùng an toàn cũ kỹ nào đang giữ chân bạn? Một bước thử nghiệm nhỏ nào sẽ mở ra nhân duyên mới?',
    themeBg: 'from-[#FDF8F7] via-[#F7EAE7] to-[#EED7D2]',
    accentColor: '#A65D57',
    washSecondary: '#DFABA4',
    illustration: 'road-ride',
  },
  {
    id: 8,
    code: 'Quẻ 08 · Ngồi Yên Lặng Lẽ',
    lines: [
      'Chim cuối ngày về tổ',
      'Bình minh sẽ hoàng hôn',
      'Người ngồi yên lặng lẽ',
      'Gần gũi đất trời hơn',
    ],
    prompt:
      "Trong lịch trình bận rộn năm 2027, bạn sẽ dành khoảng lặng nào mỗi ngày để thực sự 'về tổ' và ngồi yên với chính mình?",
    themeBg: 'from-[#FCF8F3] via-[#F6ECE1] to-[#EADACA]',
    accentColor: '#8E6849',
    washSecondary: '#D8B696',
    illustration: 'sunset-rest',
  },
  {
    id: 9,
    code: 'Quẻ 09 · Khu Vườn Hạt Mầm Xưa',
    lines: [
      'Lộ trình khu vườn cũ',
      'Ươm lại hạt mầm xưa',
      'Thấy lòng đầy quá đỗi',
      'Chọn sống sao cho vừa',
    ],
    prompt:
      "Giữa rất nhiều ước muốn và dự định, thế nào là 'sống vừa đủ' để lòng bạn luôn thảnh thơi và tròn đầy?",
    themeBg: 'from-[#F8FAF7] via-[#ECF2EA] to-[#DCE8D9]',
    accentColor: '#486E56',
    washSecondary: '#9EC2A8',
    illustration: 'garden',
  },
  {
    id: 10,
    code: 'Quẻ 10 · Quay Về Chữa Lành',
    lines: [
      'Hãy quay về chữa lành',
      'Rồi lòng còn biến động',
      'Tìm lại con mắt xanh',
      'Thấy đời vui hơn mộng',
    ],
    prompt:
      'Vết thương hay sự mỏi mệt nào bên trong đang cần bạn dịu dàng quay về chăm sóc trước khi bước tiếp hành trình mới?',
    themeBg: 'from-[#F7FBF9] via-[#E8F3EE] to-[#D6E8DF]',
    accentColor: '#3A6B5A',
    washSecondary: '#95C2B2',
    illustration: 'healing-shore',
  },
  {
    id: 11,
    code: 'Quẻ 11 · Dòng Sông Ở Lại',
    lines: [
      'Chiếc lá nào vẫn xanh',
      'Dòng sông luôn ở lại',
      'Để chiếc lục bình anh',
      'Trao truyền lời thơm mãi',
    ],
    prompt:
      'Bạn muốn trao truyền giá trị tử tế nào cho cộng đồng và những huynh đệ đi sau như dòng sông nâng đỡ lục bình?',
    themeBg: 'from-[#F5F9FC] via-[#E7F0F7] to-[#D6E6F2]',
    accentColor: '#436B8B',
    washSecondary: '#96BBD6',
    illustration: 'moon-river',
  },
  {
    id: 12,
    code: 'Quẻ 12 · Đường Huyền Thoại',
    lines: [
      'Chúc cho lòng bình yên',
      'Nghe tình thương lên gọi',
      'Công diễn cũng đã mềm',
      'Bước lên đường huyền thoại',
    ],
    prompt:
      'Khi không còn phải đóng vai để làm hài lòng thế giới, tiếng gọi tình thương bên trong đang dẫn bạn bước về hướng nào?',
    themeBg: 'from-[#F8FAFA] via-[#EAF1F1] to-[#DAE7E6]',
    accentColor: '#3B6666',
    washSecondary: '#96BDBD',
    illustration: 'misty-path',
  },
  {
    id: 13,
    code: 'Quẻ 13 · Trọn Vẹn Phút Giây Này',
    lines: [
      'Muốn biết ta là ai',
      'Điều gì ý nghĩa sống',
      'Trọn vẹn phút giây này',
      'Nơi trái tim rung động',
    ],
    prompt:
      'Điều gì khi làm khiến trái tim bạn thực sự rung động, có chiều sâu và thấy đời sống trở nên đáng sống nhất?',
    themeBg: 'from-[#FDF7F8] via-[#F7E8EC] to-[#EED5DC]',
    accentColor: '#9E5A6C',
    washSecondary: '#D9A7B5',
    illustration: 'heart-ripple',
  },
  {
    id: 14,
    code: 'Quẻ 14 · Thuyền Về Neo Chốn Cũ',
    lines: [
      'Bao năm còn trôi nổi',
      'Chưa yên bề bình yên',
      'Thuyền về neo chốn cũ',
      'Thấy đất trời an nhiên',
    ],
    prompt:
      "Đâu là 'bến neo' tinh thần giúp bạn tìm lại sự an nhiên mỗi khi cảm thấy chênh vênh giữa dòng đời?",
    themeBg: 'from-[#F6FAF8] via-[#E8F2EC] to-[#D5E6DC]',
    accentColor: '#3B685B',
    washSecondary: '#9AC0B2',
    illustration: 'boat-harbor',
  },
  {
    id: 15,
    code: 'Quẻ 15 · Mây Trắng Thong Dong',
    lines: [
      'Bận lòng chi năm nữa',
      'Trăm năm nữa còn không',
      'Xin về làm mây trắng',
      'Thảnh thơi trời thong dong',
    ],
    prompt:
      'Nỗi lo âu xa xôi nào bạn có thể đặt xuống ngay lúc này để bước vào năm 2027 với tâm thế thảnh thơi như mây trắng?',
    themeBg: 'from-[#F9FBF7] via-[#EDF4E8] to-[#DFECD7]',
    accentColor: '#4D7349',
    washSecondary: '#A8C89E',
    illustration: 'white-cloud',
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'HĐ Khai Nguyên',
    course: 'Khóa K03 · MTT Sài Gòn',
    timestamp: '2 giờ trước',
    cardId: 2,
    pillar: 'Sự nghiệp tỉnh thức',
    cardFeeling:
      "Đọc câu 'Ta đã tìm thế đứng / Hay vẫn còn lăng xăng?' mà giật mình. Suốt nửa cuối năm 2026 mình cứ chạy theo hết dự án này đến cơ hội khác vì sợ bỏ lỡ, tâm trí lúc nào cũng xao động.",
    yearReview:
      "Biết ơn những buổi 'Ngồi chơi' cùng các huynh đệ ở Sài Gòn đã giúp mình nhận ra mình không đơn độc khi xuống núi. Bài học lớn nhất là: chậm lại một nhịp để phân biệt đâu là nhu cầu thật và đâu là nỗi sợ.",
    intentions2027:
      'Năm 2027 mình dự định tập trung sâu vào mảng Công nghệ giáo dục tỉnh thức, đồng thời góp sức cùng team kỹ thuật xây dựng nền tảng kết nối cho Hệ sinh thái MTT. Mong được kết nối với các anh chị Mentor mảng Product!',
    empathyCount: 18,
    empathizedByMe: false,
    comments: [
      {
        id: 'c-101',
        author: 'HĐ Đồng Tâm',
        course: 'Khóa K02',
        text: "Thương gửi huynh Khai Nguyên năng lượng bình an! Câu hỏi 'tìm thế đứng hay vẫn còn lăng xăng' cũng chạm vào mình rất sâu. Hẹn huynh cùng đồng hành trong team nền tảng năm nay nhé.",
        time: '1 giờ trước',
      },
      {
        id: 'c-102',
        author: 'HĐ Hòa Hiệp',
        course: 'Khóa K04',
        text: 'Rất trân quý tâm huyết của huynh dành cho mảng giáo dục tỉnh thức. Chúc huynh năm 2027 thật vững chãi!',
        time: '42 phút trước',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'HĐ Pha Lê',
    course: 'Khóa K04 · MTT Hà Nội - Bắc Ninh',
    timestamp: '5 giờ trước',
    cardId: 10,
    pillar: 'Chữa lành',
    cardFeeling:
      "Lá bài 'Hãy quay về chữa lành / Rồi lòng còn biến động / Tìm lại con mắt xanh / Thấy đời vui hơn mộng' như một cái ôm dịu dàng đúng lúc mình đang hơi kiệt sức cuối năm.",
    yearReview:
      '2026 là năm mình học cách chấp nhận sự mong manh của bản thân. Biết ơn gia đình và sự lắng nghe không phán xét từ nhóm huynh đệ miền Bắc những ngày mình chênh vênh nhất.',
    intentions2027:
      'Quý 1 năm 2027 mình ưu tiên dành thời gian nghỉ ngơi, thực tập thiền hành mỗi sáng và tham gia phụng sự truyền thông nhẹ nhàng cho các buổi sinh hoạt cộng đồng.',
    empathyCount: 24,
    empathizedByMe: true,
    comments: [
      {
        id: 'c-201',
        author: 'HĐ Ngọc Trúc',
        course: 'Khóa K04',
        text: 'Ôm Pha Lê thật chặt từ xa! Quay về chăm sóc khu vườn tâm của mình là điều tuyệt vời nhất lúc này rồi.',
        time: '3 giờ trước',
      },
    ],
  },
  {
    id: 'post-3',
    author: 'HĐ Bất Biến',
    course: 'Khóa K01 · Nhóm Kết Nối',
    timestamp: '1 ngày trước',
    cardId: 11,
    pillar: 'Phụng sự',
    cardFeeling:
      "Nhận được quẻ 'Dòng sông luôn ở lại / Để chiếc lục bình anh / Trao truyền lời thơm mãi' khiến mình thấy rõ hơn vai trò của thế hệ đi trước trong hệ sinh thái 4 vòng kết nối.",
    yearReview:
      'Một năm nhiều thử thách trong công việc kinh doanh nhưng nhờ giữ được nếp sống chánh niệm nên mình không bị cuốn vào sự hơn thua. Biết ơn anh Chương và các huynh đệ đã cùng nhau ươm mầm dự án Đồng hành.',
    intentions2027:
      'Năm 2027 mình nguyện làm cầu nối vững vàng giúp các huynh đệ trẻ mới xuống núi tìm được môi trường thực tập lành mạnh ở Vòng 4 và kết nối được với các anh chị Mentor tâm huyết.',
    empathyCount: 31,
    empathizedByMe: false,
    comments: [
      {
        id: 'c-301',
        author: 'HĐ Hiện Hữu',
        course: 'Khóa K05',
        text: 'Đọc chia sẻ của huynh Bất Biến mà tụi em thế hệ sau thấy ấm lòng và vững tin hơn rất nhiều khi bước ra đời sống!',
        time: '20 giờ trước',
      },
    ],
  },
  {
    id: 'post-4',
    author: 'HĐ Hoa Khai',
    course: 'Khóa K05 · Tình nguyện viên',
    timestamp: '1 ngày trước',
    cardId: 8,
    pillar: 'Thiền tập',
    cardFeeling:
      "'Người ngồi yên lặng lẽ / Gần gũi đất trời hơn' – lời nhắc nhở giản dị mà thấm thía cho một đứa hay suy nghĩ nhiều như mình.",
    yearReview:
      'Năm qua mình đã hoàn thành khóa đào luyện và bắt đầu tập tành đi làm lại. Có những lúc áp lực KPI làm mình quên thở, may mà có chuông chánh niệm và tin nhắn hỏi thăm của huynh đệ kéo mình trở về.',
    intentions2027:
      'Thực tập giữ 30 phút ngồi yên mỗi tối trước khi ngủ, bớt lướt mạng xã hội và rèn luyện kỹ năng viết lách, biên tập nội dung để lan tỏa những câu chuyện đẹp của cộng đồng.',
    empathyCount: 15,
    empathizedByMe: false,
    comments: [],
  },
];
