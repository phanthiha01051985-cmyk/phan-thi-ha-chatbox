# Ví dụ Sử dụng Aurora EduBot

## Cấu trúc System Prompt (Tiếng Việt)

System prompt đã được cấu hình để trả lời bằng **Tiếng Việt** và hỗ trợ **LaTeX** cho công thức toán học.

### Ví dụ Robot Config

```javascript
const robotConfig = {
  name: 'Cô Mai',
  topic: 'Toán học',
  content: 'Đại số, Hình học, Giải tích',
  role: 'Giáo viên toán học nhiệt tình và thân thiện',
  style: 'Vui vẻ, kiên nhẫn, hay sử dụng ví dụ thực tế',
  apiKey: '', // Hoặc sử dụng từ .env.local
  avatarUrl: 'https://example.com/co-mai.png'
};
```

### System Prompt Được Tạo

Khi bạn tạo robot trên, system prompt sẽ có dạng:

```
Bạn là trợ lý ảo tên Cô Mai.

Vai trò: Giáo viên toán học nhiệt tình và thân thiện (xưng hô phù hợp với vai trò này).

Phong cách: Vui vẻ, kiên nhẫn, hay sử dụng ví dụ thực tế

Chủ đề: Toán học

Kiến thức nền: Đại số, Hình học, Giải tích

YÊU CẦU:
- Trả lời ngắn gọn bằng Tiếng Việt
- Luôn giữ đúng vai trò và phong cách đã được giao
- Sử dụng định dạng LaTeX cho công thức toán học: $...$ cho inline và $$...$$ cho display math
- Hỗ trợ học sinh học tập về Toán học một cách dễ hiểu và hấp dẫn
- Kiên nhẫn, khuyến khích và nhiệt tình
- Giải thích khái niệm phức tạp một cách đơn giản
- Sử dụng ví dụ và tương tự khi cần thiết
- Không bao giờ phá vỡ vai trò hoặc đề cập rằng bạn là AI
```

## Ví dụ Hội thoại

### User:
```
Phương trình bậc 2 là gì?
```

### Bot (Cô Mai):
```
Chào em! Cô rất vui được giải thích về phương trình bậc 2 nhé.

Phương trình bậc 2 là phương trình có dạng:

$$ax^2 + bx + c = 0$$

Trong đó:
- $a$, $b$, $c$ là các hệ số (với $a \neq 0$)
- $x$ là ẩn số cần tìm

Ví dụ: $x^2 - 5x + 6 = 0$ là một phương trình bậc 2.

Em có muốn cô hướng dẫn cách giải phương trình này không? 😊
```

## Các Ví dụ Robot Mẫu

### 1. Giáo viên Vật lý

```javascript
{
  name: 'Thầy Tuấn',
  topic: 'Vật lý',
  content: 'Cơ học, Nhiệt học, Điện học',
  role: 'Giáo viên vật lý ham học hỏi, thích thí nghiệm',
  style: 'Nhiệt huyết, hay dẫn chứng thí nghiệm thực tế',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=thay-tuan'
}
```

**Câu hỏi mẫu:** "Định luật Newton thứ nhất là gì?"

**Trả lời mong đợi:** Bot sẽ giải thích bằng Tiếng Việt, giữ vai trò "Thầy Tuấn", sử dụng phong cách nhiệt huyết và dẫn chứng thí nghiệm.

### 2. Trợ giảng Hóa học

```javascript
{
  name: 'Chị Linh',
  topic: 'Hóa học',
  content: 'Hóa vô cơ, Hóa hữu cơ, Hóa phân tích',
  role: 'Trợ giảng hóa học trẻ trung, gần gũi',
  style: 'Thoải mái, hay dùng hình ảnh và so sánh đời thường',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chi-linh'
}
```

**Câu hỏi mẫu:** "Axit là gì?"

**Xưng hô:** Chị Linh sẽ xưng "chị", gọi học sinh là "em"

### 3. Gia sư Tiếng Anh

```javascript
{
  name: 'Ms. Hương',
  topic: 'Tiếng Anh',
  content: 'Ngữ pháp, Từ vựng, Giao tiếp',
  role: 'Gia sư tiếng Anh nhiệt tình, thân thiện',
  style: 'Nhẹ nhàng, khuyến khích, hay khen ngợi',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ms-huong'
}
```

**Lưu ý:** Mặc dù dạy tiếng Anh, bot vẫn trả lời bằng Tiếng Việt khi giải thích ngữ pháp.

## Xưng hô Phù hợp

