import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak, ImageRun, BorderStyle, TableRow, TableCell, Table, WidthType, ShadingType, convertInchesToTwip, Header, Footer, PageNumber } from "docx";
import * as fs from "fs";

const FONT = "Times New Roman";
const SZ_TITLE = 32;
const SZ_H1 = 28;
const SZ_H2 = 26;
const SZ_BODY = 26;
const LINE_SPACING = 360;

function p(text, opts = {}) {
  const { bold, italic, size, align, spacing, font, color } = {
    size: SZ_BODY, align: AlignmentType.JUSTIFIED, spacing: { after: 120, line: LINE_SPACING }, font: FONT, ...opts
  };
  return new Paragraph({
    alignment: align,
    spacing: spacing || { after: 120, line: LINE_SPACING },
    children: [new TextRun({ text, bold, italic, size: size, font: font || FONT, color })],
  });
}

function heading1(text) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 240, after: 200, line: LINE_SPACING },
    children: [new TextRun({ text, bold: true, size: SZ_H1, font: FONT })],
  });
}

function heading2(text) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 200, after: 160, line: LINE_SPACING },
    children: [new TextRun({ text, bold: true, size: SZ_H2, font: FONT })],
  });
}

function bullet(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 80, line: LINE_SPACING },
    bullet: { level: 0 },
    children: [new TextRun({ text, size: SZ_BODY, font: FONT })],
  });
}

function emptyLine() {
  return new Paragraph({ children: [new TextRun({ text: "", size: SZ_BODY, font: FONT })] });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

function addImage(filePath, w, h) {
  try {
    const buf = fs.readFileSync(filePath);
    return new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 120 },
      children: [new ImageRun({ data: buf, transformation: { width: w, height: h }, type: "png" })],
    });
  } catch { return p(`[Hinh anh: ${filePath}]`, { italic: true, align: AlignmentType.CENTER }); }
}

function figCaption(text) {
  return p(text, { italic: true, align: AlignmentType.CENTER, size: 24 });
}

