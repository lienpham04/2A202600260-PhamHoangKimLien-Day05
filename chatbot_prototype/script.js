document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('chatContainer');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    // Tự động cuộn xuống dưới cùng
    const scrollToBottom = () => {
        chatContainer.scrollTo({
            top: chatContainer.scrollHeight,
            behavior: 'smooth'
        });
    };

    // Lấy thời gian hiện tại
    const getCurrentTime = () => {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; 
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + minutes + ' ' + ampm;
    };

    // Thêm tin nhắn vào khung chat
    const addMessage = (text, type) => {
        const messageWrapper = document.createElement('div');
        messageWrapper.className = `message-wrapper ${type}`;
        
        let avatarHtml = '';
        if (type === 'receiver') {
            avatarHtml = `
                <div class="avatar">
                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/robot-4416047-3679803.png?f=webp" alt="NEO Avatar">
                </div>
            `;
        }

        messageWrapper.innerHTML = `
            ${avatarHtml}
            <div class="message">
                <p>${text}</p>
                <span class="time">${getCurrentTime()}</span>
            </div>
        `;
        
        chatContainer.appendChild(messageWrapper);
        scrollToBottom();
    };

    // Hiển thị trạng thái đang soạn tin (typing)
    const showTyping = () => {
        const wrapper = document.createElement('div');
        wrapper.className = 'message-wrapper receiver';
        wrapper.id = 'typingIndicator';
        
        wrapper.innerHTML = `
            <div class="avatar">
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/robot-4416047-3679803.png?f=webp" alt="NEO Avatar">
            </div>
            <div class="message">
                <div class="typing-indicator-wrapper">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(wrapper);
        scrollToBottom();
    };

    // Ẩn trạng thái đang soạn tin
    const removeTyping = () => {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    };

    // Xử lý gửi tin nhắn
    const handleSend = () => {
        const text = userInput.value.trim();
        if (!text) return;

        // Thêm tin nhắn của người dùng
        addMessage(text, 'sender');
        userInput.value = '';

        // Giả lập bot gõ chữ (thể hiện trải nghiệm người dùng, bỏ qua backend)
        setTimeout(() => {
            showTyping();
            
            // Giả lập sau một khoảng thời gian lấy dữ liệu (RAG/Vector DB background process)
            setTimeout(() => {
                removeTyping();
                const responses = [
                    "Cảm ơn bạn đã đặt câu hỏi. Theo hệ thống ghi nhận, thông tin này đã được xử lý.",
                    "Tôi hiểu vấn đề của bạn. Để tôi hỗ trợ bạn ngay lập tức.",
                    "Xin lỗi, tôi chưa hiểu rõ chi tiết. Bạn có thể diễn giải thêm một chút không?",
                    "Dữ liệu của hệ thống cho thấy mọi thứ vẫn đang hoạt động tốt. Bạn cần trợ giúp thêm gì không?",
                    "Cảm ơn phản hồi của bạn! Nó sẽ giúp ích rất nhiều cho việc cải thiện dữ liệu của tôi qua thời gian. 😊"
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomResponse, 'receiver');
            }, 1500 + Math.random() * 1500); // Đợi từ 1.5s - 3.0s
            
        }, 400); // 0.4s độ trễ trước khi hiện typing
    };

    // Lắng nghe sự kiện
    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });

    // Focus vào ô input khi load
    userInput.focus();
});
