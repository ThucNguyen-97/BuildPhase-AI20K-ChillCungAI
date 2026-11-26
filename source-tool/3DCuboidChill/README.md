# 3DCuboidChill

MVP Chrome Extension hỗ trợ hiển thị khi thao tác 3D Cuboid trên CVAT.

Hỗ trợ CVAT online `cvat.edufun.ai` và CVAT local tại `localhost:8080` hoặc `127.0.0.1:8080`.

## Chức năng hiện tại

- Hiển thị panel `3DCuboidChill` bên trong khu vực `Appearance` của CVAT.
- Tiện ích luôn hoạt động khi CVAT mở; không có nút bật/tắt dư thừa.
- Điều chỉnh `Point cloud brightness` từ 100% đến 300% trên canvas point cloud chính; không áp dụng lên ảnh camera/context image.
- Ghi nhớ mức brightness bằng Chrome Storage.
- Có thể thu gọn panel.
- Chỉ thay đổi lớp hiển thị, không sửa tọa độ hay dữ liệu cuboid.

## Cài đặt ở chế độ Developer

1. Mở `chrome://extensions`.
2. Bật **Developer mode**.
3. Chọn **Load unpacked**.
4. Chọn thư mục `source-tool/3DCuboidChill/`.
5. Mở lại trang CVAT online hoặc CVAT local tại `http://localhost:8080/`.

## Giới hạn MVP

Brightness chỉ tác động lên hiển thị point cloud chính; không sửa annotation hay dữ liệu cuboid.
