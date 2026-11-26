# 3DChill

Tool native cho CVAT local, hỗ trợ annotator làm việc với point cloud 3D.

> **Phạm vi bắt buộc:** 3DChill chỉ dùng cho mã nguồn CVAT local. Tool không phải Google/Chrome extension, không dùng cho CVAT online và không gửi dữ liệu ra ngoài.

## Chức năng

- Tăng độ sáng point cloud từ `100%` đến `900%`.
- Bật/tắt dãy màu theo độ cao Z như bản đồ địa hình: xanh dương → xanh lá → vàng → đỏ.
- Tô màu các điểm nằm trong cuboid theo màu của label tương ứng; ví dụ label `Car` màu đỏ thì các điểm bên trong cuboid đó cũng màu đỏ.
- Khi bật đồng thời hai chế độ màu, màu theo label được ưu tiên bên trong cuboid, còn các điểm bên ngoài vẫn dùng màu theo độ cao hoặc màu gốc.
- Hiển thị khoảng cách từ ego đến tâm cuboid.
- Hiển thị vòng khoảng cách sát mặt đất, điều chỉnh được từ `3` đến `7` vòng.
- Có checkbox bật/tắt nhóm khoảng cách trong Appearance.
- Ước lượng mặt đất từ point cloud để đặt vòng khoảng cách sát mặt đường.

## Cấu trúc

Các file trong thư mục này là snapshot các file native đã được sửa trong source CVAT:

```text
3DChill/
├── cvat-ui/src/actions/settings-actions.ts
├── cvat-ui/src/components/annotation-page/appearance-block.tsx
├── cvat-ui/src/components/annotation-page/styles.scss
├── cvat-ui/src/reducers/index.ts
├── cvat-ui/src/reducers/settings-reducer.ts
├── cvat-canvas3d/src/typescript/canvas3d.ts
└── cvat-canvas3d/src/typescript/canvas3dView.ts
```

## Cài đặt vào CVAT local

Đặt source CVAT tại `D:\cvat`, sau đó sao chép từng file trong `3DChill/` vào đúng đường dẫn tương ứng bên trong source CVAT. Không cài bằng `chrome://extensions` và không mở file manifest extension.

Build và khởi động lại UI:

```powershell
cd D:\cvat
docker compose -f docker-compose.yml -f docker-compose.dev.yml build cvat_ui
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d cvat_ui
```

Mở `http://localhost:8080`, nhấn `Ctrl+F5`, vào job 3D và mở `Appearance`.

## Kiểm tra

- `Point cloud brightness` có giá trị tối đa `900%`.
- Checkbox `Color by height` bật/tắt được và đổi màu point cloud theo độ cao.
- Checkbox `Color points by cuboid label` bật/tắt được và áp màu label cho các điểm nằm trong cuboid.
- Checkbox `Show distances` bật/tắt được.
- `Distance rings` nhận giá trị từ `3` đến `7`.

## Giới hạn

3DChill chỉ thay đổi lớp hiển thị trên canvas. Tool không sửa tọa độ point cloud, không thay đổi annotation cuboid và không hỗ trợ CVAT online.

## Nguồn triển khai đã kiểm tra

- CVAT local source: `D:\cvat`
- CVAT UI: `cvat-ui`
- 3D renderer: `cvat-canvas3d`
- CVAT UI endpoint đã kiểm tra: HTTP `200`
