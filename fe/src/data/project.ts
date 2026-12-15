// Đề xuất ý tưởng INFO SHIELD, Nhóm 40 – FLF1007, ngày 20/11/2026.
export const project = {
  subtitle: "Cộng đồng chia sẻ thông tin - Phòng chống tin giả",
  group: "Nhóm 40 - FLF1007",
  institution: "Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội (ULIS)",
  address: "Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội",
  contact: { name: "Vũ Thị Hằng", role: "Nhóm trưởng", email: "hang208207@gmail.com", phone: "0966550414" },
  period: "10/2026 đến 07/2027",
  communicationPeriod: "01/02/2027 đến 01/05/2027",
} as const;

export const workshop = {
  title: "Sinh viên & Kỹ năng Kiểm chứng",
  announcement: "07/04/2027",
  description: "Workshop đào tạo trực tiếp với nhà báo và chuyên gia công nghệ, giúp sinh viên rèn kỹ năng kiểm chứng thông tin.",
} as const;

export const projectGoals = [
  {
    title: "Chia sẻ thông tin chính xác",
    description: "Xây dựng nền tảng cộng đồng giúp người dùng phân biệt tin giả và tin thật.",
  },
  {
    title: "Nâng cao nhận thức và kỹ năng",
    description: "Giúp cộng đồng hiểu tác hại của tin giả và biết cách kiểm chứng trước khi chia sẻ.",
  },
  {
    title: "Hợp tác với chuyên gia",
    description: "Kết nối chuyên gia, tổ chức báo chí và công nghệ để phát triển công cụ phát hiện tin giả.",
  },
];

export const plannedProducts = [
  {
    title: "Website và ứng dụng INFO SHIELD",
    description: "Nơi tiếp nhận tin nghi ngờ, kết nối phân tích từ chuyên gia và tra cứu các tin giả đã được xác minh.",
  },
  {
    title: "Hệ thống gắn cờ tin giả",
    description: "Hỗ trợ nhận diện và cảnh báo nội dung nghi vấn thông qua phân tích tự động.",
  },
  {
    title: "Tài liệu và workshop",
    description: "Cung cấp tài liệu và tổ chức hoạt động đào tạo để cộng đồng thực hành kỹ năng kiểm chứng.",
  },
];

export const surveyStats = [
  { value: "73%", label: "Thường xuyên gặp tin giả trên mạng xã hội" },
  { value: "41,9%", label: "Hiếm khi kiểm tra trước khi chia sẻ" },
  { value: "9,5%", label: "Luôn kiểm tra trước khi chia sẻ" },
  { value: "81,1%", label: "Chưa biết đến công cụ kiểm tra tin giả" },
];

export const projectMilestones = [
  { date: "30/12/2026 - 10/01/2027", label: "Thiết kế và xây dựng website" },
  { date: "17/01/2027", label: "Thử nghiệm website" },
  { date: "25/02/2027", label: "Đưa website vào sử dụng" },
  { date: "26/02/2027 - 01/07/2027", label: "Theo dõi và hỗ trợ người dùng" },
  { date: "10/07/2027", label: "Đánh giá và báo cáo kết quả" },
];