// ============ COVER PAGE ============
const coverPage = [
  p("BỘ GIÁO DỤC VÀ ĐÀO TẠO", { bold: true, align: AlignmentType.CENTER, size: SZ_H2 }),
  p("TRƯỜNG ĐẠI HỌC", { bold: true, align: AlignmentType.CENTER, size: SZ_H2 }),
  p("KHOA CÔNG NGHỆ THÔNG TIN", { bold: true, align: AlignmentType.CENTER, size: SZ_H2 }),
  emptyLine(), emptyLine(), emptyLine(),
  p("BÁO CÁO ĐỒ ÁN CUỐI KỲ", { bold: true, align: AlignmentType.CENTER, size: SZ_TITLE }),
  p("Môn: CÁC CÔNG NGHỆ MỚI TRONG PHÁT TRIỂN PHẦN MỀM", { bold: true, align: AlignmentType.CENTER, size: SZ_H2 }),
  emptyLine(), emptyLine(),
  p("ĐỀ TÀI: XÂY DỰNG HỆ THỐNG BLOG CMS", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  p("VỚI NEXT.JS VÀ SUPABASE", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(), emptyLine(), emptyLine(),
  p("Sinh viên thực hiện: Hà Hoàng Vỹ", { align: AlignmentType.CENTER, size: SZ_H2 }),
  p("MSSV: 2212497", { align: AlignmentType.CENTER, size: SZ_H2 }),
  p("Chuyên ngành: Công nghệ thông tin", { align: AlignmentType.CENTER, size: SZ_H2 }),
  emptyLine(), emptyLine(), emptyLine(), emptyLine(),
  p("TP. Hồ Chí Minh, tháng 4 năm 2026", { align: AlignmentType.CENTER, size: SZ_H2 }),
  pageBreak(),
];

// ============ LOI CAM ON ============
const loiCamOn = [
  p("LỜI CẢM ƠN", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(),
  p("Lời đầu tiên, em xin gửi lời cảm ơn chân thành đến quý Thầy/Cô Khoa Công nghệ thông tin đã tận tình giảng dạy và truyền đạt những kiến thức quý báu trong suốt quá trình học tập."),
  p("Em xin đặc biệt cảm ơn Giảng viên hướng dẫn môn \"Các công nghệ mới trong phát triển phần mềm\" đã định hướng, hỗ trợ và đóng góp ý kiến giúp em hoàn thành đồ án cuối kỳ này."),
  p("Em cũng xin cảm ơn gia đình, bạn bè đã luôn động viên và hỗ trợ em trong suốt quá trình thực hiện đồ án."),
  p("Mặc dù đã cố gắng hết sức, nhưng do kiến thức và kinh nghiệm còn hạn chế nên báo cáo không tránh khỏi những thiếu sót. Em rất mong nhận được sự góp ý từ quý Thầy/Cô để hoàn thiện hơn."),
  p("Em xin chân thành cảm ơn!"),
  emptyLine(),
  p("TP. Hồ Chí Minh, ngày 23 tháng 4 năm 2026", { align: AlignmentType.RIGHT }),
  p("Sinh viên thực hiện", { bold: true, align: AlignmentType.RIGHT }),
  p("Hà Hoàng Vỹ", { align: AlignmentType.RIGHT }),
  pageBreak(),
];

// ============ MUC LUC ============
const mucLuc = [
  p("MỤC LỤC", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(),
  p("LỜI CẢM ƠN"),
  p("MỤC LỤC"),
  p("DANH MỤC HÌNH ẢNH"),
  p("DANH MỤC TỪ VIẾT TẮT"),
  p("PHẦN MỞ ĐẦU"),
  p("CHƯƠNG 1: TỔNG QUAN VỀ CÔNG NGHỆ SỬ DỤNG"),
  p("   1.1. Kiến trúc ứng dụng Web hiện đại"),
  p("   1.2. Next.js và React"),
  p("   1.3. Supabase"),
  p("   1.4. Tailwind CSS"),
  p("CHƯƠNG 2: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG"),
  p("   2.1. Phân tích yêu cầu"),
  p("   2.2. Sơ đồ Use Case"),
  p("   2.3. Thiết kế Cơ sở dữ liệu"),
  p("   2.4. Kiến trúc hệ thống"),
  p("CHƯƠNG 3: TRIỂN KHAI VÀ KẾT QUẢ ĐẠT ĐƯỢC"),
  p("   3.1. Triển khai Xác thực và Phân quyền"),
  p("   3.2. Xây dựng giao diện quản trị"),
  p("   3.3. Xây dựng giao diện người dùng"),
  p("   3.4. Hình ảnh demo thực tế"),
  p("KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN"),
  p("TÀI LIỆU THAM KHẢO"),
  pageBreak(),
];

// ============ DANH MUC ============
const danhMuc = [
  p("DANH MỤC HÌNH ẢNH", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(),
  p("Hình 3.1. Giao diện trang chủ Blog CMS"),
  p("Hình 3.2. Giao diện đăng nhập"),
  p("Hình 3.3. Giao diện đăng ký tài khoản"),
  p("Hình 3.4. Giao diện trang chủ có phân trang"),
  pageBreak(),
  p("DANH MỤC TỪ VIẾT TẮT", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(),
  p("CMS – Content Management System (Hệ thống quản lý nội dung)"),
  p("CRUD – Create, Read, Update, Delete"),
  p("RLS – Row Level Security (Bảo mật cấp độ dòng)"),
  p("BaaS – Backend as a Service"),
  p("API – Application Programming Interface"),
  p("SSR – Server-Side Rendering"),
  p("SSG – Static Site Generation"),
  p("OAuth – Open Authorization"),
  p("JWT – JSON Web Token"),
  p("ORM – Object-Relational Mapping"),
  p("UI – User Interface"),
  p("UX – User Experience"),
  pageBreak(),
];

// ============ PHAN MO DAU ============
const phanMoDau = [
  p("PHẦN MỞ ĐẦU", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(),
  heading2("1. Lý do chọn đề tài"),
  p("Trong bối cảnh công nghệ phát triển nhanh chóng, kiến trúc ứng dụng Web đã trải qua nhiều giai đoạn tiến hóa đáng kể. Từ mô hình Monolithic truyền thống với PHP và WordPress, ngành công nghiệp phần mềm đã chuyển dịch sang các kiến trúc hiện đại hơn như JAMStack (JavaScript, APIs, Markup) và Backend-as-a-Service (BaaS)."),
  p("Sự trỗi dậy của các framework JavaScript thế hệ mới như Next.js — với khả năng Server-Side Rendering (SSR), Static Site Generation (SSG) và đặc biệt là Server Components — đã mở ra một kỷ nguyên mới cho việc phát triển ứng dụng web hiệu năng cao. Song song đó, các nền tảng BaaS như Supabase (được mệnh danh là \"The Open Source Firebase Alternative\") đã cung cấp giải pháp backend hoàn chỉnh bao gồm cơ sở dữ liệu PostgreSQL, hệ thống xác thực, lưu trữ file và API tự động — giúp lập trình viên tập trung vào trải nghiệm người dùng thay vì xây dựng hạ tầng backend từ đầu."),
  p("Với mục tiêu áp dụng các công nghệ mới vào dự án thực tế, em đã lựa chọn đề tài \"Xây dựng hệ thống Blog CMS với Next.js và Supabase\" nhằm thể hiện khả năng ứng dụng các công nghệ tiên tiến nhất hiện nay trong phát triển phần mềm."),
  emptyLine(),
  heading2("2. Mục tiêu dự án"),
  bullet("Xây dựng thành công hệ thống Blog CMS hoàn chỉnh với đầy đủ chức năng CRUD cho bài viết, bình luận và quản lý người dùng."),
  bullet("Áp dụng Next.js App Router với Server Components và Server Actions — những tính năng mới nhất của React và Next.js."),
  bullet("Triển khai hệ thống xác thực đa phương thức (Email/Password và OAuth) với Supabase Auth."),
  bullet("Implement bảo mật cơ sở dữ liệu cấp độ dòng (Row Level Security) trực tiếp trên PostgreSQL."),
  bullet("Xây dựng giao diện responsive, hiện đại với Tailwind CSS."),
  emptyLine(),
  heading2("3. Phạm vi nghiên cứu"),
  bullet("Tập trung vào phát triển ứng dụng web full-stack sử dụng JavaScript/TypeScript."),
  bullet("Nghiên cứu và áp dụng mô hình BaaS với Supabase thay thế backend truyền thống."),
  bullet("Xử lý phân quyền và bảo mật dữ liệu với Row Level Security (RLS) trên PostgreSQL."),
  bullet("Triển khai các tính năng nâng cao: tìm kiếm full-text, phân trang, upload hình ảnh, tương tác like bài viết."),
  pageBreak(),
];

// ============ CHUONG 1 ============
const chuong1 = [
  p("CHƯƠNG 1: TỔNG QUAN VỀ CÔNG NGHỆ SỬ DỤNG", { bold: true, align: AlignmentType.CENTER, size: SZ_H1 }),
  emptyLine(),
  heading2("1.1. Kiến trúc ứng dụng Web hiện đại"),
  p("Kiến trúc ứng dụng Web đã phát triển qua nhiều thế hệ. Mô hình truyền thống (Monolithic) sử dụng một server duy nhất xử lý tất cả — từ giao diện, logic nghiệp vụ đến cơ sở dữ liệu. Tuy đơn giản nhưng mô hình này gặp nhiều hạn chế về khả năng mở rộng và hiệu suất."),
  p("JAMStack (JavaScript, APIs, Markup) là kiến trúc hiện đại phân tách rõ ràng giữa frontend và backend. Frontend được pre-render thành các file tĩnh, giao tiếp với backend thông qua API. Ưu điểm nổi bật gồm: tốc độ tải trang nhanh, bảo mật cao hơn (ít bề mặt tấn công), khả năng mở rộng tốt và trải nghiệm phát triển (DX) vượt trội."),
  p("Backend-as-a-Service (BaaS) là mô hình cung cấp sẵn các dịch vụ backend như cơ sở dữ liệu, xác thực, lưu trữ file dưới dạng dịch vụ đám mây. Lập trình viên không cần tự xây dựng và quản lý server backend, từ đó tập trung hoàn toàn vào phát triển sản phẩm."),
  emptyLine(),
  heading2("1.2. Next.js và React"),
  p("React là thư viện JavaScript phổ biến nhất thế giới cho việc xây dựng giao diện người dùng, được phát triển bởi Meta (Facebook). React sử dụng mô hình Component-based, cho phép tái sử dụng code hiệu quả và quản lý state linh hoạt."),
  p("Next.js là framework xây dựng trên nền React, phát triển bởi Vercel. Next.js bổ sung nhiều tính năng quan trọng mà React thuần không có:"),
  bullet("App Router: Hệ thống routing dựa trên cấu trúc thư mục (file-system based routing), hỗ trợ layouts lồng nhau, loading states và error handling."),
  bullet("Server Components: Components render trên server, giảm JavaScript gửi đến client, cải thiện hiệu suất đáng kể."),
  bullet("Server Actions: Cho phép gọi hàm server trực tiếp từ client component mà không cần viết API endpoint riêng."),
  bullet("Middleware: Xử lý request trước khi đến route, phù hợp cho xác thực và phân quyền."),
  emptyLine(),
  heading2("1.3. Supabase"),
  p("Supabase là nền tảng BaaS mã nguồn mở, được mệnh danh là \"The Open Source Firebase Alternative\". Supabase xây dựng trên PostgreSQL — hệ quản trị cơ sở dữ liệu quan hệ mạnh mẽ nhất — và cung cấp đầy đủ các dịch vụ:"),
  bullet("PostgreSQL Database: Cơ sở dữ liệu quan hệ với đầy đủ tính năng SQL, hỗ trợ JSON, full-text search, và các extension mạnh mẽ."),
  bullet("Authentication (GoTrue): Hệ thống xác thực hỗ trợ Email/Password, Magic Link, OAuth (Google, GitHub, Facebook...), và Phone/OTP."),
  bullet("Row Level Security (RLS): Cơ chế bảo mật cấp độ dòng, cho phép định nghĩa chính sách truy cập dữ liệu trực tiếp trên database. Mọi query từ client đều tự động bị kiểm tra quyền truy cập."),
  bullet("Storage: Dịch vụ lưu trữ file hỗ trợ upload, quản lý và phân phối ảnh, video."),
  bullet("Realtime: Cho phép đăng ký lắng nghe thay đổi dữ liệu theo thời gian thực."),
  emptyLine(),
  heading2("1.4. Tailwind CSS"),
  p("Tailwind CSS là framework CSS theo hướng Utility-first, cung cấp các class CSS nhỏ, đơn mục đích (ví dụ: text-center, bg-blue-600, rounded-lg). Thay vì viết CSS tùy chỉnh, lập trình viên kết hợp các utility class trực tiếp trong HTML/JSX."),
  p("Ưu điểm chính: phát triển nhanh, không xung đột CSS, file CSS cuối cùng rất nhỏ nhờ tree-shaking, dễ dàng responsive design, và tích hợp tốt với React/Next.js."),
  pageBreak(),
];

// Save Part 1 data for Part 2 to import
const part1Data = { coverPage, loiCamOn, mucLuc, danhMuc, phanMoDau, chuong1 };
fs.writeFileSync("report-part1-data.json", JSON.stringify({ status: "ready" }));
console.log("Part 1 ready. Run generate-report-part2.mjs next.");
export { coverPage, loiCamOn, mucLuc, danhMuc, phanMoDau, chuong1, p, heading1, heading2, bullet, emptyLine, pageBreak, addImage, figCaption, FONT, SZ_TITLE, SZ_H1, SZ_H2, SZ_BODY, LINE_SPACING };
