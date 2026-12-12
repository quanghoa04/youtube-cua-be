/* CẤU HÌNH "YouTube của bé" — bố mẹ chỉ sửa file này.

   KENH: danh sách mọi kênh được phép xem.
     khóa: { ten: "Tên hiện trên tivi", id: "Mã kênh UC... (đúng 24 ký tự)" }
     Lấy mã kênh: mở youtube.com/@ten-kenh → Giới thiệu → Chia sẻ kênh → Sao chép mã kênh.

   BE: mỗi bé một dòng (tối đa 6 bé).
     kenh: các khóa trong KENH mà bé được xem. Một kênh có thể cho nhiều bé cùng xem.
     Chỉ có 1 bé thì app bỏ qua màn "Ai đang xem?". */

const KENH = {
  sss: { ten: "Super Simple Songs", id: "UCLsooMJoIpl_7ux2jvdPB-Q" },
  cocomelon: { ten: "CoComelon", id: "UCbCmjCuTUZos6Inko4u57UQ" },
  pinkfong: { ten: "Pinkfong Baby Shark", id: "UCcdwLMPsaU2ezNSJU1nFoBQ" },
  peppa: { ten: "Peppa Pig", id: "UCAOtE1V7Ots4DjM8JLlrYgg" },
};

const BE = [
  { ten: "Bé An", mau: "#e8505b", kenh: ["sss", "peppa"] },
  { ten: "Bé Bin", mau: "#1e88e5", kenh: ["sss", "cocomelon", "pinkfong"] },
];
