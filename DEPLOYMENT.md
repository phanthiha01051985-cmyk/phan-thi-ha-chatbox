# Hướng dẫn Deploy lên Firebase Hosting

## Cấu hình đã thiết lập

Dự án này đã được cấu hình để hoạt động cho cả môi trường dev và production:

### Development (localhost)
- React Router: `basename = "/"`
- Chạy `npm run dev` → Truy cập `http://localhost:5173/`

### Production (Firebase Hosting)
- Vite Config: `base: '/chatbot/'` - Base path cho assets
- React Router: `basename = "/chatbot"` (tự động khi build production)
- Redirects: File `_redirects` xử lý SPA routing

**Cơ chế hoạt động:**
```javascript
const basename = import.meta.env.MODE === 'production' ? '/chatbot' : '/';
```
- Khi `npm run dev`: MODE = 'development' → basename = '/'
- Khi `npm run build`: MODE = 'production' → basename = '/chatbot'

## Các bước deploy

### 1. Build dự án

```bash
npm run build
```

File output sẽ ở trong thư mục `dist/index.html`

### 2. Upload lên Firebase Hosting

Có 2 cách:

#### Cách 1: Thủ công qua Firebase Console

1. Truy cập [Firebase Console](https://console.firebase.google.com)
2. Chọn project của bạn
3. Vào Hosting → Files
4. Tạo thư mục `/chatbot` nếu chưa có
5. Upload file `dist/index.html` vào thư mục `/chatbot/`
6. Truy cập: `https://tranthikimthoa.com/chatbot`

#### Cách 2: Sử dụng Firebase CLI

```bash
# Cài đặt Firebase CLI (nếu chưa có)
npm install -g firebase-tools

# Đăng nhập
firebase login

# Khởi tạo project (chỉ lần đầu)
firebase init hosting

# Deploy
firebase deploy --only hosting
```

### 3. Cấu hình Firebase Hosting (firebase.json)

Nếu sử dụng Firebase CLI, tạo file `firebase.json`:

```json
{
  "hosting": {
    "public": "dist",
    "rewrites": [
      {
        "source": "/chatbot/**",
        "destination": "/chatbot/index.html"
      }
    ],
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ]
  }
}
```

## Routing trong ứng dụng

Với cấu hình hiện tại, các routes sẽ là:

- Dashboard: `https://tranthikimthoa.com/chatbot/`
- Tạo robot: `https://tranthikimthoa.com/chatbot/create`
- Chỉnh sửa: `https://tranthikimthoa.com/chatbot/edit/:id`
- Chơi: `https://tranthikimthoa.com/chatbot/play/:id`

## Lưu ý

1. **Single File Build**: Dự án sử dụng `vite-plugin-singlefile` để build toàn bộ app vào 1 file HTML duy nhất
2. **Firebase Database**: Đảm bảo Firebase config trong `.env` hoặc code đã đúng
3. **API Keys**: Kiểm tra Gemini API keys đã được cấu hình trong `VITE_GEMINI_API_KEY`

## Troubleshooting

### Vấn đề: Chỉ hiện footer, không có nội dung

**Nguyên nhân**: Router basename không khớp với URL path

**Giải pháp**: Đã fix bằng cách thêm `basename="/chatbot"` vào Router

### Vấn đề: 404 khi refresh trang

**Nguyên nhân**: Server không biết cách xử lý SPA routing

**Giải pháp**: Đã thêm `_redirects` file và cấu hình rewrite trong firebase.json
