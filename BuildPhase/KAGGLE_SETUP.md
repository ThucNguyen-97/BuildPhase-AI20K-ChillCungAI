# Chạy M26 trên Kaggle Notebook

## 1. Tạo Dataset chứa server

Trong Kaggle, tạo một Dataset mới và upload file `m26_yolo_sam2_server.py`. Attach Dataset đó vào Notebook bằng `Add Input`.

## 2. Tạo Notebook

Mở file `M26_YOLO_World_Kaggle.ipynb`, upload vào Kaggle rồi bật:

- `Internet: On`
- `Accelerator: GPU`

Chọn `Run All`.

## 3. Kết nối frontend

Cell cuối sẽ in:

```text
KAGGLE_API_URL=https://....ngrok-free.app
```

Dán URL đó vào frontend local tại `http://127.0.0.1:8000/`. Giữ checkbox SAM2.1 bật rồi chạy phân tích.

Nếu dùng ngrok token, tạo Kaggle Secret tên `NGROK_AUTHTOKEN`.
