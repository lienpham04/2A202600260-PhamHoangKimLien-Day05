### 1. Hallucination
* **Lỗi là gì:** Chatbot khẳng định sai về quy định, phí dịch vụ hoặc lãi suất (do dữ liệu cũ hoặc AI tự "sáng tạo").
* **Hậu quả:** Khách hàng khiếu nại vì bị mất phí oan hoặc thực hiện sai giao dịch; ngân hàng mất uy tín.
* **Xử lý:** Kết nối chatbot với cơ sở dữ liệu nghiệp vụ chuẩn (RAG) và cập nhật thông tin thời gian thực.

---

### 2. Lỗi Vô cảm trước tình huống khẩn cấp
* **Lỗi là gì:** Trả lời máy móc, dài dòng khi khách hàng đang báo mất thẻ, bị lừa đảo hoặc mất tiền.
* **Hậu quả:** Gây chậm trễ trong việc ngăn chặn rủi ro, khiến khách hàng cực kỳ phẫn nộ và hoảng loạn.
* **Xử lý:** Thiết lập bộ nhận diện từ khóa khẩn cấp để kích hoạt ngay nút "Khóa thẻ nhanh" hoặc chuyển thẳng cho nhân viên.

---

### 3. Lỗi "Vòng lặp"
* **Lỗi là gì:** Chatbot không hiểu câu hỏi nhưng không cho khách hàng gặp nhân viên, cứ lặp đi lặp lại các câu trả lời mẫu.
* **Hậu quả:** Khách hàng cảm thấy bị "giam cầm" trong hệ thống tự động, dẫn đến bỏ sử dụng dịch vụ.
* **Xử lý:** Luôn có nút "Gặp tư vấn viên" và tự động chuyển máy nếu chatbot thất bại quá 2 lần.

---

### 4. Lỗi Không hiểu ngôn ngữ thực tế
* **Lỗi là gì:** Không nhận diện được yêu cầu khi khách hàng dùng từ địa phương, viết tắt (như "ck", "stk") hoặc sai chính tả.
* **Hậu quả:** Chỉ hỗ trợ được một nhóm khách hàng nhỏ, tạo rào cản với người dùng phổ thông hoặc người lớn tuổi.
* **Xử lý:** Huấn luyện AI bằng dữ liệu hội thoại thực tế, bao gồm cả tiếng lóng và các lỗi chính tả thường gặp.

---

### 5. Data Leakage (Rò rỉ dữ liệu)
* **Lỗi là gì:** Hiển thị nhầm thông tin giao dịch hoặc số dư của người này cho người khác do lỗi quản lý phiên làm việc.
* **Hậu quả:** Vi phạm nghiêm trọng luật bảo mật, ngân hàng đối mặt với án phạt pháp lý và mất lòng tin tuyệt đối.
* **Xử lý:** Mã hóa dữ liệu nghiêm ngặt, tự động xóa lịch sử phiên làm việc ngay khi kết thúc hoặc sau vài phút chờ.