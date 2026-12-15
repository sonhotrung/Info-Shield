import { workshop } from "./project";

export interface ContentTopic {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  image?: string;
  link?: { href: string; label: string };
}

export const contentPlan: ContentTopic[] = [
  {
    id: "chao-mung", date: "05/02/2027", category: "Dự án",
    title: "Chào mừng đến với INFO SHIELD!",
    summary: "Giới thiệu dự án, mục tiêu phòng chống tin giả và cách cộng đồng có thể tham gia.",
    link: { href: "/about", label: "Tìm hiểu về dự án →" },
  },
  {
    id: "that-hay-gia", date: "10/02/2027", category: "Góc nhìn",
    title: "Thật hay Giả?",
    summary: "Tìm hiểu một trường hợp tin giả gây hậu quả nghiêm trọng trên thế giới.",
  },
  {
    id: "lua-dao-sinh-vien", date: "16/02/2027", category: "Video",
    title: "3 chiêu trò lừa đảo qua mạng sinh viên hay gặp",
    summary: "Video tình huống ngắn về tuyển dụng giả, học bổng ảo và cách thuật toán Facebook, TikTok điều hướng nội dung.",
    image: "/img/hero-slide-2.webp",
  },
  {
    id: "ba-buoc", date: "25/02/2027", category: "Cẩm nang",
    title: "Nhận diện tin giả chỉ với 3 bước!",
    summary: "Hướng dẫn kiểm tra độ tin cậy của thông tin trên Internet.",
    image: "/img/hero-slide-1.webp",
    link: { href: "/#media", label: "Xem video 3 bước →" },
  },
  {
    id: "cong-cu-kiem-chung", date: "28/02/2027", category: "Cẩm nang",
    title: "Sự thật hay sai lệch? Hãy kiểm chứng!",
    summary: "Hướng dẫn sử dụng công cụ xác minh thông tin.",
    image: "/img/hero-slide-2.webp",
  },
  {
    id: "cu-lua-noi-tieng", date: "05/03/2027", category: "Góc nhìn",
    title: "Những cú lừa nổi tiếng nhất!",
    summary: "Tổng hợp các vụ tin giả lớn và hậu quả của việc thông tin sai lệch lan truyền.",
  },
  {
    id: "bao-chi", date: "13/03/2027", category: "Cẩm nang",
    title: "Báo chí có luôn đáng tin cậy?",
    summary: "Phân biệt nguồn báo chí chính thống với tin tức bị bóp méo.",
  },
  {
    id: "anh-huong-tin-gia", date: "18/03/2027", category: "Câu chuyện",
    title: "Bạn có phải là nạn nhân của tin giả?",
    summary: "Câu chuyện của những người bị ảnh hưởng bởi tin giả.",
  },
  {
    id: "deepfake", date: "25/03/2027", category: "Công nghệ",
    title: "Giải mã tin đồn công nghệ Deepfake",
    summary: "Phân tích một trường hợp video giả mạo hoặc hình ảnh được chỉnh sửa bằng AI.",
    image: "/img/hero-slide-3.webp",
  },
  {
    id: "workshop", date: workshop.announcement, category: "Workshop",
    title: `Đăng ký Workshop “${workshop.title}”`,
    summary: workshop.description,
    image: "/img/hero-slide-3.webp",
    link: { href: "/#participate", label: "Xem thông tin workshop →" },
  },
  {
    id: "dai-su-kiem-chung", date: "17/04/2027", category: "Cộng đồng",
    title: "Top “Đại sứ Kiểm chứng” năng nổ nhất",
    summary: "Tuyên dương sinh viên tích cực đóng góp xác minh thông tin trên ứng dụng.",
  },
  {
    id: "chuyen-gia", date: "01/05/2027", category: "Góc nhìn",
    title: "Chuyên gia nói gì về tin giả?",
    summary: "Phỏng vấn hoặc trích dẫn ý kiến chuyên gia về tin giả.",
  },
];
