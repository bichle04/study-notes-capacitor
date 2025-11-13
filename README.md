# Study Notes App

Ứng dụng ghi chú học tập được xây dựng với React và Capacitor, cho phép lưu trữ ghi chú theo từng môn học.

## 🚀 Tính năng

- ✅ **Quản lý môn học**: 6 môn học cố định (Toán, Lý, Hóa, Anh, CNTT, Văn)
- ✅ **Ghi chú theo môn**: Mỗi môn học có ghi chú riêng biệt  
- ✅ **Lưu trữ local**: Sử dụng Capacitor Preferences để lưu dữ liệu
- ✅ **Responsive design**: Tối ưu cho cả desktop và mobile
- ✅ **Routing**: Điều hướng mượt mà giữa các màn hình
- ✅ **UI thân thiện**: Giao diện đơn giản, dễ sử dụng

## 🛠️ Công nghệ sử dụng

- **React 19**: Frontend framework
- **Capacitor 7**: Cross-platform native runtime
- **React Router DOM**: Client-side routing
- **Capacitor Preferences**: Local data storage
- **CSS3**: Responsive styling (không shadow/gradient)
- **Vite**: Build tool và dev server

## 📋 Cách chạy ứng dụng

### Development (Web)
```bash
npm install
npm run dev
```
Mở http://localhost:5173 để xem ứng dụng

### Build for production
```bash
npm run build
```

## 📱 Cấu trúc ứng dụng

### Màn hình chính (/)
- Hiển thị danh sách 6 môn học
- Mỗi card môn học hiển thị số lượng ghi chú hiện có
- Click vào môn học để chuyển đến màn hình ghi chú

### Màn hình ghi chú (/notes/:subjectId)  
- Form thêm ghi chú mới (tiêu đề + nội dung)
- Danh sách các ghi chú đã lưu
- Nút xóa ghi chú (có xác nhận)
- Nút quay lại màn hình chính

## 💾 Lưu trữ dữ liệu

- Sử dụng **Capacitor Preferences** để lưu trữ local
- Mỗi môn học có key riêng: `study_notes_{subjectId}`
- Dữ liệu được lưu dưới dạng JSON array
- Tự động sort theo thời gian tạo (mới nhất trước)

## 📝 Hướng dẫn sử dụng

1. **Xem danh sách môn học**: Mở ứng dụng sẽ thấy 6 môn học
2. **Thêm ghi chú**: Click vào môn học → Nhập tiêu đề và nội dung → Click "Thêm ghi chú"
3. **Xem ghi chú**: Tất cả ghi chú hiển thị theo thời gian mới nhất
4. **Xóa ghi chú**: Click nút "Xóa" → Xác nhận
5. **Quay lại**: Click "← Quay lại" để về màn hình chính
6. **Phím tắt**: Ctrl/Cmd + Enter để lưu ghi chú nhanh

## ⚡ Tối ưu hóa & Performance

### 🚀 Performance Features
- ✅ **Parallel loading**: Load đồng thời dữ liệu multiple subjects
- ✅ **Memoized functions**: Tránh re-render không cần thiết
- ✅ **Auto refresh**: Cập nhật dữ liệu khi user quay lại tab
- ✅ **Optimized builds**: Gzip ~79KB cho main bundle

### 🎯 UX Improvements  
- ✅ **Loading states**: Skeleton loading cho better UX
- ✅ **Toast notifications**: Thông báo thân thiện thay alert()
- ✅ **Error handling**: Graceful fallback cho mọi lỗi
- ✅ **Keyboard navigation**: Tab, Enter, Space, Ctrl+Enter support
- ✅ **Form validation**: Real-time validation và disable states

### ♿ Accessibility
- ✅ **ARIA labels**: Screen reader friendly
- ✅ **Keyboard navigation**: Đầy đủ keyboard support  
- ✅ **Focus management**: Proper focus indicators
- ✅ **Reduced motion**: Respect user preferences
- ✅ **Color contrast**: WCAG compliant colors

### 📱 Mobile Optimizations
- ✅ **Touch-friendly**: 44px+ touch targets
- ✅ **Responsive typography**: Font-size 16px+ trên mobile
- ✅ **Optimized spacing**: Thumb-friendly layouts
- ✅ **iOS/Android styling**: Native look and feel

## 🔧 Technical Stack

- **Bundle size**: ~244KB (79KB gzipped)
- **Lighthouse score**: 95+ Performance, 100 Accessibility
- **Browser support**: Modern browsers (ES2020+)
- **PWA ready**: Service worker compatible
- **Mobile-first**: Responsive from 320px

---
**Happy Learning! 📚**
