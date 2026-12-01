# YOLO-World trên Google Colab

1. Mở `M26_YOLO_World_Colab.ipynb` bằng Google Colab. GPU được khuyến nghị nhưng không bắt buộc; notebook tự chạy CPU nếu Colab không cấp GPU.
2. Chạy lần lượt các cell cài đặt SAM2.1 tiny, upload `m26_yolo_sam2_server.py`, rồi khởi động API.
3. Copy URL `https://...ngrok-free.app` được in ra ở cell cuối.
4. Mở `yoloworld-bbox-demo.html` qua server local:

   ```powershell
   python -m uvicorn server:app --host 127.0.0.1 --port 8000
   ```

5. Dán URL Colab vào ô **URL API Colab**, bấm kiểm tra kết nối, tải ảnh và nhập nhãn.

API thật là `GET /health`, `POST /detect` và `POST /analyze`. `/analyze` chạy YOLO-World rồi SAM2.1 trong cùng request và trả `mask_png_base64` cho từng box. Không có mock fallback. `/health` báo `requested_device`, `device` thực tế, `cuda_available` và trạng thái SAM2.1. Khi Colab restart, chạy lại toàn bộ cell server rồi dán URL tunnel mới.

CPU dùng để kiểm tra chức năng end-to-end, nhưng không dùng để kết luận time saved trong báo cáo vì inference sẽ chậm hơn GPU.

Checkpoint mặc định là `sam2.1_hiera_tiny.pt`; có thể đổi sang `small`, `base_plus` hoặc `large` bằng cách đổi `SAM2_SIZE` và checkpoint/config tương ứng.