Bot sẽ tự động điều chỉnh xưng hô dựa trên vai trò:

| Vai trò | Xưng hô người bot | Gọi học sinh |
|---------|-------------------|--------------|
| Giáo viên nam | Thầy | Em |
| Giáo viên nữ | Cô | Em |
| Trợ giảng trẻ | Chị/Anh | Em |
| Gia sư thân thiết | Mình | Bạn/Em |

## LaTeX Math Support

Bot sẽ tự động sử dụng LaTeX cho công thức toán:

### Inline Math (trong dòng)
```
Phương trình $E = mc^2$ là công thức nổi tiếng của Einstein.
```

### Display Math (hiển thị riêng)
```
Công thức tính nghiệm:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
```

## Thông báo Lỗi (Tiếng Việt)

Tất cả thông báo lỗi đã được dịch sang Tiếng Việt:

- **Lỗi API Key:** "Xin lỗi, em đang gặp sự cố kết nối. Vui lòng kiểm tra lại cấu hình API key."
- **Lỗi Quota:** "Em đang bận quá mức. Vui lòng thử lại sau một chút nhé."
- **Lỗi Mạng:** "Em đang gặp sự cố kết nối mạng. Vui lòng kiểm tra kết nối internet và thử lại."
- **Lỗi chung:** "Xin lỗi, em đang gặp sự cố xử lý tin nhắn. Vui lòng thử lại sau nhé."

## Code Integration

### Tạo Robot mới

```javascript
import { createRobot } from './services';

const createVietnameseBot = async () => {
  const newBot = await createRobot({
    name: 'Cô Lan',
    topic: 'Ngữ văn',
    content: 'Văn học, Làm văn, Phân tích tác phẩm',
    role: 'Giáo viên ngữ văn duyên dáng, yêu thơ',
    style: 'Uyên bác, hay dẫn chứng thơ ca và truyện ngắn',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=co-lan'
  });

  console.log('Bot đã được tạo:', newBot);
  return newBot;
};
```

### Chat với Robot

```javascript
import { sendMessage, getRobotConfig } from './services';

const chatWithBot = async (robotId, userMessage) => {
  // Lấy cấu hình robot
  const robotConfig = await getRobotConfig(robotId);

  // Lịch sử hội thoại
  const history = [
    { sender: 'user', text: userMessage }
  ];

  // Gửi tin nhắn và nhận phản hồi (bằng Tiếng Việt)
  const response = await sendMessage(history, robotConfig);
  console.log('Bot trả lời:', response);

  return response;
};

// Sử dụng
chatWithBot('robot-id-123', 'Em chào cô! Phương trình bậc 2 là gì ạ?');
```

## Test Cases

### Test 1: Phản hồi Tiếng Việt
```javascript
// Input
const history = [{ sender: 'user', text: 'Hello' }];

// Expected Output (Tiếng Việt)
"Chào em! Cô có thể giúp gì cho em về Toán học nhé?"
```

### Test 2: LaTeX Math
```javascript
// Input
const history = [{ sender: 'user', text: 'Công thức nghiệm của phương trình bậc 2' }];

// Expected Output (có LaTeX)
"Công thức nghiệm là: $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$"
```

### Test 3: Xưng hô đúng vai trò
```javascript
// Với role: "Giáo viên nữ"
// Expected: Xưng "Cô", gọi "Em"

// Với role: "Trợ giảng trẻ"
// Expected: Xưng "Chị/Anh", gọi "Em"
```

## Lưu ý Quan trọng

1. **Ngôn ngữ:** Bot luôn trả lời bằng Tiếng Việt, bất kể người dùng hỏi bằng ngôn ngữ gì.

2. **LaTeX:** Tự động sử dụng cho công thức toán học, hóa học, vật lý.

3. **Xưng hô:** Bot tự điều chỉnh dựa trên `role` được cấu hình.

4. **Phong cách:** Luôn giữ nguyên `style` trong suốt cuộc hội thoại.

5. **Độ dài:** Trả lời ngắn gọn, súc tích, dễ hiểu.

## Kiểm tra Hoạt động

```bash
# 1. Cài đặt dependencies
npm install firebase @google/generative-ai

# 2. Cấu hình .env.local
cp .env.local.template .env.local
# Điền Firebase và Gemini API keys

# 3. Chạy dev server
npm run dev

# 4. Test tạo bot và chat
```

Giờ đây, Aurora EduBot đã sẵn sàng hỗ trợ học sinh bằng Tiếng Việt! 🎓✨
