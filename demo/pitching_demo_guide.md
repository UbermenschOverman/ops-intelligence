# 🎬 Bộ Tài Liệu Pitching & Video Demo — Ops Intelligence

Bản tài liệu này hướng dẫn chi tiết kịch bản pitching (Pitch Script), các bước thao tác demo trực quan và video ghi hình demo thực tế hệ thống **Ops Intelligence Dashboard**.

---

## 📽️ Video Demo Ghi Hình Trực Tiếp

Dưới đây là video hoạt ảnh ghi lại toàn bộ luồng thao tác trên hệ thống Ops Intelligence Dashboard (Tổng quan KPI -> Giám sát cửa hàng -> Cảnh báo bất thường -> Đề xuất thông minh -> Báo cáo ban giám đốc):

![Ops Intelligence Pitch Demo Video](file:///C:/Users/ADMIN/.gemini/antigravity-ide/brain/403bdd73-e949-4df9-b7e9-56b876255464/ops_intelligence_pitch_demo_1787913572156.webp)

---

## ⚡ Hướng Dẫn Chạy Demo Trực Tiếp Trên Máy (Local Pitch)

Hệ thống đã được bật sẵn cả Backend và Frontend trên máy của bạn:

* **Frontend Dashboard**: [http://localhost:5173/](http://localhost:5173/)
* **Backend REST API**: [http://localhost:8000/api/v1](http://localhost:8000/api/v1)
* **Swagger API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

> [!TIP]
> Nếu cần khởi chạy lại toàn bộ hệ thống bằng 1 câu lệnh duy nhất, mở PowerShell tại thư mục `Desktop\ops-intelligence` và chạy:
> ```powershell
> .\run.ps1 -Mode dev
> ```

---

## 🎙️ Kịch Bản Thuyết Trình Pitching (2 - 3 Phút)

### 🔴 Scene 1: Nỗi Đau Thị Trường & Đặt Vấn Đề (0:00 - 0:30)
* **Màn hình**: Trang chủ **Dashboard** (`http://localhost:5173/`)
* **Hành động**: Trỏ chuột vào 4 thẻ KPI tổng quan (**Total Revenue $642K**, **Labor Cost 31%**, **Inventory Waste 3.16%**, **Customer Traffic 37K**).
* **Lời thoại**:
  > *"Kính chào các nhà đầu tư/ban giám đốc. Khi quản lý chuỗi từ 10 đến 50 cửa hàng F&B hoặc Retail, thách thức lớn nhất của các nhà quản lý là sự bất cân sóng dữ liệu. Doanh thu sụt giảm hay chi phí nhân công bùng nổ thường chỉ được phát hiện sau 1-2 tuần khi báo cáo tài chính hoàn tất — lúc đó rủi ro thất thoát đã xảy ra."*

### 🟡 Scene 2: Giám Sát Sức Khỏe Cửa Hàng Thời Gian Thực (0:30 - 1:15)
* **Màn hình**: Chuyển sang mục **Stores**
* **Hành động**: Tìm kiếm hoặc lọc theo trạng thái (`Critical` / `Warning`), chỉ vào cửa hàng **Houston Galleria** (doanh thu giảm -18.5%) và **Dallas Uptown** (chi phí nhân công vượt ngưỡng 35%).
* **Lời thoại**:
  > *"Ops Intelligence ra đời để giải quyết bài toán đó. Hệ thống liên tục tổng hợp dữ liệu từ các máy POS (như Toast, Micros) và tự động phân loại sức khỏe từng chi nhánh thành Healthy, Warning và Critical. Nhà quản lý không cần đọc hàng ngàn dòng Excel thô mà thấy ngay những điểm nóng cần can thiệp."*

### 🔵 Scene 3: Cảnh Báo Bất Thường AI & Đề Xuất Hành Động (1:15 - 2:00)
* **Màn hình**: Chuyển sang tab **Insights**
* **Hành động**: Nhấn nút **Execute Action** trên đề xuất *"Reduce weekday staffing by 2 shifts"* của chi nhánh Dallas Uptown. Trạng thái lập tức đổi sang `Completed`.
* **Lời thoại**:
  > *"Điểm khác biệt của Ops Intelligence nằm ở khả năng gợi ý hành động cụ thể (Actionable Insights). Khi phát hiện Dallas Uptown có chi phí nhân công vọt lên 35%, hệ thống đề xuất ngay giải pháp: giảm 2 ca trực chiều thứ 4. Chỉ với 1-click 'Execute Action', quản lý đã tối ưu ngay lập tức chi phí vận hành."*

### 🟢 Scene 4: Báo Cáo Ban Giám Đốc & Khả Năng Tích Hợp (2:00 - 2:30)
* **Màn hình**: Chuyển sang tab **Reports** & cuộn xuống phần Executive Summary.
* **Hành động**: Cuộn xem biểu đồ tăng trưởng và bản tóm tắt Weekly Executive Summary.
* **Lời thoại**:
  > *"Vào cuối tuần, ban giám đốc sẽ nhận được Báo cáo Tổng hợp tự động với đầy đủ biểu đồ xu hướng và phân tích rủi ro. Hệ thống sẵn sàng tích hợp với pipeline ETL thô (BWB) để lấy dữ liệu tự động từ các nền tảng bán hàng hiện có. Cảm ơn quý vị đã lắng nghe!"*

---

## 🛠️ Mẹo Nâng Cao Khi Quay Video Bằng Công Cụ Ngoài

Nếu bạn muốn tự quay thêm video kèm giọng nói (Voiceover) của bản thân:
1. **Phần mềm quay khuyên dùng**: OBS Studio (Miễn phí) hoặc Windows Game Bar (`Win + Alt + R`).
2. **Thiết lập trình duyệt**: Mở Chrome ở chế độ toàn màn hình (`F11`), zoom 100%.
3. **Màu sắc giao diện**: Nhấp toggle Dark/Light mode trên header để hiển thị thiết kế UI hiện đại, chuẩn chỉnh.
