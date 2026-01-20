# Hệ thống Quản lý Quota API - Tài liệu Kỹ thuật

## Tổng quan

Đã triển khai hệ thống quản lý quota API với các tính năng:
1. **Luân phiên sử dụng các mô hình AI** khi hết quota
2. **Yêu cầu người dùng nhập API key cá nhân** khi tất cả mô hình chung đã hết quota
3. **Modal thân thiện** với link đến trang lấy API key miễn phí

## Các File Đã Tạo/Sửa Đổi

### 1. File Mới Tạo

#### `src/services/quotaManager.js`
Service quản lý quota với các chức năng chính:

- **Luân phiên mô hình**: Tự động chuyển sang mô hình tiếp theo khi gặp lỗi quota
  - `gemini-3-flash`
  - `gemini-2.5-flash`
  - `gemini-2.5-flash-lite`

- **Quản lý API key người dùng**:
  - `getUserApiKey()`: Lấy API key của người dùng từ localStorage
  - `saveUserApiKey(apiKey)`: Lưu API key của người dùng
  - `getApiKeyToUse(sharedKey)`: Ưu tiên dùng API key người dùng, sau đó mới dùng key chung

- **Phát hiện lỗi quota**:
  - `isQuotaError(error)`: Kiểm tra xem lỗi có phải là lỗi quota không
  - `handleQuotaError()`: Xử lý lỗi quota - luân phiên hoặc yêu cầu API key

#### `src/components/ApiKeyModal.jsx`
Modal component để yêu cầu người dùng nhập API key:

- **Giao diện đẹp mắt** với gradient và animation
- **Thông báo rõ ràng** về lý do cần API key
- **Link trực tiếp** đến https://aistudio.google.com/app/api-keys
- **Validation** API key trước khi lưu
- **Thông tin bảo mật**: API key chỉ lưu trên trình duyệt

### 2. File Đã Sửa Đổi

#### `src/services/geminiChatService.js`
Cập nhật hàm `sendMessage()`:

```javascript
// Tích hợp quota manager
const { getCurrentModel, getApiKeyToUse, isQuotaError, handleQuotaError } = await import('./quotaManager');

// Ưu tiên API key người dùng
const apiKey = getApiKeyToUse(sharedKey);

// Sử dụng mô hình hiện tại
const modelName = getCurrentModel();
const model = genAI.getGenerativeModel({ model: modelName });

// Xử lý lỗi quota
if (checkQuotaError(error)) {
  const { shouldShowModal, nextModel } = handleQuotaError();
  
  if (shouldShowModal) {
    // Hiện modal yêu cầu API key
    const quotaError = new Error('NEED_USER_API_KEY');
    quotaError.showModal = true;
    throw quotaError;
  } else if (nextModel) {
    // Thử lại với mô hình tiếp theo
    return await sendMessage(history, robotConfig);
  }
}
```

#### `src/pages/PlayBot.jsx`
Thêm tích hợp modal:

```javascript
// State cho modal
const [showApiKeyModal, setShowApiKeyModal] = useState(false);

// Handler submit API key
const handleApiKeySubmit = async (apiKey) => {
  // Test API key
  const testResult = await testGeminiConnection(apiKey);
  
  // Lưu API key
  saveUserApiKey(apiKey);
  
  // Thử lại tin nhắn cuối
  const response = await sendMessage(messages, robotConfig);
};

// Hiện modal khi cần
if (err.message === 'NEED_USER_API_KEY' || err.showModal) {
  setShowApiKeyModal(true);
}
```

#### `src/components/index.js`
Thêm export cho `ApiKeyModal`

#### `src/services/index.js`
Thêm export cho các hàm quota manager

## Luồng Hoạt Động

### Kịch bản 1: Sử dụng Bình Thường
1. Người dùng gửi tin nhắn
2. Hệ thống sử dụng mô hình đầu tiên (`gemini-3-flash`)
3. Nhận và hiển thị phản hồi

### Kịch bản 2: Hết Quota Mô Hình Đầu Tiên
1. Người dùng gửi tin nhắn
2. API trả về lỗi quota cho `gemini-3-flash`
3. Hệ thống tự động chuyển sang `gemini-2.5-flash`
4. Thử lại và nhận phản hồi
5. Console log: "Quota exceeded, retrying with next model: gemini-2.5-flash"

### Kịch bản 3: Hết Quota Tất Cả Mô Hình
1. Người dùng gửi tin nhắn
2. Đã thử hết cả 3 mô hình
3. Hệ thống hiện modal yêu cầu API key
4. Người dùng nhập API key
5. Hệ thống test API key
6. Lưu API key vào localStorage
7. Tự động thử lại tin nhắn với API key mới

### Kịch bản 4: Người Dùng Đã Có API Key
1. Người dùng đã nhập API key trước đó
2. Hệ thống ưu tiên sử dụng API key của người dùng
3. Không cần luân phiên mô hình
4. Không hiện modal

## Lưu Trữ Dữ Liệu

Tất cả dữ liệu được lưu trong `localStorage`:

- `quota_current_model_index`: Index của mô hình hiện tại (0-2)
- `user_gemini_api_key`: API key của người dùng
- `shared_key_exhausted`: Đánh dấu key chung đã hết quota
- `last_quota_error_timestamp`: Timestamp của lỗi quota cuối cùng

## Bảo Mật

- API key người dùng **chỉ lưu trên trình duyệt** (localStorage)
- Không gửi API key lên server
- Không chia sẻ với bất kỳ bên thứ ba nào
- Modal có thông báo rõ ràng về quyền riêng tư

## Testing

Để test hệ thống:

1. **Test luân phiên mô hình**: 
   - Sử dụng API key có quota thấp
   - Gửi nhiều tin nhắn cho đến khi hết quota
   - Kiểm tra console log để thấy việc chuyển mô hình

2. **Test modal API key**:
   - Xóa API key chung từ `.env.local`
   - Gửi tin nhắn
   - Modal sẽ xuất hiện ngay lập tức

3. **Test API key người dùng**:
   - Nhập API key hợp lệ vào modal
   - Kiểm tra localStorage để thấy key đã được lưu
   - Gửi tin nhắn mới - sẽ dùng API key của người dùng

## Hàm Tiện Ích

### Reset Quota Manager (cho testing)
```javascript
import { resetQuotaManager } from './services';

// Reset tất cả trạng thái quota
resetQuotaManager();
```

### Xóa API Key Người Dùng
```javascript
import { clearUserApiKey } from './services';

// Xóa API key người dùng
clearUserApiKey();
```

## Ghi Chú Kỹ Thuật

1. **Dynamic Import**: Sử dụng `await import()` để tránh circular dependency
2. **Recursive Retry**: Hàm `sendMessage` tự gọi lại khi cần thử mô hình mới
3. **Error Propagation**: Sử dụng custom error với property `showModal` để trigger modal
4. **Graceful Degradation**: Vẫn hiển thị thông báo lỗi thân thiện nếu không thể kết nối

## Link Tham Khảo

- Lấy API key miễn phí: https://aistudio.google.com/app/api-keys
- Google AI Studio Documentation: https://ai.google.dev/
