// =========================================================================
// 179-QUESTION QUIZ BANK & ESSAY/FORMULA GUIDES (CR 250 / CR 205)
// =========================================================================

const QUIZ_BANK = [
  {
    "id": 1,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Hệ thống máy tính được hiểu đúng nhất là gì?",
    "options": [
      "Một thiết bị chỉ dùng để lưu trữ dữ liệu trong thời gian dài",
      "Sự kết hợp giữa phần cứng và phần mềm để xử lý thông tin",
      "Một chương trình giúp người dùng soạn thảo và trình chiếu",
      "Một bộ phận vật lý chuyên thực hiện các phép tính số học"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Hệ thống máy tính là sự kết hợp giữa phần cứng và phần mềm để xử lý thông tin."
  },
  {
    "id": 2,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "CPU thường được ví như “bộ não” của máy tính vì lý do nào?",
    "options": [
      "Nó lưu trữ toàn bộ dữ liệu lâu dài của người dùng",
      "Nó hiển thị hình ảnh và âm thanh ra thiết bị ngoài",
      "Nó thay thế hoàn toàn vai trò của hệ điều hành",
      "Nó xử lý lệnh và điều phối hoạt động của hệ thống"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. CPU được ví như “bộ não” vì trực tiếp xử lý lệnh và điều phối hoạt động của hệ thống."
  },
  {
    "id": 3,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Thiết bị nào sau đây là thiết bị nhập dữ liệu?",
    "options": [
      "Màn hình",
      "Máy in",
      "Loa",
      "Bàn phím"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Bàn phím là thiết bị nhập (Input); màn hình, máy in, loa là thiết bị xuất (Output)."
  },
  {
    "id": 4,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Thiết bị nào sau đây là thiết bị xuất dữ liệu?",
    "options": [
      "Màn hình",
      "Chuột",
      "Bàn phím",
      "Máy quét"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Màn hình là thiết bị xuất dữ liệu (Output)."
  },
  {
    "id": 5,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Ví dụ nào sau đây là hệ điều hành?",
    "options": [
      "Android",
      "Microsoft Word",
      "Google Chrome",
      "Adobe Photoshop"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Android là hệ điều hành di động; Word, Chrome, Photoshop là phần mềm ứng dụng."
  },
  {
    "id": 6,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Firmware được hiểu đúng nhất là gì?",
    "options": [
      "Thiết bị vật lý dùng để nhập dữ liệu vào hệ thống máy tính",
      "Phần mềm cố định trong thiết bị, hỗ trợ điều khiển phần cứng",
      "Ứng dụng văn phòng dùng để tạo tài liệu và bảng biểu",
      "Bộ nhớ tạm thời bị mất dữ liệu khi máy tính tắt nguồn"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Firmware là phần mềm cố định trong thiết bị, hỗ trợ điều khiển phần cứng cấp thấp."
  },
  {
    "id": 7,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "BIOS/UEFI trong máy tính là ví dụ của thành phần nào?",
    "options": [
      "Phần mềm ứng dụng",
      "Thiết bị nhập",
      "Firmware",
      "Bộ nhớ RAM"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. BIOS/UEFI là ví dụ điển hình của Firmware khởi động máy tính."
  },
  {
    "id": 8,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Mối quan hệ nào sau đây phù hợp nhất trong hệ thống máy tính?",
    "options": [
      "Ứng dụng thay thế hệ điều hành để điều khiển toàn bộ phần cứng",
      "Phần cứng luôn hoạt động độc lập mà không cần chương trình nào",
      "Firmware là thiết bị nhập dữ liệu trực tiếp từ người dùng",
      "Người dùng sử dụng ứng dụng, ứng dụng chạy trên hệ điều hành"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Thứ tự phân lớp đúng: Người dùng → Ứng dụng → Hệ điều hành → Phần cứng."
  },
  {
    "id": 9,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Điểm cốt lõi của nguyên lý stored-program là gì?",
    "options": [
      "CPU chỉ xử lý dữ liệu được nhập từ thiết bị ngoại vi",
      "Lệnh và dữ liệu được lưu trong cùng bộ nhớ",
      "Mỗi chương trình cần một cấu hình phần cứng riêng",
      "Bộ nhớ chỉ dùng để lưu kết quả sau xử lý"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Nguyên lý stored-program (John von Neumann): Lệnh và dữ liệu lưu chung trong cùng một bộ nhớ."
  },
  {
    "id": 10,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trước khi có nguyên lý stored -program, việc lập trình” máy tính thư ờng được thực hiện bằng cách nào?",
    "options": [
      "Thay đổi mã nguồn rồi biên dịch lại chương trình",
      "Cài đặt hệ điều hành mới cho từng bài toán",
      "Cắm lại dây nối hoặc thiết lập công tắc",
      "Sao chép chương trình vào bộ nhớ chính"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Trước stored-program, việc lập trình thực hiện bằng phần cứng: cắm lại dây nối (plugboard) hoặc gạt công tắc."
  },
  {
    "id": 11,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao stored-program được xem là bước ngoặt quan trọng?",
    "options": [
      "Vì chương trình có thể thay đổi mà không cần đổi phần cứng",
      "Vì CPU không cần đọc lệnh từ bộ nhớ khi chạy chương trình",
      "Vì mọi thiết bị ngoại vi đều được thay bằng phần mềm",
      "Vì bộ nhớ không còn cần lưu dữ liệu trong quá trình xử lý"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Stored-program là bước ngoặt vì chương trình có thể thay đổi linh hoạt mà không cần thay đổi phần cứng."
  },
  {
    "id": 12,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Kiến trúc Von Neumann gồm các thành phần chính nào?",
    "options": [
      "CPU, cache, driver và thiết bị lưu trữ ngoài",
      "Kernel, hệ điều hành, ứng dụng và firmware",
      "ALU, CU, thanh ghi và bộ điều phối bus",
      "CPU, bộ nhớ, thiết bị vào và thiết bị ra"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. 4 thành phần chính kiến trúc Von Neumann: CPU, bộ nhớ, thiết bị vào và thiết bị ra."
  },
  {
    "id": 13,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong kiến trúc Von Neumann, bộ nhớ có vai trò nào?",
    "options": [
      "Chỉ lưu dữ liệu, còn lệnh được lưu ở thiết bị I/O",
      "Lưu cả lệnh chương trình và dữ liệu cần xử lý",
      "Chỉ lưu kết quả sau khi CPU hoàn tất xử lý",
      "Thay thế CPU trong việc điều khiển hệ thống"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Trong Von Neumann, bộ nhớ chính lưu cả lệnh chương trình và dữ liệu cần xử lý."
  },
  {
    "id": 14,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Chu trình lệnh cơ bản của CPU thường diễn ra theo thứ tự nào?",
    "options": [
      "Decode - Fetch - Execute",
      "Execute – Fetch – Decode",
      "Fetch – Decode – Execute",
      "Fetch - Execute - Decode"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Chu trình lệnh cơ bản: Fetch (lấy lệnh) → Decode (giải mã) → Execute (thực thi)."
  },
  {
    "id": 15,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong chu trình lệnh, giai đoạn Fetch có ý nghĩa gì?",
    "options": [
      "CPU đọc lệnh cần thực hiện từ bộ nhớ",
      "CPU phân tích ý nghĩa của lệnh vừa nhận",
      "CPU ghi kết quả cuối cùng ra thiết bị xuất",
      "CPU cấp quyền sử dụng bus cho thiết bị khác"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Giai đoạn Fetch là bước CPU đọc lệnh cần thực hiện từ bộ nhớ."
  },
  {
    "id": 16,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Nút cổ chai Von Neumann xuất hiện chủ yếu do nguyên nhân nào?",
    "options": [
      "CPU và thiết bị nhập luôn dùng hai bộ nhớ riêng",
      "Hệ điều hành không cho phép CPU truy cập bộ nhớ",
      "Thiết bị I/O có tốc độ cao hơn bộ nhớ chính",
      "CPU phải chia sẻ đường truyền đến bộ nhớ"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Nút cổ chai Von Neumann xảy ra vì CPU phải chia sẻ chung đường truyền (bus) đến bộ nhớ cho cả lệnh và dữ liệu."
  },
  {
    "id": 17,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Hệ quả nào thường gặp khi xảy ra nút cổ chai Von Neumann?",
    "options": [
      "CPU có thể phải chờ dữ liệu từ bộ nhớ",
      "Bộ nhớ không còn lưu được chương trình",
      "Thiết bị xuất không thể hiển thị dữ liệu",
      "Phần mềm bị chuyển thành cấu hình phần cứng"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Hệ quả: CPU thường phải chờ dữ liệu từ bộ nhớ do tốc độ CPU nhanh hơn bộ nhớ."
  },
  {
    "id": 18,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Giải pháp nào giúp giảm việc CPU phải truy cập bộ nhớ chính quá thường xuyên?",
    "options": [
      "Thiết bị nhập",
      "Bộ nhớ cache",
      "Bus địa chỉ",
      "Màn hình xuất"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Bộ nhớ cache đặt sát CPU giúp lưu dữ liệu hay dùng, giảm số lần truy cập RAM."
  },
  {
    "id": 19,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Điểm khác biệt chính giữa kiến trúc Harvard và Von Neumann là gì?",
    "options": [
      "Harvard không dùng CPU, còn Von Neumann có CPU",
      "Harvard chỉ dùng cho máy tính cá nhân đa dụng",
      "Harvard tách bộ nhớ lệnh và bộ nhớ dữ liệu",
      "Harvard không cần thiết bị vào và thiết bị ra"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Khác biệt cốt lõi: Kiến trúc Harvard tách riêng bộ nhớ lệnh và bộ nhớ dữ liệu (2 bus độc lập)."
  },
  {
    "id": 20,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Nhược điểm nào phù hợp với kiến trúc Harvard?",
    "options": [
      "Không thể dùng cho bất kỳ hệ thống nhúng nào",
      "Thiết kế phức tạp hơn và chi phí cao hơn",
      "Không cho phép CPU truy cập bộ nhớ dữ liệu",
      "Luôn có hiệu năng thấp hơn Von Neumann"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Nhược điểm của Harvard: thiết kế phức tạp hơn và chi phí cao hơn Von Neumann."
  },
  {
    "id": 21,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong CPU hiện đại, “Harvard cải tiến” thường được hiểu như thế nào?",
    "options": [
      "Lệnh và dữ liệu dùng chung cache nhưng tách bộ nhớ chính",
      "Lệnh và dữ liệu tách cache nhưng vẫn dùng chung bộ nhớ chính",
      "CPU bỏ hoàn toàn cache để truy cập trực tiếp vào RAM",
      "Thiết bị I/O lưu lệnh còn RAM chỉ lưu dữ liệu người dùng"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Harvard cải tiến trong CPU hiện đại: tách cache lệnh/dữ liệu (L1), nhưng dùng chung bộ nhớ chính (RAM)."
  },
  {
    "id": 22,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Hệ thống bus trong máy tính có vai trò tổng quát nào?",
    "options": [
      "Kết nối các thành phần để trao đổi thông tin",
      "Lưu trữ chương trình thay cho bộ nhớ chính",
      "Giải mã toàn bộ lệnh trước khi CPU xử lý",
      "Biến phần mềm thành tín hiệu xuất màn hình"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Hệ thống bus có vai trò kết nối các thành phần (CPU, bộ nhớ, I/O) để trao đổi thông tin."
  },
  {
    "id": 23,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Bus dữ liệu chủ yếu dùng để làm gì?",
    "options": [
      "Xác định ô nhớ hoặc cổng I/O cần truy cập",
      "Truyền tín hiệu điều khiển đọc, ghi hoặc ngắt",
      "Truyền dữ liệu giữa CPU, bộ nhớ và thiết bị I/O",
      "Cấp quyền sử dụng bus cho các thiết bị ngoại vi"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Bus dữ liệu (Data Bus) truyền dữ liệu song hướng giữa CPU, bộ nhớ và thiết bị I/O."
  },
  {
    "id": 24,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Bus địa chỉ có đặc điểm nào sau đây?",
    "options": [
      "Thường truyền địa chỉ từ CPU đến bộ nhớ hoặc I/O",
      "Chủ yếu truyền dữ liệu theo cả hai chiều giữa thiết bị",
      "Chỉ dùng để phát tín hiệu clock cho toàn hệ thống",
      "Luôn thay thế bus dữ liệu trong chu kỳ ghi dữ liệu"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Bus địa chỉ (Address Bus) truyền đơn hướng từ CPU đến bộ nhớ hoặc I/O để xác định vị trí. Câu Đáp án Nội dung cốt lõi & Giải thích chi tiết"
  },
  {
    "id": 25,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Bus điều khiển dùng để truyền loại thông tin nào?",
    "options": [
      "Nội dung dữ liệu mà CPU cần đọc hoặc ghi",
      "Tín hiệu như đọc, ghi, ngắt, clock hoặc reset",
      "Địa chỉ chính xác của ô nhớ cần truy cập",
      "Tệp chương trình từ ổ cứng vào bộ nhớ RAM"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Bus điều khiển (Control Bus) truyền tín hiệu như đọc, ghi, ngắt, clock hoặc reset."
  },
  {
    "id": 26,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Nếu nhiều thiết bị cùng muốn sử dụng bus tại một thời điểm, hệ thống cần thành phần nào để phân quyền?",
    "options": [
      "Program Counter",
      "Bộ nhớ cache",
      "Bus Arbiter",
      "Address Bus"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Bus Arbiter (bộ điều phối bus) giải quyết xung đột khi nhiều thiết bị cùng yêu cầu dùng bus."
  },
  {
    "id": 27,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao máy tính cần hệ thống phân cấp bộ nhớ?",
    "options": [
      "Vì mọi loại bộ nhớ đều có cùng tốc độ và chi phí",
      "Vì CPU chỉ có thể làm việc với bộ nhớ ngoài",
      "Vì cần cân bằng giữa tốc độ, dung lượng và chi phí",
      "Vì RAM và SSD luôn có cùng vai trò trong hệ thống"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Phân cấp bộ nhớ giúp cân bằng giữa tốc độ, dung lượng và chi phí."
  },
  {
    "id": 28,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong phân cấp bộ nhớ, thành phần nào thường nằm gần CPU nhất?",
    "options": [
      "Thanh ghi",
      "Ổ cứng HDD",
      "Đĩa quang",
      "Bộ nhớ USB"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Thanh ghi (Register) nằm ngay trong CPU, gần nhất và có tốc độ cao nhất."
  },
  {
    "id": 29,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Khi đi từ đỉnh xuống đáy tháp phân cấp bộ nhớ, xu hướng nào thường đúng?",
    "options": [
      "Tốc độ tăng, dung lượng giảm, chi phí mỗi bit tăng",
      "Tốc độ giảm, dung lượng tăng, chi phí mỗi bit giảm",
      "Tốc độ giữ nguyên, dung lượng tăng, chi phí không đổi",
      "Tốc độ giảm, dung lượng giảm, chi phí mỗi bit tăng"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Từ đỉnh xuống đáy tháp phân cấp: tốc độ giảm, dung lượng tăng, chi phí mỗi bit giảm."
  },
  {
    "id": 30,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Đặc điểm nào sau đây đúng với RAM?",
    "options": [
      "Không mất dữ liệu khi máy tính bị tắt nguồn",
      "Chỉ đọc dữ liệu và không cho phép ghi dữ liệu",
      "Lưu tạm chương trình và dữ liệu đang sử dụng",
      "Chủ yếu dùng để lưu firmware của máy tính"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. RAM là bộ nhớ làm việc, lưu tạm chương trình và dữ liệu đang sử dụng (mất khi tắt nguồn)."
  },
  {
    "id": 31,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Điểm khác biệt cơ bản giữa DRAM và SRAM là gì?",
    "options": [
      "DRAM nhanh hơn SRAM nhưng chỉ dùng làm cache",
      "SRAM cần refresh, còn DRAM không cần refresh",
      "DRAM thường dùng làm ROM, SRAM dùng làm SSD",
      "SRAM nhanh hơn, đắt hơn và thường dùng làm cache"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. SRAM dùng 6 transistor, nhanh hơn, đắt hơn, không cần refresh, thường dùng làm Cache."
  },
  {
    "id": 32,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao DRAM thường được dùng làm RAM chính?",
    "options": [
      "Vì DRAM có dung lượng lớn và chi phí thấp hơn SRAM",
      "Vì DRAM không cần nguồn điện để duy trì dữ liệu",
      "Vì DRAM có tốc độ cao nhất trong mọi loại bộ nhớ",
      "Vì DRAM chỉ cho phép đọc và không cho phép ghi"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. DRAM dùng 1 tụ + 1 transistor, có dung lượng lớn và chi phí thấp hơn SRAM nên làm RAM chính."
  },
  {
    "id": 33,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Đặc điểm nào đúng với ROM?",
    "options": [
      "Lưu dữ liệu tạm thời cho ứng dụng đang chạy",
      "Chủ yếu dùng để lưu chương trình khởi động",
      "Có tốc độ cao hơn cache trong mọi trường hợp",
      "Mất dữ liệu ngay khi hệ thống bị tắt nguồn"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. ROM là bộ nhớ không bay hơi, chủ yếu dùng để lưu chương trình khởi động (ﬁrmware)."
  },
  {
    "id": 34,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "BIOS hoặc UEFI thường được lưu trong loại bộ nhớ nào?",
    "options": [
      "RAM",
      "Cache",
      "ROM hoặc Flash",
      "Thanh ghi CPU"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. BIOS/UEFI thường được lưu trong ROM hoặc bộ nhớ Flash."
  },
  {
    "id": 35,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Cache giúp tăng hiệu năng CPU chủ yếu bằng cách nào?",
    "options": [
      "Tăng dung lượng lưu trữ lâu dài cho hệ thống",
      "Thay thế hoàn toàn RAM trong máy tính cá nhân",
      "Lưu dữ liệu thường dùng để giảm truy cập RAM",
      "Ghi trực tiếp dữ liệu người dùng xuống ổ cứng"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Cache tăng hiệu năng bằng cách lưu dữ liệu thường dùng để giảm truy cập RAM."
  },
  {
    "id": 36,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Nếu CPU cần dữ liệu và dữ liệu đó đã có trong cache, trường hợp này gọi là gì?",
    "options": [
      "Cache Hit",
      "Cache Miss",
      "Miss Penalty",
      "Virtual Memory"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Dữ liệu đã có sẵn trong cache gọi là Cache Hit."
  },
  {
    "id": 37,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Nếu dữ liệu CPU cần không có trong cache, hệ thống thường phải làm gì?",
    "options": [
      "Xóa toàn bộ dữ liệu trong ROM để tạo chỗ trống",
      "Nạp dữ liệu từ RAM hoặc cấp bộ nhớ thấp hơn",
      "Chuyển CPU sang chế độ chỉ đọc trong thời gian ngắn",
      "Dừng chương trình vì cache không thể được cập nhật"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Khi không có trong cache (Cache Miss), hệ thống nạp dữ liệu từ RAM hoặc cấp thấp hơn."
  },
  {
    "id": 38,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Bộ nhớ ngoài khác RAM chủ yếu ở điểm nào?",
    "options": [
      "Bộ nhớ ngoài chỉ hoạt động khi CPU đang tính toán",
      "Bộ nhớ ngoài lưu lâu dài nhưng truy cập chậm hơn RAM",
      "Bộ nhớ ngoài có tốc độ cao hơn cache và thanh ghi",
      "Bộ nhớ ngoài mất dữ liệu ngay khi máy tính tắt nguồn"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Bộ nhớ ngoài lưu lâu dài (không mất điện) nhưng truy cập chậm hơn RAM."
  },
  {
    "id": 39,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "HDD có độ trễ cao hơn SSD chủ yếu vì lý do nào?",
    "options": [
      "HDD phải dùng ROM để lưu mọi dữ liệu người dùng",
      "HDD không thể lưu dữ liệu sau khi mất nguồn điện",
      "HDD phụ thuộc vào đĩa quay và đầu đọc cơ học",
      "HDD sử dụng cache thay cho bộ nhớ lưu trữ chính"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. HDD trễ cao hơn SSD vì phụ thuộc vào đĩa quay và đầu đọc cơ học."
  },
  {
    "id": 40,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Khi nào HDD vẫn là lựa chọn hợp lý hơn SSD?",
    "options": [
      "Khi cần tốc độ truy cập thấp và dữ liệu dễ mất",
      "Khi cần dung lượng lớn với chi phí thấp hơn",
      "Khi cần cài hệ điều hành để khởi động nhanh nhất",
      "Khi cần thay thế RAM trong lúc chạy ứng dụng"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. HDD vẫn hợp lý khi cần dung lượng lưu trữ lớn với chi phí thấp hơn SSD."
  },
  {
    "id": 41,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong CPU, kh ối nào chịu trách nhiệm điều phối hoạt động của các thành phần khác?",
    "options": [
      "ALU",
      "CU",
      "Register File",
      "Data Bus"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. CU (Control Unit) giải mã lệnh và điều phối hoạt động các khối trong CPU."
  },
  {
    "id": 42,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "ALU trong CPU có vai trò chính nào?",
    "options": [
      "Lưu địa chỉ lệnh tiếp theo",
      "Phát tín hiệu điều khiển bus",
      "Thực hiện phép toán và logic",
      "Giữ lệnh đang được giải mã"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. ALU (Arithmetic Logic Unit) thực hiện các phép toán số học và logic."
  },
  {
    "id": 43,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao ALU không thể hoạt động độc lập nếu thiếu CU?",
    "options": [
      "Vì ALU cần CU cấp dữ liệu từ ổ cứng",
      "Vì ALU cần tín hiệu chọn phép toán",
      "Vì ALU chỉ lưu lệnh chứ không xử lý",
      "Vì ALU thay thế hoàn toàn thanh ghi"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. ALU cần tín hiệu điều khiển từ CU để biết phải chọn phép toán nào."
  },
  {
    "id": 44,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Phát biểu nào đúng về thanh ghi trong CPU?",
    "options": [
      "Có dung lượng lớn và tốc độ thấp",
      "Nằm ngoài CPU và gần bộ nhớ chính",
      "Lưu dữ liệu lâu dài khi tắt nguồn",
      "Rất nhanh nhưng dung lượng rất nhỏ"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Thanh ghi có đặc điểm: rất nhanh nhưng dung lượng rất nhỏ, nằm bên trong CPU."
  },
  {
    "id": 45,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Program Counter thường dùng để lưu thông tin nào?",
    "options": [
      "Địa chỉ của lệnh sẽ thực thi tiếp theo",
      "Kết quả phép toán vừa tạo bởi ALU",
      "Dữ liệu vừa đọc từ thiết bị ngoại vi",
      "Mã opcode của lệnh đang giải mã"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. PC (Program Counter) lưu địa chỉ của lệnh sẽ thực thi tiếp theo."
  },
  {
    "id": 46,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Instruction Register có chức năng nào trong chu trình lệnh?",
    "options": [
      "Lưu địa chỉ bộ nhớ cần truy cập",
      "Giữ lệnh hiện tại để CU giải mã",
      "Tăng tự động sau mỗi lần ghi RAM",
      "Chọn thiết bị I/O được quyền chạy"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. IR (Instruction Register) giữ lệnh hiện tại để CU giải mã."
  },
  {
    "id": 47,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "MAR khác MBR/MDR ở điểm nào?",
    "options": [
      "MAR chứa dữ liệu, còn MBR chứa địa chỉ",
      "MAR nối với bus dữ liệu, MBR nối với bus địa chỉ",
      "MAR giữ địa chỉ, còn MBR/MDR giữ dữ liệu",
      "MAR chỉ dùng trong ALU, MBR chỉ dùng trong CU"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. MAR giữ địa chỉ ô nhớ; MBR/MDR giữ dữ liệu đọc/ghi."
  },
  {
    "id": 48,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong giai đoạn Fetch, thao tác nào thường xảy ra đầu tiên?",
    "options": [
      "Nội dung PC được đưa vào MAR",
      "ALU thực hiện phép cộng dữ liệu",
      "Flags được cập nhật theo kết quả",
      "Operand được ghi về thanh ghi đích"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Bước đầu của giai đoạn Fetch: đưa nội dung PC vào MAR."
  },
  {
    "id": 49,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao cần giai đoạn Decode trước Execute?",
    "options": [
      "Để CPU biết lệnh yêu cầu thao tác gì",
      "Để RAM xóa lệnh đã chạy khỏi bộ nhớ",
      "Để ALU tự chọn địa chỉ lệnh tiếp theo",
      "Để bộ nhớ ngoài thay thế thanh ghi CPU"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Cần Decode trước Execute để CPU biết lệnh yêu cầu thao tác gì."
  },
  {
    "id": 50,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong quá trình giải mã lệnh, opcode cho biết điều gì?",
    "options": [
      "Dữ liệu đầu vào nằm ở thiết bị nào",
      "Loại thao tác mà CPU cần thực hiện",
      "Kết quả sẽ hiển thị ở màn hình nào",
      "Địa chỉ vật lý của toàn bộ chương trình"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Opcode (mã lệnh) cho biết loại thao tác mà CPU cần thực hiện."
  },
  {
    "id": 51,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Operand trong một lệnh máy thường cho biết điều gì?",
    "options": [
      "Loại phép toán của lệnh",
      "Tốc độ xung nhịp CPU",
      "Dữ liệu hoặc vị trí dữ liệu",
      "Trạng thái của hệ điều hành"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Operand (toán hạng) cho biết dữ liệu hoặc vị trí dữ liệu cần thao tác."
  },
  {
    "id": 52,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Hardwired CU thường có ưu điểm nào?",
    "options": [
      "Dễ sửa bằng cách đổi vi chương trình",
      "Tốc độ cao do dùng mạch logic cố định",
      "Phù hợp nhất với tập lệnh rất phức tạp",
      "Có thể thay đổi hành vi sau sản xuất"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Hardwired CU có ưu điểm tốc độ cao do dùng mạch logic cố định."
  },
  {
    "id": 53,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "CU vi lập trình linh hoạt hơn Hardwired CU vì sao?",
    "options": [
      "Vì có thể thay đổi thông qua vi chương trình",
      "Vì không cần dùng tín hiệu điều khiển ALU",
      "Vì mọi lệnh đều thực hiện trong một clock",
      "Vì không cần bộ nhớ điều khiển bên trong"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. CU vi lập trình linh hoạt hơn vì có thể thay đổi thông qua vi chương trình lưu trong Control Store."
  },
  {
    "id": 54,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong phép trừ nhị phân, ALU thường dùng kỹ thuật nào?",
    "options": [
      "Dùng số bù 2 và mạch cộng",
      "Dùng ROM để lưu mọi kết quả",
      "Dùng MBR để đảo thanh ghi PC",
      "Dùng bus địa chỉ để trừ trực tiếp"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. ALU thực hiện phép trừ bằng cách dùng số bù 2 và mạch cộng (A − B = A + bù 2 của B)."
  },
  {
    "id": 55,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Cờ Zero thường được bật trong trường hợp nào?",
    "options": [
      "Kết quả phép toán có bit nhớ",
      "Kết quả phép toán bằng 0",
      "Kết quả vượt giới hạn số có dấu",
      "Kết quả có số bit 1 là chẵn"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Cờ Zero (Z) bật lên khi kết quả phép toán bằng 0."
  },
  {
    "id": 56,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Carry và Overflow khác nhau chủ yếu ở điểm nào?",
    "options": [
      "Carry liên quan số không dấu, Overflow liên quan số có dấu",
      "Carry do CU tạo ra, Overflow do bộ nhớ chính tạo ra",
      "Carry dùng cho lệnh nhảy, Overflow dùng cho Fetch",
      "Carry lưu trong PC, Overflow lưu trong thanh ghi MAR"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Carry (C) dùng cho số không dấu; Overﬂow (V/O) dùng cho số có dấu."
  },
  {
    "id": 57,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Register File thường được thiết kế với nhiều cổng đọc/ghi để làm gì?",
    "options": [
      "Cho phép truy cập nhiều thanh ghi trong một chu kỳ",
      "Thay thế hoàn toàn cache trong mọi CPU hiện đại",
      "Lưu chương trình lâu dài sau khi máy tính tắt",
      "Giúp ROM đọc dữ liệu nhanh hơn thanh ghi"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Nhiều cổng đọc/ghi giúp truy cập nhiều thanh ghi đồng thời trong một chu kỳ."
  },
  {
    "id": 58,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "ISA được hiểu đúng nhất là gì?",
    "options": [
      "Bộ nhớ đệm giúp CPU giảm truy cập RAM",
      "Giao diện quy định cách phần mềm dùng CPU",
      "Mạch điều khiển xung nhịp bên trong CPU",
      "Thiết bị kết nối CPU với bộ nhớ ngoài"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. ISA (Instruction Set Architecture) là giao diện quy định cách phần mềm sử dụng CPU. Câu Đáp án Nội dung cốt lõi & Giải thích chi tiết"
  },
  {
    "id": 59,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Ba nhóm chức năng chính thường có trong ISA là gì?",
    "options": [
      "Cache, bus, pipeline",
      "ROM, RAM, SSD",
      "Điều khiển luồng, thao tác dữ liệu, truy xuất bộ nhớ",
      "Hệ điều hành, trình biên dịch, chương trình ứng dụng"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Ba nhóm chức năng của ISA: điều khiển luồng, thao tác dữ liệu, truy xuất bộ nhớ."
  },
  {
    "id": 60,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong ISA kiểu Stack, toán hạng thường được lấy từ đâu?",
    "options": [
      "Các phần tử ở đỉnh ngăn xếp",
      "Một thanh ghi tích lũy cố định",
      "Một vùng nhớ tuyệt đối trong lệnh",
      "Bộ nhớ cache dùng chung của CPU"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Trong ISA kiểu Stack, toán hạng lấy từ đỉnh ngăn xếp (LIFO)."
  },
  {
    "id": 61,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao Load–Store phù hợp với CPU hiện đại?",
    "options": [
      "Vì lệnh đơn giản, dễ pipeline và dễ tối ưu",
      "Vì không cần dùng thanh ghi trong khi xử lý",
      "Vì mọi lệnh đều có thể truy cập bộ nhớ trực tiếp",
      "Vì nó loại bỏ ảnh hưởng của trình biên dịch"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Mô hình Load-Store (Register-Register) giúp lệnh đơn giản, đều đặn, dễ pipeline và dễ tối ưu."
  },
  {
    "id": 62,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Triết lý thiết kế chính của CISC là gì?",
    "options": [
      "Dùng ít thanh ghi để tăng số lần truy cập bộ nhớ",
      "Đưa nhiều công việc hơn về phía phần cứng",
      "Loại bỏ mọi chế độ địa chỉ phức tạp khỏi CPU",
      "Chỉ cho phép lệnh LOAD và STORE truy cập bộ nhớ"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Triết lý CISC: đưa nhiều công việc phức tạp về phía phần cứng (1 lệnh làm nhiều việc)."
  },
  {
    "id": 63,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Đặc điểm nào thường gắn với kiến trúc CISC?",
    "options": [
      "Lệnh đơn giản, định dạng cố định, ít chế độ địa chỉ",
      "Lệnh phức tạp, định dạng biến đổi, nhiều chế độ địa chỉ",
      "Chỉ thao tác trên thanh ghi, không truy cập bộ nhớ trực tiếp",
      "Mỗi lệnh luôn hoàn thành trong đúng một chu kỳ clock"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Đặc trưng CISC: lệnh phức tạp, định dạng biến đổi (không cố định), nhiều chế độ địa chỉ."
  },
  {
    "id": 64,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Mục tiêu chính của kỹ thuật pipeline trong CPU là gì?",
    "options": [
      "Giảm số lượng thanh ghi cần dùng trong CPU",
      "Tăng thông lượng xử lý lệnh của bộ xử lý",
      "Làm mỗi lệnh luôn chạy trong một chu kỳ",
      "Loại bỏ hoàn toàn truy cập bộ nhớ chính"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Mục tiêu chính của pipeline là tăng thông lượng (throughput) xử lý lệnh."
  },
  {
    "id": 65,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong mô hình pipeline, phát biểu nào đúng về latency và throughput?",
    "options": [
      "Pipeline làm latency tăng mạnh và throughput không đổi",
      "Pipeline giảm latency từng lệnh xuống còn một chu kỳ",
      "Pipeline chủ yếu tăng throughput, không nhất thiết giảm latency",
      "Pipeline loại bỏ latency bằng cách bỏ qua stage MEM"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Pipeline chủ yếu tăng throughput, không làm giảm latency của từng lệnh đơn lẻ."
  },
  {
    "id": 66,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Mô hình pipeline 5 tầng kinh điển gồm các stage nào?",
    "options": [
      "IF – ID – EX – MEM – WB",
      "PC – IR – ALU – RAM – ROM",
      "LOAD – ADD – STORE – JUMP – HALT",
      "Fetch – Cache – Decode – Branch – Bus"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. 5 tầng pipeline kinh điển: IF – ID – EX – MEM – WB."
  },
  {
    "id": 67,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vai trò chính của stage IF trong pipeline là gì?",
    "options": [
      "Ghi kết quả cuối cùng về Register File",
      "Lấy lệnh từ bộ nhớ và tính PC kế tiếp",
      "Thực hiện phép toán số học hoặc logic",
      "Đọc dữ liệu từ Data Memory cho lệnh load"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Tầng IF (Instruction Fetch) lấy lệnh từ bộ nhớ và tính PC kế tiếp."
  },
  {
    "id": 68,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong stage ID, CPU thường thực hiện công việc nào?",
    "options": [
      "Giải mã opcode và đọc các thanh ghi nguồn",
      "Ghi dữ liệu từ bộ nhớ vào thanh ghi đích",
      "Truy cập Data Memory để đọc hoặc ghi dữ liệu",
      "Xóa các lệnh đã hoàn thành khỏi pipeline"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Tầng ID (Instruction Decode) giải mã opcode và đọc các thanh ghi nguồn."
  },
  {
    "id": 69,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Stage EX có vai trò nào đối với lệnh lw hoặc sw?",
    "options": [
      "Ghi dữ liệu trực tiếp vào Register File",
      "Tính địa chỉ hiệu dụng bằng ALU",
      "Đọc lệnh tiếp theo từ Instruction Memory",
      "Cập nhật toàn bộ pipeline register"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Với lệnh lw/sw, tầng EX dùng ALU để tính địa chỉ hiệu dụng."
  },
  {
    "id": 70,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Stage MEM được sử dụng rõ nhất bởi loại lệnh nào?",
    "options": [
      "Lệnh cộng và trừ giữa các thanh ghi",
      "Lệnh nhảy không điều kiện trong chương trình",
      "Lệnh đọc hoặc ghi dữ liệu bộ nhớ",
      "Lệnh giải mã opcode trong Control Unit"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Tầng MEM dùng cho các lệnh đọc hoặc ghi dữ liệu bộ nhớ (load/store)."
  },
  {
    "id": 71,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Stage WB có ý nghĩa gì trong vòng đời của một lệnh?",
    "options": [
      "Tính địa chỉ nhánh dựa trên PC và offset",
      "Đọc dữ liệu từ Instruction Memory vào IF/ID",
      "So sánh hai thanh ghi để quyết định rẽ nhánh",
      "Ghi kết quả về thanh ghi nếu lệnh yêu cầu"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Tầng WB (Write Back) ghi kết quả về thanh ghi nếu lệnh yêu cầu."
  },
  {
    "id": 72,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Pipeline register như IF/ID, ID/EX có vai trò gì?",
    "options": [
      "Lưu dữ liệu trung gian giữa các stage pipeline",
      "Thay thế hoàn toàn Register File trong CPU",
      "Tính toán kết quả phép cộng và phép trừ",
      "Dự đoán hướng đi của mọi lệnh rẽ nhánh"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Pipeline register (IF/ID, ID/EX...) dùng để lưu dữ liệu trung gian giữa các tầng."
  },
  {
    "id": 73,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Trong điều kiện lý tưởng, pipeline 5 tầng có thể đạt speedup xấp xỉ bao nhiêu khi số lệnh rất lớn?",
    "options": [
      "Xấp xỉ 2 lần",
      "Xấp xỉ 3 lần",
      "Xấp xỉ 5 lần",
      "Xấp xỉ 10 lần"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Với pipeline 5 tầng lý tưởng, speedup tối đa khi n rất lớn tiến tới xấp xỉ 5 lần."
  },
  {
    "id": 74,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vì sao speedup thực tế của pipeline thường thấp hơn lý thuyết?",
    "options": [
      "Vì mọi lệnh đều phải bỏ qua stage EX",
      "Vì hazard và stall làm giảm thông lượng",
      "Vì pipeline không dùng được với CPU hiện đại",
      "Vì Register File không thể ghi dữ liệu"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Speedup thực tế thấp hơn lý thuyết do hazard và stall làm giảm thông lượng."
  },
  {
    "id": 75,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Hazard trong pipeline được hiểu đúng nhất là gì?",
    "options": [
      "Tình huống làm pipeline không thể tiến hành đúng nhịp dự kiến",
      "Một kỹ thuật giúp pipeline bỏ qua các lệnh không cần thiết",
      "Một loại thanh ghi dùng để lưu kết quả của lệnh branch",
      "Cơ chế tự động tăng số stage để tăng tốc độ clock"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Hazard là tình huống làm pipeline không thể tiến hành đúng nhịp dự kiến."
  },
  {
    "id": 76,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Ba loại hazard chính trong pipeline là gì?",
    "options": [
      "Cache, Register và Memory hazard",
      "IF hazard, ID hazard và EX hazard",
      "Data, Control và Structural hazard",
      "ALU, Bus và Clock hazard"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. 3 loại hazard chính: Data, Control và Structural hazard."
  },
  {
    "id": 77,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Hệ điều hành được hiểu đúng nhất là gì?",
    "options": [
      "Phần mềm hệ thống quản lý tài nguyên và hỗ trợ ứng dụng",
      "Thiết bị phần cứng chuyên xử lý các phép toán số học",
      "Ứng dụng văn phòng dùng để tạo tài liệu và bảng tính",
      "Bộ nhớ lưu dữ liệu tạm thời khi chương trình đang chạy"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Hệ điều hành là phần mềm hệ thống quản lý tài nguyên và hỗ trợ ứng dụng."
  },
  {
    "id": 78,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong mô hình lớp của hệ thống máy tính, hệ điều hành thường nằm ở đâu?",
    "options": [
      "Nằm trên ứng dụng và dưới người dùng",
      "Nằm giữa phần cứng và ứng dụng",
      "Nằm trong CPU và thay thế thanh ghi",
      "Nằm ngoài hệ thống và chỉ dùng khi lỗi"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Trong mô hình lớp, hệ điều hành nằm giữa phần cứng và ứng dụng."
  },
  {
    "id": 79,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Thành phần nào được xem là lõi trung tâm của hệ điều hành?",
    "options": [
      "Shell",
      "Kernel",
      "File Explorer",
      "Web browser"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Kernel (nhân) là lõi trung tâm của hệ điều hành."
  },
  {
    "id": 80,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Kernel có vai trò nào sau đây?",
    "options": [
      "Quản lý tiến trình, bộ nhớ, thiết bị và xử lý ngắt",
      "Soạn thảo văn bản và trình chiếu nội dung cho người dùng",
      "Lưu dữ liệu cá nhân dưới dạng thư mục trên màn hình",
      "Thiết kế giao diện đồ họa cho mọi phần mềm ứng dụng"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Kernel quản lý tiến trình, bộ nhớ, thiết bị và xử lý ngắt."
  },
  {
    "id": 81,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Shell trong hệ điều hành có chức năng chính nào?",
    "options": [
      "Lưu trữ dữ liệu lâu dài trên ổ cứng",
      "Thực hiện trực tiếp mọi phép toán của CPU",
      "Là giao diện trung gian giữa người dùng và kernel",
      "Cấp nguồn điện cho các thiết bị ngoại vi"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Shell là giao diện trung gian giữa người dùng và kernel."
  },
  {
    "id": 82,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "CLI và GUI khác nhau chủ yếu ở điểm nào?",
    "options": [
      "CLI dùng lệnh văn bản, GUI dùng giao diện đồ họa",
      "CLI là phần cứng, GUI là phần mềm hệ thống",
      "CLI chỉ có trên điện thoại, GUI chỉ có trên máy chủ",
      "CLI quản lý RAM, GUI quản lý tiến trình"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. CLI dùng dòng lệnh văn bản; GUI dùng giao diện đồ họa."
  },
  {
    "id": 83,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "API và system call có ý nghĩa chung nào?",
    "options": [
      "Giúp ứng dụng yêu cầu dịch vụ từ hệ điều hành",
      "Giúp phần cứng bỏ qua vai trò của hệ điều hành",
      "Giúp người dùng cắm thêm RAM vào máy tính",
      "Giúp màn hình hiển thị nhiều màu hơn"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. API và system call giúp ứng dụng yêu cầu dịch vụ từ hệ điều hành."
  },
  {
    "id": 84,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong lịch sử hệ điều hành, xử lý theo lô có đặc điểm nào?",
    "options": [
      "Gom nhiều job lại và xử lý tuần tự",
      "Cho phép mọi người dùng tương tác tức thời",
      "Chạy ứng dụng di động trên điện thoại thông minh",
      "Tạo giao diện đồ họa bằng chuột và biểu tượng"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Xử lý theo lô (Batch system): gom nhiều job lại và xử lý tuần tự."
  },
  {
    "id": 85,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Time-sharing giúp nhiều người dùng cùng sử dụng hệ thống bằng cách nào?",
    "options": [
      "Chia CPU thành các lát thời gian nhỏ",
      "Chia ổ cứng thành nhiều sector vật lý",
      "Chia màn hình thành nhiều vùng màu khác nhau",
      "Chia file thành nhiều phần để sao lưu nhanh hơn"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Time-sharing hỗ trợ nhiều người dùng bằng cách chia CPU thành các lát thời gian nhỏ."
  },
  {
    "id": 86,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Sự ra đời của GUI có tác động lớn nhất nào?",
    "options": [
      "Giúp máy tính dễ dùng hơn với người phổ thông",
      "Làm CPU không còn cần thực hiện lệnh máy",
      "Khiến hệ điều hành không cần quản lý bộ nhớ",
      "Thay thế hoàn toàn dòng lệnh trong mọi hệ thống"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. GUI giúp máy tính dễ dùng hơn với người dùng phổ thông."
  },
  {
    "id": 87,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Linux có điểm nổi bật nào trong lịch sử hệ điều hành?",
    "options": [
      "Là hệ điều hành mã nguồn mở, ảnh hưởng mạnh đến server",
      "Là hệ điều hành chỉ dùng được trên máy tính không có mạng",
      "Là giao diện đồ họa đầu tiên chạy trên nền MS-DOS",
      "Là bộ nhớ chỉ đọc dùng để khởi động máy tính cá nhân"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Linux là hệ điều hành mã nguồn mở, có ảnh hưởng lớn đến hệ thống máy chủ (server)."
  },
  {
    "id": 88,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Hệ điều hành hiện nay không ch ỉ xuất hiện trên máy tính cá nhân mà còn có ở đâu?",
    "options": [
      "Điện thoại, thiết bị IoT, máy chủ cloud và hệ thống nhúng",
      "Chỉ trong màn hình máy tính và bàn phím cơ học",
      "Chỉ trong CPU, RAM và các thanh ghi xử lý",
      "Chỉ trong các file văn bản do người dùng tạo ra"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Hệ điều hành hiện nay có mặt trên điện thoại, IoT, cloud server và hệ thống nhúng."
  },
  {
    "id": 89,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Bản chất của ngắt trong CPU là gì?",
    "options": [
      "Cơ chế làm CPU tạm dừng luồng hiện tại để xử lý sự kiện",
      "Bộ nhớ đặc biệt dùng để lưu dữ liệu của thiết bị ngoại vi",
      "Một chương trình ứng dụng chạy thay cho hệ điều hành",
      "Tín hiệu giúp tăng tốc độ xung nhịp khi CPU bị chậm"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Ngắt (Interrupt) là cơ chế tạm dừng luồng hiện tại của CPU để xử lý sự kiện."
  },
  {
    "id": 90,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Ba bước ý ý nghĩa nhất của cơ chế ngắt có thể tóm tắt bằng cụm nào?",
    "options": [
      "Fetch – Decode – Execute",
      "Pause – Redirect – Resume",
      "Read – Write – Store",
      "Open – Process – Close"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Ba bước cốt lõi của ngắt: Pause (tạm dừng) – Redirect (chuyển hướng) – Resume (tiếp tục)."
  },
  {
    "id": 91,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Vì sao CPU cần lưu ngữ cảnh trước khi xử lý ngắt?",
    "options": [
      "Để quay lại đúng trạng thái chương trình sau khi ISR kết thúc",
      "Để xóa toàn bộ dữ liệu cũ trước khi chạy chương trình khác",
      "Để chuyển dữ liệu thiết bị trực tiếp vào thanh ghi người dùng",
      "Để tránh phải tra bảng vector ngắt trong lần xử lý tiếp theo"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Lưu ngữ cảnh trước khi xử lý ngắt để quay lại đúng trạng thái chương trình cũ sau khi ISR kết thúc."
  },
  {
    "id": 92,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Thành phần nào chứa địa chỉ các chương trình xử lý ngắt?",
    "options": [
      "Register File",
      "ALU Control",
      "IVT hoặc IDT",
      "Data Cache"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Địa chỉ các trình xử lý ngắt (ISR) nằm trong bảng IVT hoặc IDT. Câu Đáp án Nội dung cốt lõi & Giải thích chi tiết"
  },
  {
    "id": 93,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "ISR trong cơ chế ngắt là gì?",
    "options": [
      "Chương trình con đặc biệt dùng để xử lý một loại ngắt",
      "Thanh ghi lưu địa chỉ lệnh tiếp theo sau khi ngắt xảy ra",
      "Bộ điều khiển phần cứng dùng để phân phối tín hiệu IRQ",
      "Vùng nhớ chứa danh sách tiến trình đang chờ CPU xử lý"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. ISR (Interrupt Service Routine) là chương trình con đặc biệt dùng để xử lý một loại ngắt."
  },
  {
    "id": 94,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong quy trình xử lý ngắt, vector ngắt được dùng để làm gì?",
    "options": [
      "Chọn tiến trình có mức ưu tiên cao nhất trong ready queue",
      "Tìm entry tương ứng trong bảng IVT hoặc IDT",
      "Lưu toàn bộ dữ liệu đọc được từ cổng I/O thiết bị",
      "Xác định dung lượng bộ nhớ cần cấp cho ISR"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Vector ngắt dùng để tìm entry tương ứng trong bảng IVT hoặc IDT."
  },
  {
    "id": 95,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Ngắt cứng được gọi là không đồng bộ vì sao?",
    "options": [
      "Vì xảy ra độc lập với vị trí lệnh hiện tại của chương trình",
      "Vì luôn xảy ra đúng tại lệnh INT do chương trình tạo ra",
      "Vì CPU chỉ xử lý sau khi chương trình tự gọi system call",
      "Vì nó chỉ xuất hiện khi hệ điều hành đã tắt toàn bộ IRQ"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Ngắt cứng gọi là không đồng bộ vì xảy ra độc lập với vị trí lệnh hiện tại của chương trình."
  },
  {
    "id": 96,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Timer interrupt có vai trò quan trọng nào trong hệ điều hành?",
    "options": [
      "Hỗ trợ lập lịch và chuyển đổi giữa các tiến trình",
      "Lưu trữ vĩnh viễn trạng thái của toàn bộ chương trình",
      "Biến mọi lệnh người dùng thành lệnh kernel mode",
      "Thay thế driver trong giao tiếp với thiết bị ngoại vi"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Timer interrupt hỗ trợ lập lịch và chuyển đổi giữa các tiến trình (chia sẻ thời gian)."
  },
  {
    "id": 97,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Maskable interrupt khác Non-Maskable Interrupt ở điểm nào?",
    "options": [
      "Maskable có thể tạm che, NMI thì không thể bị vô hiệu hóa",
      "Maskable do CPU tạo ra, NMI chỉ do chương trình gọi bằng INT",
      "Maskable chỉ dùng cho lỗi nghiêm trọng, NMI dùng cho bàn phím",
      "Maskable không cần vector, NMI luôn phải dùng polling để xử lý"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Maskable có thể tạm che (bằng lệnh CLI); NMI thì không thể bị vô hiệu hóa."
  },
  {
    "id": 98,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Ngắt mềm khác ngắt cứng ở điểm nào?",
    "options": [
      "Ngắt mềm do chương trình tạo ra bằng lệnh đặc biệt",
      "Ngắt mềm luôn đến từ thiết bị ngoại vi bên ngoài CPU",
      "Ngắt mềm không dùng bảng vector ngắt khi xử lý",
      "Ngắt mềm không thể dùng để gọi dịch vụ hệ điều hành"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Ngắt mềm do chương trình tạo ra bằng lệnh đặc biệt (như INT / syscall)."
  },
  {
    "id": 99,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Exception khác software interrupt ở điểm nào?",
    "options": [
      "Exception do CPU tự phát hiện trong quá trình thực thi lệnh",
      "Exception luôn do người dùng nhấn phím hoặc di chuyển chuột",
      "Exception chỉ dùng để chương trình yêu cầu dịch vụ hệ điều hành",
      "Exception xảy ra khi PIC gửi IRQ từ thiết bị ngoại vi đến CPU"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Exception do CPU tự phát hiện trong quá trình thực thi lệnh (chia 0, lỗi trang...)."
  },
  {
    "id": 100,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Page Fault thường được xếp vào loại exception nào?",
    "options": [
      "Trap",
      "Fault",
      "Abort",
      "IRQ"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Page Fault là loại exception Fault (có thể khắc phục và chạy lại lệnh đó)."
  },
  {
    "id": 101,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "System call có vai trò nào trong hệ điều hành?",
    "options": [
      "Cơ chế để chương trình user mode yêu cầu dịch vụ kernel",
      "Thiết bị phần cứng dùng để phát tín hiệu IRQ cho CPU",
      "Bộ nhớ chứa địa chỉ ISR của tất cả thiết bị ngoại vi",
      "Lệnh giúp CPU bỏ qua việc kiểm tra quyền truy cập hệ thống"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. System call là cơ chế để chương trình user mode yêu cầu dịch vụ từ kernel."
  },
  {
    "id": 102,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Điểm khác biệt cốt lõi giữa Program và Process là gì?",
    "options": [
      "Program là file thụ động, Process là chương trình đang thực thi",
      "Program luôn nằm trong RAM, Process chỉ nằm trên ổ đĩa",
      "Program có PID riêng, Process không có định danh hệ thống",
      "Program được CPU lập lịch, Process chỉ chứa mã nguồn"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Program là ﬁle thụ động trên đĩa; Process là chương trình đang thực thi (động)."
  },
  {
    "id": 103,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Khi mở cùng một chương trình hai lần, hệ điều hành thường tạo ra điều gì?",
    "options": [
      "Một process dùng chung toàn bộ stack",
      "Hai process riêng từ cùng một program",
      "Hai program mới trong cùng một file",
      "Một thread thay thế toàn bộ process"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Mở cùng một chương trình 2 lần sẽ tạo hai process riêng từ cùng một program."
  },
  {
    "id": 104,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong không gian bộ nhớ của process, vùng Text thường chứa gì?",
    "options": [
      "Mã lệnh của chương trình, thường ở chế độ chỉ đọc",
      "Biến cục bộ và địa chỉ trả về của lời gọi hàm",
      "Bộ nhớ cấp phát động trong quá trình thực thi",
      "Danh sách file descriptor đang mở của process"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Vùng Text chứa mã lệnh chương trình, thường ở chế độ chỉ đọc."
  },
  {
    "id": 105,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Vùng Heap trong process dùng chủ yếu cho mục đích nào?",
    "options": [
      "Lưu mã máy của chương trình sau khi biên dịch",
      "Lưu tham số hàm và biến cục bộ tạm thời",
      "Cấp phát bộ nhớ động trong lúc chương trình chạy",
      "Chứa PID và trạng thái lập lịch của tiến trình"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Vùng Heap dùng để cấp phát bộ nhớ động trong lúc chạy (malloc/new)."
  },
  {
    "id": 106,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Nếu chương trình gọi hàm đệ quy quá sâu, vùng nào dễ gặp lỗi nhất?",
    "options": [
      "Text",
      "Data",
      "Heap",
      "Stack"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Gọi đệ quy quá sâu gây tràn vùng Stack (Stack Overﬂow)."
  },
  {
    "id": 107,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "PID có vai trò chính nào trong hệ điều hành?",
    "options": [
      "Định danh duy nhất một process tại một thời điểm",
      "Lưu địa chỉ vùng heap đang mở rộng của process",
      "Xác định số lượng thread tối đa trong process",
      "Thay thế PCB khi hệ thống cần context switch"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. PID (Process ID) định danh duy nhất một process tại một thời điểm."
  },
  {
    "id": 108,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Vì sao không thể dùng tên chương trình để thay thế hoàn toàn PID?",
    "options": [
      "Vì nhiều process có thể được tạo từ cùng một program",
      "Vì tên chương trình chỉ tồn tại trong kernel mode",
      "Vì PID chỉ dùng cho thread, không dùng cho process",
      "Vì tên chương trình luôn thay đổi sau mỗi system call"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Không thể dùng tên chương trình thay PID vì nhiều process có thể được tạo từ cùng một program."
  },
  {
    "id": 109,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong Unix/Linux, fork() có ý nghĩa nào?",
    "options": [
      "Thay thế chương trình hiện tại bằng chương trình mới",
      "Tạo một process con gần giống process cha",
      "Chờ process con kết thúc trước khi cha chạy tiếp",
      "Xóa process hiện tại và thu hồi toàn bộ tài nguyên"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Trong Unix/Linux, fork() dùng để tạo một process con gần giống process cha."
  },
  {
    "id": 110,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Sau khi fork() thành công, giá trị trả về trong process con là gì?",
    "options": [
      "PID của process cha",
      "PID của process con",
      "Giá trị 0",
      "Giá trị -1"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Sau khi fork() thành công, tiến trình con nhận giá trị trả về là 0."
  },
  {
    "id": 111,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong Windows, CreateProcess() tương đương g ần nhất với cơ ch ế nào trong Unix/Linux?",
    "options": [
      "Chỉ tương đương fork()",
      "Chỉ tương đương wait()",
      "Kết hợp tạo process và nạp chương trình",
      "Kết hợp kill() và thu hồi tài nguyên"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. CreateProcess() trên Windows tương đương kết hợp tạo process (fork) và nạp chương trình (exec)."
  },
  {
    "id": 112,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Thread được hiểu đúng nhất là gì?",
    "options": [
      "Một file chương trình được lưu trên ổ đĩa",
      "Một luồng thực thi nằm bên trong process",
      "Một bảng chứa toàn bộ thông tin process",
      "Một vùng nhớ tách biệt hoàn toàn khỏi process"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Thread là một luồng thực thi nằm bên trong process."
  },
  {
    "id": 113,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Các thread trong cùng một process thường chia sẻ thành phần nào?",
    "options": [
      "Stack riêng và Program Counter riêng",
      "Code, Data, Heap và tài nguyên process",
      "PID riêng và không gian địa chỉ riêng",
      "TCB riêng và toàn bộ thanh ghi riêng"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Các thread trong cùng process chia sẻ Code, Data, Heap và tài nguyên của process."
  },
  {
    "id": 114,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Thành phần nào thường là riêng biệt đối với từng thread?",
    "options": [
      "Heap",
      "Data",
      "Stack",
      "Code"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Mỗi thread có Stack riêng (cùng thanh ghi và PC riêng)."
  },
  {
    "id": 115,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Ready Queue chứa những tiến trình nào?",
    "options": [
      "Các tiến trình đã kết thúc nhưng chưa được thu hồi tài nguyên",
      "Các tiến trình đang chờ I/O từ thiết bị ngoại vi",
      "Các tiến trình sẵn sàng chạy và đang chờ CPU",
      "Các tiến trình đang chiếm CPU trên từng lõi xử lý"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Ready Queue chứa các tiến trình sẵn sàng chạy và đang chờ CPU."
  },
  {
    "id": 116,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Điểm khác nhau chính giữa non-preemptive và preemptive scheduling là gì?",
    "options": [
      "Non-preemptive dùng Ready Queue, preemptive không dùng hàng đợi",
      "Preemptive có thể thu hồi CPU từ tiến trình đang chạy",
      "Non-preemptive chỉ dùng cho hệ thống đa lõi hiện đại",
      "Preemptive không cần context switch khi đổi tiến trình"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Preemptive (trưng dụng) có thể thu hồi CPU từ tiến trình đang chạy giữa chừng."
  },
  {
    "id": 117,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Turnaround time của một tiến trình được tính như thế nào?",
    "options": [
      "Finish time trừ Arrival time",
      "Start time trừ Arrival time",
      "CPU burst trừ Waiting time",
      "Response time cộng Priority"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Turnaround Time (TAT) = Finish Time (CT) − Arrival Time (AT)."
  },
  {
    "id": 118,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Waiting time được hiểu đúng nhất là gì?",
    "options": [
      "Tổng thời gian tiến trình chờ trong Ready Queue",
      "Tổng thời gian tiến trình thực thi trên CPU",
      "Thời gian từ yêu cầu đến phản hồi đầu tiên",
      "Thời gian tiến trình chờ thiết bị I/O hoàn thành"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Waiting Time (WT) là tổng thời gian tiến trình chờ trong Ready Queue."
  },
  {
    "id": 119,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Response time khác turnaround time ở điểm nào?",
    "options": [
      "Response time chỉ tính đến phản hồi đầu tiên, không cần chờ hoàn thành",
      "Response time luôn lớn hơn turnaround time trong hệ thống tương tác",
      "Response time chỉ áp dụng cho batch system, không áp dụng desktop",
      "Response time đo số tiến trình hoàn thành trong một đơn vị thời gian"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Response Time chỉ tính đến phản hồi đầu tiên, không chờ đến khi hoàn thành."
  },
  {
    "id": 120,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Throughput dùng để đánh giá điều gì?",
    "options": [
      "Tỷ lệ phần trăm thời gian CPU đang hoạt động",
      "Số tiến trình hoàn thành trong một đơn vị thời gian",
      "Tổng thời gian một tiến trình chờ trong Ready Queue",
      "Mức độ ưu tiên hiện tại của tiến trình đang chạy"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Throughput đo số tiến trình hoàn thành trong một đơn vị thời gian."
  },
  {
    "id": 121,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Nếu time quantum c ủa Round Robin quá l ớn, thuật toán sẽ có xu hướng giống thuật toán nào?",
    "options": [
      "SRTF",
      "SJF",
      "FCFS",
      "Priority"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Nếu time quantum quá lớn, Round Robin có xu hướng trở thành FCFS."
  },
  {
    "id": 122,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Vì sao time quantum quá nhỏ có thể làm giảm hiệu suất hệ thống?",
    "options": [
      "Vì số lần context switch tăng, gây overhead lớn",
      "Vì tiến trình dài luôn được chạy đến khi kết thúc",
      "Vì Ready Queue không còn chứa tiến trình nào chờ CPU",
      "Vì CPU không thể thu hồi tiến trình đang Running"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Quantum quá nhỏ làm tăng số lần context switch, gây overhead lớn."
  },
  {
    "id": 123,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Race condition xảy ra trong tình huống nào?",
    "options": [
      "Nhiều tiến trình cùng truy cập dữ liệu chung mà thiếu đồng bộ",
      "Một tiến trình chỉ đọc dữ liệu riêng trong không gian địa chỉ của nó",
      "CPU chuyển từ Running sang Waiting khi tiến trình yêu cầu I/O",
      "Một chương trình được nạp vào bộ nhớ nhưng chưa bắt đầu chạy"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Race condition xảy ra khi nhiều tiến trình cùng truy cập dữ liệu chung mà thiếu đồng bộ."
  },
  {
    "id": 124,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Điểm nguy hiểm nhất của race condition là gì?",
    "options": [
      "Lỗi luôn xuất hiện ngay trong mọi lần chạy chương trình",
      "Lỗi chỉ xảy ra khi chương trình không dùng biến toàn cục",
      "Kết quả phụ thuộc vào thứ tự thực thi không dự đoán trước",
      "Hệ điều hành sẽ tự động dừng mọi tiến trình đang chạy"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Nguy hiểm nhất của race condition: kết quả phụ thuộc thứ tự thực thi không dự đoán trước."
  },
  {
    "id": 125,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Pipe trong Unix/Linux có đặc điểm nào sau đây?",
    "options": [
      "Là kênh dữ liệu một chiều theo dạng FIFO",
      "Là vùng nhớ chung có thể ghi đồng thời tự do",
      "Là socket mạng dùng riêng cho giao tiếp TCP",
      "Là tín hiệu bất đồng bộ không mang dữ liệu"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Pipe trong Unix/Linux là kênh truyền dữ liệu một chiều theo dạng FIFO."
  },
  {
    "id": 126,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong ví dụ ls | grep \".txt\", pipe đóng vai trò gì?",
    "options": [
      "Chuyển output của ls thành input cho grep",
      "Tạo một vùng nhớ dùng chung giữa hai chương trình",
      "Gửi tín hiệu SIGTERM từ ls sang grep",
      "Cấp phát thêm CPU quantum cho tiến trình grep"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Trong ls | grep \".txt\", pipe chuyển output của ls thành input cho grep. Câu Đáp án Nội dung cốt lõi & Giải thích chi tiết"
  },
  {
    "id": 127,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Socket khác Pipe ở điểm nào?",
    "options": [
      "Socket chỉ truyền một chiều, Pipe hỗ trợ hai chiều mặc định",
      "Socket là endpoint hai chiều, có thể dùng cùng máy hoặc qua mạng",
      "Socket chỉ truyền signal, Pipe truyền dữ liệu có cấu trúc type",
      "Socket không hỗ trợ client–server, Pipe hỗ trợ port mạng"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Socket là endpoint hai chiều, có thể giao tiếp trên cùng máy hoặc qua mạng."
  },
  {
    "id": 128,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Tín hiệu nào thường dùng để buộc tiến trình kết thúc ngay và không thể bị bắt?",
    "options": [
      "SIGINT",
      "SIGTERM",
      "SIGKILL",
      "SIGSEGV"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. SIGKILL buộc tiến trình kết thúc ngay lập tức và không thể bị bắt/bỏ qua."
  },
  {
    "id": 129,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong Resource Allocation Graph, cạnh P → R biểu diễn điều gì?",
    "options": [
      "Tài nguyên R đã được cấp cho tiến trình P",
      "Tiến trình P đang yêu cầu tài nguyên R",
      "Tài nguyên R đã bị kernel thu hồi từ P",
      "Tiến trình P đã hoàn thành và trả R"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Trong đồ thị RAG, cạnh P → R biểu diễn tiến trình P đang yêu cầu tài nguyên R."
  },
  {
    "id": 130,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Với mỗi tài nguyên chỉ có một instance, chu trình trong RAG cho biết điều gì?",
    "options": [
      "Chắc chắn có deadlock",
      "Chắc chắn không có deadlock",
      "Chỉ là dấu hiệu nghi ngờ",
      "Chỉ xảy ra với socket TCP"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Nếu mỗi tài nguyên chỉ có 1 instance, chu trình trong RAG chắc chắn có deadlock."
  },
  {
    "id": 131,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Trong thuật toán Banker, Need được tính như thế nào?",
    "options": [
      "Need = Available − Allocation",
      "Need = Max − Allocation",
      "Need = Total − Available",
      "Need = Request − Max"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Công thức trong thuật toán Banker: Need = Max − Allocation."
  },
  {
    "id": 132,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "MMU có nhiệm vụ chính nào trong hệ thống bộ nhớ?",
    "options": [
      "Dịch địa chỉ logic thành địa chỉ vật lý khi CPU truy cập RAM",
      "Chọn tiến trình có priority cao nhất để đưa vào Running",
      "Lưu toàn bộ nội dung RAM xuống disk khi hệ thống tắt",
      "Biên dịch lệnh hợp ngữ thành mã máy trước khi chạy"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. MMU (Memory Management Unit) dịch địa chỉ logic thành địa chỉ vật lý."
  },
  {
    "id": 133,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "TLB được dùng để giải quyết vấn đề nào?",
    "options": [
      "Giảm thời gian tra cứu ánh xạ địa chỉ thường dùng",
      "Tăng kích thước vật lý của RAM trong hệ thống",
      "Loại bỏ hoàn toàn nhu cầu dùng bảng trang",
      "Thay thế ổ đĩa khi xảy ra thiếu bộ nhớ vật lý"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. TLB là bộ đệm giúp giảm thời gian tra cứu ánh xạ địa chỉ thường dùng."
  },
  {
    "id": 134,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Trong phân vùng cố định, nguyên nhân chính gây nội phân mảnh là gì?",
    "options": [
      "Tiến trình nhỏ hơn partition nhưng vẫn chiếm toàn bộ vùng",
      "Bộ nhớ trống bị chia thành nhiều mảnh rời rạc không liền nhau",
      "Page table quá lớn làm tốn bộ nhớ quản lý của hệ điều hành",
      "Các segment phát triển độc lập làm chồng lấn vùng dữ liệu"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Nội phân mảnh xảy ra khi tiến trình nhỏ hơn partition nhưng vẫn chiếm trọn vùng đó."
  },
  {
    "id": 135,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Trong phân vùng động, ngoại phân mảnh xảy ra khi nào?",
    "options": [
      "Một partition cố định còn dư nhưng không chia được cho tiến trình khác",
      "Tổng bộ nhớ trống đủ nhưng không có vùng liên tục đủ lớn",
      "Bảng trang của tiến trình có quá nhiều mục chưa được sử dụng",
      "Offset vượt quá limit của segment nên truy cập bị từ chối"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Ngoại phân mảnh: tổng vùng trống đủ nhưng không có vùng liên tục đủ lớn."
  },
  {
    "id": 136,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Compaction trong quản lý bộ nhớ nhằm mục đích gì?",
    "options": [
      "Di chuyển tiến trình để gom các vùng trống thành khối liên tục",
      "Chia tiến trình thành các trang có kích thước bằng nhau",
      "Tăng số lượng bit offset trong địa chỉ logic của tiến trình",
      "Lưu ánh xạ page-frame thường dùng vào bộ nhớ đệm TLB"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Compaction (dồn nén) gom các vùng trống rời rạc thành một khối liên tục."
  },
  {
    "id": 137,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Trong phân trang, địa chỉ logic thường được tách thành hai phần nào?",
    "options": [
      "Segment number và segment limit",
      "Page number và offset",
      "Frame base và dirty bit",
      "PID và physical address"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Trong phân trang, địa chỉ logic tách thành Page number (p) và Offset (d)."
  },
  {
    "id": 138,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Nếu page size là 4KB thì offset cần bao nhiêu bit?",
    "options": [
      "10 bit",
      "11 bit",
      "12 bit",
      "16 bit"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Page size 4KB = 4096 byte = 212 byte ⇒ offset cần 12 bit."
  },
  {
    "id": 139,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Swapping trong bộ nhớ ảo liên quan đến thao tác nào?",
    "options": [
      "Chuyển dữ liệu trang giữa RAM và vùng lưu trữ ngoài",
      "Chuyển tiến trình từ Ready Queue sang Running Queue",
      "Chuyển dữ liệu từ thanh ghi ALU sang thanh ghi PC",
      "Chuyển message từ socket TCP sang UDP tự động"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Swapping chuyển dữ liệu trang giữa RAM và vùng lưu trữ ngoài (đĩa)."
  },
  {
    "id": 140,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Hiện tượng thrashing xảy ra khi nào?",
    "options": [
      "Hệ thống dành quá nhiều thời gian đổi trang thay vì thực thi chương trình",
      "Hệ thống không có bất kỳ page fault nào trong quá trình chạy",
      "Tất cả tiến trình đều chỉ truy cập một trang duy nhất trong RAM",
      "CPU chỉ chạy tiến trình kernel và không có tiến trình người dùng"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Thrashing xảy ra khi hệ thống tốn quá nhiều thời gian đổi trang thay vì thực thi chương trình."
  },
  {
    "id": 141,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Vì sao Optimal không được triển khai trực tiếp trong hệ điều hành thực?",
    "options": [
      "Vì nó cần biết trước chuỗi truy cập trang trong tương lai",
      "Vì nó luôn tạo nhiều page fault hơn FIFO và Clock",
      "Vì nó không thể dùng với bảng trang nhiều cấp",
      "Vì nó chỉ hoạt động khi không có bộ nhớ ảo"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Không triển khai được Optimal (OPT) thực tế vì cần biết trước chuỗi truy cập tương lai."
  },
  {
    "id": 142,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Ba phương pháp cấp phát khối chính trong hệ thống tệp là gì?",
    "options": [
      "FIFO, LRU và Clock",
      "First-fit, Best-fit và Worst-fit",
      "Liên tục, liên kết và chỉ mục",
      "Phân trang, phân đoạn và hoán trang"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. 3 phương pháp cấp phát khối tệp: Liên tục, liên kết và chỉ mục."
  },
  {
    "id": 143,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Nhược điểm của FAT khi đĩa có dung lượng rất lớn là gì?",
    "options": [
      "Bảng FAT có thể phình to và tốn nhiều RAM khi nạp",
      "Không thể lưu được tệp nhỏ hơn một block dữ liệu",
      "Bắt buộc phải dùng compaction sau mỗi lần ghi tệp",
      "Không hỗ trợ duyệt tuần tự qua các block của tệp"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Nhược điểm của FAT với đĩa lớn: bảng FAT phình to, tốn nhiều RAM khi nạp."
  },
  {
    "id": 144,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với block 4KB và con tr ỏ 4 byte, một khối chỉ mục chứa tối đa bao nhiêu con trỏ?",
    "options": [
      "512 con trỏ",
      "1024 con trỏ",
      "2048 con trỏ",
      "4096 con trỏ"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Block 4KB (4096B) / con trỏ 4B = 1024 con trỏ."
  },
  {
    "id": 145,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Thư mục được hiểu đúng nhất là gì?",
    "options": [
      "Một tệp đặc biệt chứa danh sách tệp và thư mục con",
      "Một vùng RAM riêng dùng để chứa stack của tiến trình",
      "Một thuật toán chọn block trống khi ghi dữ liệu mới",
      "Một bảng lưu frame vật lý cho từng trang bộ nhớ ảo"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Thư mục là một tệp đặc biệt chứa danh sách tệp và thư mục con."
  },
  {
    "id": 146,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Trong đường dẫn tương đối, ký hiệu .. thường có ý nghĩa gì?",
    "options": [
      "Thư mục hiện hành",
      "Thư mục cha",
      "Thư mục gốc",
      "Tệp thực thi"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Trong đường dẫn tương đối, .. chỉ thư mục cha (. là thư mục hiện hành)."
  },
  {
    "id": 147,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Quy trình journaling cơ bản thường diễn ra theo thứ tự nào?",
    "options": [
      "Ghi ý định → thực hiện thao tác → đánh dấu hoàn tất",
      "Xóa dữ liệu → kiểm tra quyền → tạo thư mục mới",
      "Đọc toàn đĩa → chống phân mảnh → ghi backup",
      "Tạo snapshot → xóa journal → cấp phát lại inode"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Journaling: Ghi ý định → thực hiện thao tác → đánh dấu hoàn tất."
  },
  {
    "id": 148,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Assembly được hiểu đúng nhất là gì?",
    "options": [
      "Ngôn ngữ cấp thấp gần với lệnh máy nhưng dễ đọc hơn mã nhị phân",
      "Ngôn ngữ cấp cao dùng để mô tả giao diện đồ họa người dùng",
      "Công cụ quản lý tệp và thư mục trong hệ điều hành hiện đại",
      "Thuật toán lập lịch CPU dùng để chọn tiến trình tiếp theo"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Assembly là ngôn ngữ cấp thấp gần lệnh máy nhưng dễ đọc hơn mã nhị phân."
  },
  {
    "id": 149,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Assembly khác mã máy ở điểm nào?",
    "options": [
      "Assembly dùng ký hiệu gợi nhớ, mã máy dùng chuỗi bit",
      "Assembly chỉ chạy trong RAM, mã máy chỉ nằm trên đĩa",
      "Assembly là phần cứng, mã máy là phần mềm ứng dụng",
      "Assembly dùng cho file ảnh, mã máy dùng cho file âm thanh"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Assembly dùng ký hiệu gợi nhớ (mnemonic), mã máy dùng chuỗi bit 0/1."
  },
  {
    "id": 150,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Ba thành phần phần cứng chính của hệ thống I/O là gì?",
    "options": [
      "Thiết bị, controller và bus",
      "CPU, ALU và thanh ghi",
      "Page, frame và TLB",
      "File, inode và bitmap"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. 3 thành phần phần cứng hệ thống I/O: Thiết bị, controller và bus."
  },
  {
    "id": 151,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Controller trong hệ thống I/O có vai trò nào?",
    "options": [
      "Là mạch trung gian nhận lệnh, báo trạng thái và đệm dữ liệu",
      "Là thuật toán lập lịch quyết định tiến trình nào được chạy tiếp",
      "Là vùng nhớ dùng để lưu các trang ảo chưa có trong RAM",
      "Là bảng quản lý tên tệp, quyền truy cập và metadata"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Controller là mạch trung gian nhận lệnh, báo trạng thái và đệm dữ liệu."
  },
  {
    "id": 152,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Vì sao CPU thường làm việc với controller thay vì thiết bị thô?",
    "options": [
      "Vì controller chuẩn hóa giao tiếp và che bớt chi tiết thiết bị",
      "Vì thiết bị thô luôn dùng cùng tập lệnh với CPU chính",
      "Vì controller thay thế hoàn toàn bus trong mọi hệ thống",
      "Vì CPU chỉ có thể truy cập dữ liệu đã nằm trong ổ đĩa"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. CPU làm việc qua controller để chuẩn hóa giao tiếp và che bớt chi tiết thiết bị."
  },
  {
    "id": 153,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Port trong I/O được hiểu đúng nhất là gì?",
    "options": [
      "Địa chỉ dùng để CPU truy cập các thanh ghi I/O của controller",
      "Vùng nhớ chứa toàn bộ dữ liệu của tiến trình trong user mode",
      "Khung trang vật lý được cấp phát khi xảy ra page fault hợp lệ",
      "Tên thư mục dùng để định danh file trong cấu trúc cây thư mục"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Port là địa chỉ dùng để CPU truy cập các thanh ghi I/O của controller."
  },
  {
    "id": 154,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Buffering được hiểu đúng nhất là gì?",
    "options": [
      "Dùng vùng nhớ trung gian để giữ tạm dữ liệu trong quá trình truyền",
      "Lưu bản sao dữ liệu thường dùng để truy cập lại nhanh hơn",
      "Xếp hàng các công việc I/O cho thiết bị chỉ phục vụ tuần tự",
      "Tạo bản sao đầy đủ của dữ liệu nhằm phục hồi sau sự cố"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Buffering dùng vùng nhớ trung gian giữ tạm dữ liệu khi truyền."
  },
  {
    "id": 155,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Công thức tổng quát của access time trên HDD là gì?",
    "options": [
      "Access time = waiting time + response time + turnaround time",
      "Access time = page fault time + swap time + cache hit time",
      "Access time = seek time + rotational latency + transfer time",
      "Access time = burst time + quantum time + context switch time"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Access time trên HDD = seek time + rotational latency + transfer time."
  },
  {
    "id": 156,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Vì sao định thời đĩa đặc biệt quan trọng với HDD?",
    "options": [
      "Vì HDD có head cơ học, thứ tự request ảnh hưởng đến head movement",
      "Vì HDD không thể lưu dữ liệu nếu request không được sắp xếp lại",
      "Vì HDD luôn xử lý mọi request nhanh như nhau ở mọi cylinder",
      "Vì HDD không có controller nên hệ điều hành phải thay thế phần cứng"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. HDD có đầu đọc cơ học nên thứ tự request ảnh hưởng trực tiếp đến quãng đường di chuyển (head movement)."
  },
  {
    "id": 157,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với head ban đ ầu ở 50, hướng tăng dần, request 82, 170, 43, 140, 24, 16, 190, thứ tự C-SCAN đúng là gì?",
    "options": [
      "50 → 43 → 24 → 16 → 82 → 140 → 170 → 190",
      "50 → 82 → 140 → 170 → 190 → 43 → 24 → 16",
      "50 → 82 → 140 → 170 → 190 → 199 → 0 → 16 → 24 → 43",
      "50 → 82 → 140 → 170 → 190 → 16 → 24 → 43"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. C-SCAN đi đến biên 199 rồi nhảy về 0: 50 → 82 → 140 → 170 → 190 → 199 → 0 → 16 → 24 → 43."
  },
  {
    "id": 158,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với ví dụ head ở 50 và hướng tăng dần, LOOK sẽ đổi chiều tại đâu?",
    "options": [
      "Cylinder 0",
      "Cylinder 190",
      "Cylinder 199",
      "Cylinder 43"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. LOOK dừng ở request xa nhất chứ không chạm biên nên đổi chiều tại 190."
  },
  {
    "id": 159,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với cùng ví dụ, thứ tự phục vụ của LOOK là gì?",
    "options": [
      "50 → 82 → 140 → 170 → 190 → 43 → 24 → 16",
      "50 → 82 → 140 → 170 → 190 → 199 → 0 → 16",
      "50 → 43 → 24 → 16 → 82 → 140 → 170 → 190",
      "50 → 82 → 140 → 170 → 190 → 16 → 24 → 43"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Thứ tự LOOK (đảo chiều ở 190): 50 → 82 → 140 → 170 → 190 → 43 → 24 → 16."
  },
  {
    "id": 160,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với head ban đầu ở 50, hướng tăng dần, request 82, 170, 43, 140, 24, 16, 190, vì sao LOOK không cộng đoạn 190 → 199?",
    "options": [
      "Vì cylinder 199 luôn bị hệ điều hành bỏ qua khi định thời",
      "Vì LOOK không đi đến biên nếu không có request ở đó",
      "Vì 199 là cylinder logic, không phải cylinder vật lý của HDD",
      "Vì đoạn từ 190 đến 199 thuộc về rotational latency"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. LOOK không đi đến biên nếu không có request ở đó. Câu Đáp án Nội dung cốt lõi & Giải thích chi tiết"
  },
  {
    "id": 161,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với ví dụ head ở 50, hướng tăng dần, thứ tự C-LOOK đúng là gì?",
    "options": [
      "50 → 82 → 140 → 170 → 190 → 199 → 0 → 16 → 24 → 43",
      "50 → 43 → 24 → 16 → 82 → 140 → 170 → 190",
      "50 → 82 → 140 → 170 → 190 → 16 → 24 → 43",
      "50 → 82 → 140 → 170 → 190 → 43 → 24 → 16"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. C-LOOK quay từ 190 về request nhỏ nhất là 16: 50 → 82 → 140 → 170 → 190 → 16 → 24 → 43."
  },
  {
    "id": 162,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Với head ban đ ầu ở 50, hướng tăng dần, request 82, 170, 43, 140, 24, 16, 190 , tổng head movement của C-LOOK là bao nhiêu nếu tính cả đoạn quay vòng 190 → 16?",
    "options": [
      "314 cylinder",
      "341 cylinder",
      "391 cylinder",
      "332 cylinder"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Tổng C-LOOK = (190−50) + (190−16) + (43−16) = 140 + 174 + 27 = 341 cylinder."
  },
  {
    "id": 163,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "RAID được hiểu đúng nhất là gì?",
    "options": [
      "Thuật toán chọn request gần nhất để giảm seek time",
      "Cơ chế cache dữ liệu file trong RAM để giảm đọc đĩa",
      "Kỹ thuật tổ chức nhiều ổ đĩa thành hệ thống lưu trữ logic",
      "Công cụ sao lưu định kỳ để phục hồi dữ liệu đã xóa nhầm"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. RAID là kỹ thuật tổ chức nhiều ổ đĩa thành hệ thống lưu trữ logic."
  },
  {
    "id": 164,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "RAID 0 có đặc điểm nào?",
    "options": [
      "Dùng mirroring để sao chép dữ liệu giống nhau trên nhiều ổ",
      "Dùng striping để chia dữ liệu nhưng không có dự phòng",
      "Dùng parity phân tán để chịu lỗi khi một ổ bị hỏng",
      "Dùng bản backup ngoài hệ thống để phục hồi dữ liệu"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. RAID 0 dùng striping để tăng tốc nhưng không có dự phòng."
  },
  {
    "id": 165,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "RAID 1 phù hợp nhất với nhu cầu nào?",
    "options": [
      "Tăng dung lượng hữu dụng tối đa và chấp nhận mất dự phòng",
      "Cân bằng dung lượng với chịu lỗi bằng parity phân tán",
      "Tối ưu head movement trong các thuật toán định thời đĩa",
      "Tăng an toàn dữ liệu bằng cách nhân bản trên nhiều ổ"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. RAID 1 dùng mirroring (nhân bản) giúp tăng an toàn dữ liệu."
  },
  {
    "id": 166,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Phát biểu nào phân biệt đúng RAID 0, RAID 1 và RAID 5?",
    "options": [
      "RAID 0 dùng striping, RAID 1 dùng mirroring, RAID 5 dùng parity phân tán",
      "RAID 0 dùng parity, RAID 1 dùng striping, RAID 5 không có dự phòng",
      "RAID 0 chịu lỗi tốt nhất, RAID 1 không dự phòng, RAID 5 chỉ tăng tốc",
      "RAID 0 dùng backup, RAID 1 dùng journaling, RAID 5 dùng disk scheduling"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. RAID 0: striping; RAID 1: mirroring; RAID 5: parity phân tán."
  },
  {
    "id": 167,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Loại ROM nào có thể lập trình được và có thể xóa bằng tia UV?",
    "options": [
      "PROM",
      "EPROM",
      "EEPROM",
      "FLASH"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. EPROM lập trình được và xóa bằng tia cực tím (UV)."
  },
  {
    "id": 168,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Đáp án nào dưới đây không phải là một loại tổ chức Cache?",
    "options": [
      "Direct Mapped (ánh xạ trực tiếp)",
      "Set-Associative (liên kết theo tập hợp)",
      "Fully Associative (liên kết đầy đủ)",
      "Block-Associative (liên kết theo khối)"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. 3 loại tổ chức Cache: Direct Mapped, Set-Associative, Fully Associative. Không có Block-Associative."
  },
  {
    "id": 169,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Loại nào sau đây không phải là chính sách thay thế Cache?",
    "options": [
      "FIFO (First In First Out)",
      "LIFO (Last In First Out)",
      "LRU (Least Recently Used)",
      "LFU (Least Frequently Used)"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. LIFO không phải là chính sách thay thế Cache thông dụng."
  },
  {
    "id": 170,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Mô hình Pipeline 10 tầng, để thực hiện 1000 lệnh cần bao nhiêu chu kỳ?",
    "options": [
      "1009",
      "1010",
      "1011",
      "10000"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Số chu kỳ = k + (n − 1) = 10 + (1000 − 1) = 1009 chu kỳ."
  },
  {
    "id": 171,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Nhân hệ điều hành có nhiệm vụ chính nào?",
    "options": [
      "Quản lý tài nguyên và điều phối các tiến trình",
      "Xử lý giao diện và các thao tác đồ họa",
      "Điều khiển kết nối và truyền dữ liệu mạng",
      "Lưu trữ dữ liệu và theo dõi thiết bị ngoại vi"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Nhân (Kernel) có nhiệm vụ quản lý tài nguyên và điều phối tiến trình."
  },
  {
    "id": 172,
    "topic": "os",
    "topicName": "HĐH, Ngắt, Tiến trình & Deadlock",
    "q": "Điều gì xảy ra khi chương trình thực hiện lời gọi hệ thống?",
    "options": [
      "CPU tăng tốc độ xung nhịp để hoàn tất thao tác",
      "CPU chuyển sang chế độ nhân để xử lý yêu cầu",
      "Nhân hệ điều hành tắt tạm thời bộ lập lịch tiến trình",
      "Bộ nhớ giải phóng toàn bộ dữ liệu không cần thiết"
    ],
    "answer": 1,
    "explain": "Đáp án đúng: B. Khi gọi system call, CPU chuyển từ user mode sang kernel mode (chế độ nhân)."
  },
  {
    "id": 173,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Một tiến trình chạy trên hệ thống 32-bit. Hãy cho biết giá trị MAX trong không gian địa chỉ logic của tiến trình là bao nhiêu?",
    "options": [
      "2³²",
      "2³² + 1",
      "2³² - 1",
      "32 × 2¹⁰"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Hệ 32-bit đánh địa chỉ từ 0 đến 232 − 1."
  },
  {
    "id": 174,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Một hệ thống có không gian địa chỉ logic là 16-bit, kích thước trang là 4KB. Bảng trang của tiến trình như sau: PTE[0] → Frame 5, PTE[1] → Frame 9, PTE[2] → Frame 2, PTE[3] → Frame 7. Địa chỉ vật lý của địa chỉ logic 0x3A70 là bao nhiêu?",
    "options": [
      "0x97A7",
      "0x37A7",
      "0x7A70",
      "0x737A"
    ],
    "answer": 2,
    "explain": "Đáp án đúng: C. Page size 4KB = 12 bit offset (3 số Hexa cuối). Tách 0x3A70 → p = 3, d = A70. Tra PTE[3] → Frame 7 ⇒ Địa chỉ vật lý = 0x7A70."
  },
  {
    "id": 175,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Giả sử bạn mở file report.docx để chỉnh sửa nội dung sau đó tắt đi. Hệ thống tập tin sẽ KHÔNG cập nhật metadata nào của file?",
    "options": [
      "File Type",
      "File Size",
      "Accessed Time",
      "Modified Time"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Mở chỉnh sửa ﬁle không làm thay đổi File Type (loại tệp)."
  },
  {
    "id": 176,
    "topic": "mem",
    "topicName": "Quản lý Bộ nhớ & Phân trang",
    "q": "Thuật toán nào sau đây KHÔNG ph ải là thuật toán cấp phát của kỹ thuật phân vùng tĩnh?",
    "options": [
      "First Fit",
      "Best Fit",
      "Worst Fit",
      "Next Fit"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Theo đáp án tài liệu gốc: Next Fit không thuộc phân vùng tĩnh (First, Best, Worst Fit)."
  },
  {
    "id": 178,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Mức RAID nào kết hợp cả nhân đôi dữ liệu và trải đều dữ liệu để vừa đảm bảo hiệu năng vừa có khả năng chịu lỗi cao?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 5",
      "RAID 10"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. (Tài liệu gốc nhảy từ câu 176 sang 178) RAID 10 kết hợp nhân đôi (RAID 1) và trải dữ liệu (RAID 0)."
  },
  {
    "id": 179,
    "topic": "arch",
    "topicName": "Kiến trúc Máy tính & CPU/Pipeline",
    "q": "Vị trí của toán hạng trong lệnh KHÔNG thể nằm ở đâu?",
    "options": [
      "Thanh ghi",
      "Bộ nhớ",
      "Cache",
      "Trực tiếp trong lệnh"
    ],
    "answer": 3,
    "explain": "Đáp án đúng: D. Đáp án trong tài liệu gốc là D."
  },
  {
    "id": 180,
    "topic": "fsio",
    "topicName": "Hệ thống Tệp, I/O, Đĩa & RAID",
    "q": "Transfer time trong đĩa HDD phụ thuộc trực tiếp vào yếu tố nào?",
    "options": [
      "Kích thước dữ liệu và tốc độ truyền của thiết bị",
      "Số lượng process đang nằm trong Ready Queue",
      "Số lượng file đang mở bởi tiến trình người dùng",
      "Vị trí hiện tại của con trỏ đọc trong ring buffer"
    ],
    "answer": 0,
    "explain": "Đáp án đúng: A. Transfer time trên HDD phụ thuộc trực tiếp vào kích thước dữ liệu và tốc độ truyền của thiết bị."
  }
];

// ==================== BỘ CÔNG THỨC, BÀI TẬP VÍ DỤ & TỰ LUẬN ====================
const FORMULA_AND_ESSAY_DATA = [
  {
    "id": 1,
    "shortTitle": "1. Dạng 1: Lập lịch CPU",
    "title": "Dạng 1: Lập lịch CPU (SRTF, Priority Preemptive, Round Robin)",
    "sections": [
      {
        "heading": "1.1. Bộ công thức bắt buộc & Quy trình 3 bước",
        "intro": "TAT = CT (FT) − AT  |  WT = TAT − BT  |  Avg = Tổng / Số tiến trình",
        "bullets": [
          {
            "key": "Bước 1 – Lập bảng lịch trình:",
            "text": "Theo dõi từng mốc thời gian t khi có tiến trình mới đến (AT) hoặc tiến trình cũ chạy xong / hết lượng tử q. Ghi rõ số thời gian còn lại (BT còn lại) trong ngoặc."
          },
          {
            "key": "Bước 2 – Vẽ biểu đồ Gantt:",
            "text": "Gộp các khoảng thời gian một tiến trình chạy liên tục thành 1 ô duy nhất. Chỉ kẻ vạch khi đổi tiến trình."
          },
          {
            "key": "Bước 3 – Điền bảng kết quả:",
            "text": "Lấy mốc kết thúc cuối cùng của mỗi tiến trình trên Gantt làm CT (FT), sau đó tính lần lượt TAT = CT − AT, rồi WT = TAT − BT và trung bình."
          },
          {
            "key": "SRTF (Preemptive):",
            "text": "Tại mọi thời điểm, chọn tiến trình có BT còn lại nhỏ nhất. Tiến trình mới đến ngắn hơn sẽ cướp CPU ngay. Nhớ trừ thời gian đã chạy trước khi so sánh."
          },
          {
            "key": "Priority Preemptive:",
            "text": "Chọn tiến trình có độ ưu tiên cao nhất (thường số nhỏ = ưu tiên cao). Bằng nhau thì ưu tiên đến trước. Tiến trình mới có số Priority nhỏ hơn sẽ cướp CPU ngay."
          },
          {
            "key": "Round Robin (RR):",
            "text": "Chạy vòng tròn mỗi lượt tối đa q. Bẫy thường gặp: \"Sự kiện bên trong ưu tiên hơn bên ngoài\" → hết q vào hàng đợi trước tiến trình mới đến cùng mốc."
          },
          {
            "key": "Mẹo kiểm tra nhanh:",
            "text": "Mốc cuối cùng của biểu đồ Gantt luôn bằng tổng cột BT (nếu CPU không bị rảnh). Mọi giá trị WT ≥ 0; nếu ra số âm là bạn đã lấy nhầm mốc CT/FT."
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "shortTitle": "2. Dạng 2: Thuật toán Banker",
    "title": "Dạng 2: Thuật toán Banker (Tránh bế tắc Deadlock)",
    "sections": [
      {
        "heading": "2.1. Công thức & Các bước kiểm tra an toàn",
        "intro": "Need = Max − Allocation  |  Available = Total − Tổng Allocation",
        "bullets": [
          {
            "key": "Câu a – Tính Need & Available:",
            "text": "Lấy từng phần tử hàng của Max trừ Allocation. Nếu đề chưa cho Available, cộng dọc từng cột Allocation rồi lấy Total trừ đi."
          },
          {
            "key": "Câu b & c – Kiểm tra an toàn:",
            "text": "Khởi tạo Work = Available, Finish[i] = False. Tìm Pi chưa xong thỏa Need[i] ≤ Work (so sánh từng thành phần). Nếu thỏa: Work = Work + Allocation[i], Finish[i] = True, ghi Pi vào chuỗi an toàn. Lặp đến khi tất cả đều True (kết thúc với Work = Total)."
          },
          {
            "key": "Câu d – Xét yêu cầu Request[i] mới:",
            "text": "Kiểm tra 2 điều kiện: (1) Request[i] ≤ Need[i] và (2) Request[i] ≤ Available. Sai 1 trong 2 → từ chối ngay."
          },
          {
            "key": "Giả định cấp phát & kiểm tra lại:",
            "text": "Available' = Available − Req; Alloc[i]' = Alloc[i] + Req; Need[i]' = Need[i] − Req. Chạy lại kiểm tra an toàn: tìm được chuỗi an toàn → Đáp ứng ngay; không → Từ chối (chờ)."
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "shortTitle": "3. Dạng 3: Thay thế trang",
    "title": "Dạng 3: Thuật toán Thay thế trang (FIFO, LRU, OPT)",
    "sections": [
      {
        "heading": "3.1. Công thức & Cách nhìn nhanh trên bảng",
        "intro": "Hit Ratio = (Hit / Tổng) × 100%  |  Fault Rate = (Fault / Tổng) × 100%",
        "bullets": [
          {
            "key": "FIFO (First-In First-Out):",
            "text": "Trang nạp vào sớm nhất (nằm lâu nhất) sẽ bị thay thế. Không quan tâm nó có được Hit lại hay không; cứ theo đúng thứ tự vòng tròn khung nạp."
          },
          {
            "key": "LRU (Least Recently Used):",
            "text": "Trang lâu rồi chưa được sử dụng nhất sẽ bị thay thế. Nhìn ngược sang TRÁI chuỗi tham chiếu; trang nào xuất hiện xa nhất thì đuổi."
          },
          {
            "key": "OPT (Optimal):",
            "text": "Trang lâu nhất mới được dùng lại trong tương lai sẽ bị thay. Nhìn về phía bên PHẢI chuỗi; trang nào không bao giờ dùng nữa hoặc xuất hiện xa nhất thì đuổi."
          },
          {
            "key": "Mẹo kiểm tra:",
            "text": "Luôn cộng lại: Page Hit + Page Fault = Tổng số phần tử của dãy tham chiếu ban đầu."
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "shortTitle": "4. Dạng 4: Cấp phát liên tục",
    "title": "Dạng 4: Cấp phát Bộ nhớ liên tục (First-fit, Best-fit)",
    "sections": [
      {
        "heading": "4.1. Nguyên lý & Tiêu chí so sánh thường hỏi",
        "bullets": [
          {
            "key": "First-fit:",
            "text": "Duyệt các vùng trống từ đầu danh sách, gặp vùng trống đầu tiên đủ lớn (≥ kích thước tiến trình) thì cấp phát ngay và cập nhật phần còn dư."
          },
          {
            "key": "Best-fit:",
            "text": "Quét toàn bộ các vùng trống hiện có, chọn vùng trống nhỏ nhất nhưng vẫn đủ chứa tiến trình rồi cập nhật phần còn dư."
          },
          {
            "key": "Các ý so sánh thường hỏi:",
            "text": "Đếm số tiến trình cấp phát thành công, chỉ ra tiến trình bị từ chối (nếu có), tính tổng bộ nhớ trống còn lại và nhận xét về phân mảnh ngoài (tổng trống đủ nhưng không liên tục)."
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "shortTitle": "5. Dạng 5: Phân trang & Phân đoạn",
    "title": "Dạng 5: Dịch địa chỉ Phân trang (Paging) & Phân đoạn (Segmentation)",
    "sections": [
      {
        "heading": "5.1. Phân trang nhanh (Page size = 4KB = 2¹² byte)",
        "bullets": [
          {
            "key": "Cách tách Hexa nhanh:",
            "text": "Offset d chiếm 12 bit = 3 ký tự Hexa cuối; Page number p chiếm các ký tự Hexa đầu."
          },
          {
            "key": "Ví dụ (0x28F0):",
            "text": "Tách p = 0x2, d = 0x8F0. Tra bảng trang: p = 2 → f = 8. Ghép [f | d] → ĐCVL = 0x88F0."
          }
        ]
      },
      {
        "heading": "5.2. Phân trang đầy đủ (Page size ≠ 4KB, ví dụ 1 KiB / 2 KiB)",
        "bullets": [
          {
            "key": "Bước 1 – Số trang cần dùng:",
            "text": "Số trang = làm tròn lên (Dung lượng tiến trình / Kích thước trang S). Cấp khung theo đúng thứ tự khung trống đề cho (thiếu khung → cấp phát thất bại)."
          },
          {
            "key": "Bước 2 – Đổi địa chỉ:",
            "text": "Đổi Hexa → thập phân (A). Tính p = A div S, d = A mod S. Tra bảng lấy khung f → ĐCVL = f × S + d rồi đổi ngược ra Hexa."
          },
          {
            "key": "Bước 3 – Phân mảnh nội & bộ nhớ trống:",
            "text": "Phân mảnh nội = (Số trang × S) − Dung lượng thực. Bộ nhớ trống = Số khung còn lại × S."
          }
        ]
      },
      {
        "heading": "5.3. Phân đoạn (Segmentation)",
        "bullets": [
          {
            "key": "Quy trình 2 bước:",
            "text": "Tách địa chỉ logic thành Segment (S) và Offset (d) (thường d = 12 bit = 3 ký tự Hexa cuối). Tra bảng lấy Base và Limit. Nếu d < Limit → Hợp lệ, tính ĐCVL = Base + d; ngược lại → lỗi tràn đoạn."
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "shortTitle": "6. Lời giải 11 bài Tự luận",
    "title": "Phần III: Đáp án chi tiết 11 bài Tự luận (Review CR 250)",
    "sections": [
      {
        "heading": "Câu 1 – 3: Lập lịch CPU",
        "bullets": [
          {
            "key": "Câu 1 – SRTF (P1..P5):",
            "text": "Gantt: |P1(0-2)|P2(2-7)|P3(7-8)|P4(8-9)|P3(9-11)|P1(11-17)|P5(17-21)|. Avg TAT = (17+5+7+1+8)/5 = 7.6 | Avg WT = (9+0+4+0+4)/5 = 3.4."
          },
          {
            "key": "Câu 2 – Priority Preemptive (P1..P4):",
            "text": "Gantt: |P1(0-1)|P2(1-5)|P1(5-12)|P4(12-17)|P3(17-26)|. Avg TAT = (12+4+24+14)/4 = 13.5 | Avg WT = (4+0+15+9)/4 = 7."
          },
          {
            "key": "Câu 3 – Round Robin (q = 4):",
            "text": "Gantt: |P1(0-8)|P2(8-12)|P3(12-16)|P4(16-19)|P2(19-20)|P3(20-22)|. Avg TAT = (8+16+14+9)/4 = 11.75 | Avg WT = (0+11+8+6)/4 = 6.25."
          }
        ]
      },
      {
        "heading": "Câu 4: Thuật toán Banker",
        "bullets": [
          {
            "key": "Ma trận Need:",
            "text": "P0=(3,2,3), P1=(3,2,1), P2=(3,3,2), P3=(4,3,3), P4=(6,3,3) với Available = (3,2,1)."
          },
          {
            "key": "Chuỗi an toàn:",
            "text": "Hệ thống AN TOÀN. Chuỗi an toàn tìm được: <P1, P2, P0, P3, P4> (Work cuối = 15,8,9)."
          },
          {
            "key": "Yêu cầu P2=(1,0,1):",
            "text": "Thỏa Need và Available nhưng sau tạm cấp phát Available' = (2,2,0), không tiến trình nào thỏa Need ≤ Work → KHÔNG ĐÁP ỨNG NGAY."
          }
        ]
      },
      {
        "heading": "Câu 5 – 7: Thay thế trang (15 tham chiếu, 3 khung)",
        "intro": "Dãy: 6, 2, 3, 1, 2, 4, 2, 5, 3, 2, 5, 1, 2, 3, 4",
        "bullets": [
          {
            "key": "Câu 5 – FIFO:",
            "text": "Page Fault = 11 (73.33%) | Page Hit = 4 (26.67%)."
          },
          {
            "key": "Câu 6 – LRU:",
            "text": "Page Fault = 10 (66.67%) | Page Hit = 5 (33.33%)."
          },
          {
            "key": "Câu 7 – OPT:",
            "text": "Page Fault = 8 (53.33%) | Page Hit = 7 (46.67%)."
          }
        ]
      },
      {
        "heading": "Câu 8 – 11: Bộ nhớ, Phân trang & Phân đoạn",
        "bullets": [
          {
            "key": "Câu 8 – First-fit vs Best-fit:",
            "text": "First-fit cấp phát được 6/6 tiến trình (dư 540KB); Best-fit chỉ được 5/6 (P6 bị từ chối dù tổng trống còn 770KB do phân mảnh ngoài)."
          },
          {
            "key": "Câu 9 – Phân trang 4KB (0x28F0):",
            "text": "p = 0x2, d = 0x8F0 → Page 2 ánh xạ Frame 8 → Địa chỉ vật lý = 0x88F0."
          },
          {
            "key": "Câu 10 – Phân đoạn (0x2A40):",
            "text": "Seg = 0x2, d = 0xA40 < Limit 0x0B00 (hợp lệ) → ĐCVL = Base 0x5000 + 0xA40 = 0x5A40."
          },
          {
            "key": "Câu 11 – Phân trang 2 KiB:",
            "text": "P1 (3 trang: 1,3,6), P2 (4 trang: 9,12,15,18), P3 thất bại (chỉ còn 2 khung 22,26 = 4.096B). P1: 0x115A → 0x315A | P2: 0x0A34 → 0x6234. Tổng phân mảnh nội = 2.036 byte."
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "shortTitle": "7. Câu hỏi ngắn (1–41)",
    "title": "Phần II: Tổng hợp đáp án Câu hỏi ngắn (Câu 1 – 41)",
    "sections": [
      {
        "heading": "7.1. Kiến trúc, Bus, CPU & Pipeline (Câu 1 – 10)",
        "bullets": [
          {
            "key": "Câu 1 (5 giai đoạn chu kỳ Bus):",
            "text": "Bus Request → Bus Grant → Address Transfer → Data Transfer → Bus Release."
          },
          {
            "key": "Câu 2 (Bus theo vai trò):",
            "text": "Address Bus (địa chỉ), Data Bus (dữ liệu), Control Bus (điều khiển)."
          },
          {
            "key": "Câu 3 (Bus theo vị trí/phạm vi):",
            "text": "Internal Bus (nội bộ), System Bus (hệ thống), Expansion Bus (mở rộng)."
          },
          {
            "key": "Câu 4 (Công thức AMAT):",
            "text": "AMAT = Hit Time + Miss Rate × Miss Penalty."
          },
          {
            "key": "Câu 5 (3 thành phần chính CPU):",
            "text": "CU (Control Unit), ALU (Arithmetic Logic Unit), Register (Thanh ghi)."
          },
          {
            "key": "Câu 6 (2 thành phần lệnh máy):",
            "text": "Opcode (Mã lệnh) và Operand (Toán hạng)."
          },
          {
            "key": "Câu 7 (Chu kỳ lệnh cơ bản):",
            "text": "FETCH → DECODE → EXECUTE → FETCH."
          },
          {
            "key": "Câu 8 (Pipeline 5 tầng):",
            "text": "IF, ID, EX, MEM, WB (Write Back)."
          },
          {
            "key": "Câu 9 (Speedup 300 lệnh, 5 tầng):",
            "text": "Speedup = (300 × 5) / (5 + 299) = 1500 / 304 ≈ 4.93."
          },
          {
            "key": "Câu 10 (3 xung đột Pipeline):",
            "text": "Data Hazard, Structural Hazard, Control Hazard."
          }
        ]
      },
      {
        "heading": "7.2. Hệ điều hành, Ngắt & Tiến trình (Câu 11 – 26)",
        "bullets": [
          {
            "key": "Câu 11 (2 loại Shell):",
            "text": "CLI (dòng lệnh) và GUI (đồ họa)."
          },
          {
            "key": "Câu 12 (4 vai trò chính HĐH):",
            "text": "Quản lý tài nguyên, cung cấp máy tính ảo, điều phối, bảo vệ hệ thống."
          },
          {
            "key": "Câu 13 (5 bước xử lý ngắt):",
            "text": "Nhận yêu cầu → Lưu ngữ cảnh → Tra vector tìm ISR → Thực thi ISR → Khôi phục ngữ cảnh."
          },
          {
            "key": "Câu 14 (2 loại ngắt theo nguồn):",
            "text": "Ngắt cứng (Hardware Interrupt) và Ngắt mềm (Software Interrupt)."
          },
          {
            "key": "Câu 15 (Maskable vs NMI):",
            "text": "Maskable có thể tạm vô hiệu hóa bằng lệnh CLI; NMI không thể vô hiệu hóa."
          },
          {
            "key": "Câu 16 (Program vs Process):",
            "text": "Program là tập lệnh tĩnh trên đĩa; Process là chương trình đang thực thi (động, có tài nguyên riêng)."
          },
          {
            "key": "Câu 17–19 (Giá trị trả về fork()):",
            "text": "Cha nhận PID con (17) | Con nhận 0 (18) | Thất bại trả về -1 (19)."
          },
          {
            "key": "Câu 20 (Tạo process trên Windows):",
            "text": "CreateProcess()."
          },
          {
            "key": "Câu 22 (Thread chia sẻ):",
            "text": "Code (Text), Data, Heap và tài nguyên mở của process."
          },
          {
            "key": "Câu 23 (5 trạng thái tiến trình):",
            "text": "New, Ready, Running, Waiting, Terminated."
          },
          {
            "key": "Câu 24 (RR khi quantum quá lớn):",
            "text": "Trở thành thuật toán FCFS."
          },
          {
            "key": "Câu 25 (4 điều kiện Deadlock):",
            "text": "Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait."
          },
          {
            "key": "Câu 26 (4 chiến lược Deadlock):",
            "text": "Prevention, Avoidance, Detection & Recovery, Ignore."
          }
        ]
      },
      {
        "heading": "7.3. Bộ nhớ, Tệp, I/O & Luyện tính nhanh (Câu 27 – 41)",
        "bullets": [
          {
            "key": "Câu 27 (Thuật toán phân vùng):",
            "text": "First Fit, Best Fit, Worst Fit, Next Fit."
          },
          {
            "key": "Câu 28 (Kích thước trang lũy thừa 2):",
            "text": "Vì địa chỉ biểu diễn nhị phân, giúp tách số hiệu trang và offset bằng bit nhanh, đơn giản."
          },
          {
            "key": "Câu 29 (HĐH 32-bit giới hạn 4GB):",
            "text": "Chỉ đánh địa chỉ tối đa 2³² byte = 4 GB."
          },
          {
            "key": "Câu 30 (Công thức EAT):",
            "text": "EAT = (1 − p) × MA + p × pF."
          },
          {
            "key": "Câu 31 (3 loại Page Fault):",
            "text": "Minor fault (nhẹ), Major fault (nặng), Invalid fault (không hợp lệ)."
          },
          {
            "key": "Câu 32 (Thrashing):",
            "text": "Hệ thống tốn quá nhiều thời gian hoán đổi trang giữa RAM và đĩa, hiệu suất giảm mạnh."
          },
          {
            "key": "Câu 33 (4 cấu trúc thư mục):",
            "text": "Single-level, Two-level, Tree-structured, Acyclic graph."
          },
          {
            "key": "Câu 34 (Quản lý không gian trống):",
            "text": "Bit map và Linked List."
          },
          {
            "key": "Câu 35 (File tối đa - block 4KB, ptr 4B):",
            "text": "(4096 / 4) × 4KB = 1024 × 4KB = 4 MB."
          },
          {
            "key": "Câu 36 (I/O & Thành phần HĐH):",
            "text": "3 phương pháp I/O: PIO, Interrupt-driven I/O, DMA. Thành phần HĐH: Kernel, Shell, các lớp quản lý, UI."
          },
          {
            "key": "Câu 37 (Phân trang 0x0A53, 4KB):",
            "text": "p = 0, d = 0xA53 → PTE[0]=3 ⇒ ĐCVL = 0x3A53."
          },
          {
            "key": "Câu 38 (Phân đoạn 0x1500):",
            "text": "S=1, d=0x500 < Limit 0x0600 (hợp lệ) → ĐCVL = 0x2000 + 0x500 = 0x2500."
          },
          {
            "key": "Câu 39 (Tiêu chí lập lịch CPU):",
            "text": "Người dùng: RT, WT, TAT. Hệ thống: CPU utilization, Throughput, công bằng, tránh starvation."
          },
          {
            "key": "Câu 40 (Hard Link vs Symbolic Link):",
            "text": "Hard Link: cùng inode, xóa gốc vẫn dùng, không vượt phân vùng. Symbolic Link: khác inode, trỏ đường dẫn, xóa gốc hỏng link, vượt phân vùng."
          },
          {
            "key": "Câu 41 (Tính AMAT):",
            "text": "AMAT = 1 + (1 − 0.95) × 60 = 4 ns."
          }
        ]
      }
    ]
  }
];
