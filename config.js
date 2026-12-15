window.HT_CONFIG = {
  // URL Apps Script đã deploy (SETUP.md bước 2) — nguồn danh sách ảnh + nơi nhận ảnh up
  UPLOAD_URL: "https://script.google.com/macros/s/AKfycbxBz9L2dX2eTu1Qe-__mCPc0sJRUS55mleZPrEfsylrYPY1e0LmRklsxrwoKD93b7MdOg/exec",
  // Mã chia sẻ với Apps Script (SETUP.md bước 2) — chặn người lạ up ảnh bừa
  UPLOAD_KEY: "hoangthoa",
  // ID thư mục Drive lưu ảnh (SETUP.md bước 1) — chỉ dùng khi tạo Apps Script
  DRIVE_FOLDER_ID: "1BcJ8cT2yVLwD02ZYTKaZqAhedbFPpZDE",
  // OAuth Client ID — chưa dùng, giữ cho tính năng sau
  CLIENT_ID: "725813801781-cfqdo62vdff66h5f1o3qfttmuh0sfrds.apps.googleusercontent.com",
  // URL Apps Script nhận góp ý (để trống thì tắt)
  FEEDBACK_URL: "",
  // ===== KỶ NIỆM & MỐC =====
  // Danh sách BAN ĐẦU — khi Drive chưa có dữ liệu. Sau đó hãy thêm/xoá kỷ niệm
  // ngay trên trang (tab Kỷ niệm → nút ＋); danh sách sẽ lưu lên Drive và
  // config này không còn được dùng nữa.
  // Ảnh của ngày đó tự ghim nếu có ảnh tĩnh trong assets/ hoặc ảnh dán trên Drive cùng ngày.
  // date dạng "YYYY-MM-DD"; note có thể bỏ; mốc tương lai tự tô "chưa tới".
  MEMORIES: [
    { date: "2024-05-23", title: "Ngày đầu tiên", note: "" },
    { date: "2026-12-06", title: "Buổi chụp đầu tiên", note: "một buổi tối chụp rất nhiều ảnh." }
  ]
};
