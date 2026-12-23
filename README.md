# OnKTHP_CR205 – Kiến trúc Máy tính & Hệ điều hành (CR 250)

Trang web ôn tập kết thúc học phần môn **Kiến trúc Máy tính & Hệ điều hành**, sẵn sàng deploy trực tiếp lên **GitHub Pages** hoặc **Vercel**.

## Tính năng chính
- **Trắc nghiệm (179 câu)** kèm giải thích chi tiết, chia 4 chuyên đề (CPU/Pipeline, HĐH/Tiến trình/Deadlock, Bộ nhớ/Phân trang, Tệp/I/O/RAID), chế độ luyện tức thì & thi thử tính giờ, tự động lưu ngân hàng câu sai.
- **Tự luận ngắn (41 câu – tách riêng)** có **ô textbox nhập câu trả lời** (tự động lưu trên `localStorage`), lọc theo chủ đề, tìm kiếm nhanh, nút **Xem đáp án & lời giải** từng câu hoặc tất cả, và sơ đồ SVG minh họa chu kỳ lệnh.
- **Tự luận (5 dạng trọng tâm – trình bày tinh giản)**:
  1. Lập lịch CPU (SRTF, Priority Preemptive, Round Robin) + Biểu đồ Gantt SVG
  2. Thuật toán Banker + Sơ đồ luồng SVG
  3. Thay thế trang (FIFO, LRU, OPT) + Sơ đồ hướng nhìn SVG
  4. Cấp phát bộ nhớ liên tục (First-fit, Best-fit) + Sơ đồ khối nhớ SVG
  5. Dịch địa chỉ Phân trang & Phân đoạn + Sơ đồ tách bit SVG
  - Mỗi dạng đều có **công thức cốt lõi**, **3 bước làm gọn**, **bài tự luận làm thử** (có ô nhập nháp + đáp án đối chiếu), và mục tra cứu nhanh **đáp số 11 bài Tự luận gốc**.
- Hỗ trợ **Dark Mode**, giao diện di động **Liquid Glass Dock**, lưu tiến độ tự động bằng `localStorage`.

## Cách push lên GitHub
Giải nén toàn bộ file trong `.zip` vào thư mục repo của bạn, sau đó chạy:
```bash
git add .
git commit -m "Add separate Short Essay section and concise Essay guides with SVG diagrams"
git push
```
