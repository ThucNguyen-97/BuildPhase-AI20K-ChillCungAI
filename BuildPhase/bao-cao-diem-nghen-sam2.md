# Báo cáo điểm nghẽn tích hợp YOLO-World và SAM2.1

## 1. Kết luận tổng quan

Hướng tiếp cận hiện tại **đúng về mặt kiến trúc**:

- Tách phần giao diện khỏi môi trường inference trên Colab/Kaggle là hợp lý.
- YOLO-World nhận prompt tự do, phát hiện đối tượng và tạo bounding box.
- Bounding box được truyền tiếp vào SAM2.1 để tạo segmentation mask.
- Cơ chế lazy-load SAM2.1 là phù hợp vì endpoint `/detect` vẫn có thể chạy khi chỉ cần bounding box.

Tuy nhiên, phần tích hợp SAM2.1 vẫn có các điểm nghẽn runtime. Vì vậy YOLO-World có thể khởi động và chạy bình thường, trong khi SAM2.1 chỉ thất bại khi gọi endpoint `/analyze`.

Đánh giá hiện tại: **ý tưởng pipeline đúng khoảng 70–80%; lỗi nằm chủ yếu ở lớp tích hợp SAM2.1, không nằm ở thiết kế tổng thể.**

## 2. Điểm nghẽn số 1: dùng sai định dạng device cho SAM2.1

Trong [`m26_yolo_sam2_server.py`](E:/A-029/BuildPhase/m26_yolo_sam2_server.py:40), hàm `resolve_device()` trả về chuỗi `"0"` khi GPU khả dụng.

Giá trị `"0"` là cách chỉ định thiết bị thường dùng trong Ultralytics YOLO. Tuy nhiên, SAM2.1 truyền giá trị này vào thao tác tương đương:

```python
model.to(device)
```

SAM2.1 cần nhận `"cuda"`, `"cpu"` hoặc một đối tượng `torch.device`, không phải chuỗi `"0"`.

Nếu log xuất hiện lỗi tương tự dưới đây thì đây là nguyên nhân trực tiếp:

```text
Invalid device string: '0'
```

### Hướng xử lý

Nên tách device cho hai framework:

```python
YOLO_DEVICE = "0"
SAM2_DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
```

Sau đó dùng `YOLO_DEVICE` cho Ultralytics và `SAM2_DEVICE` khi gọi `build_sam2()`.

API chính thức của SAM2 cũng dùng device mặc định là `"cuda"` và chuyển model sang device bằng `model.to(device)`: [SAM2 build_sam.py](https://github.com/facebookresearch/sam2/blob/main/sam2/build_sam.py#L633-L675).

## 3. Điểm nghẽn số 2: tên config Hydra của SAM2.1

Hiện tại server đang tạo tên config theo dạng:

```python
SAM2_CONFIG_NAME = "sam2.1/sam2.1_hiera_t.yaml"
```

Trong ví dụ chính thức, SAM2.1 dùng tên config có tiền tố `configs/`:

```text
configs/sam2.1/sam2.1_hiera_t.yaml
```

Vì vậy, việc chuyển từ đường dẫn tuyệt đối sang tên tương đối trong commit gần nhất là đúng hướng, nhưng tên tương đối hiện tại vẫn có khả năng thiếu phần `configs/`.

Nếu lỗi xuất hiện như sau:

```text
MissingConfigException
Cannot find primary config
```

thì cần đổi thành:

```python
SAM2_CONFIG_NAME = (
    f"configs/sam2.1/"
    f"sam2.1_hiera_{SAM2_CONFIG_NAMES.get(SAM2_SIZE, 't')}.yaml"
)
```

SAM2 README chính thức cũng sử dụng format `configs/sam2.1/...`: [SAM2 README – Image prediction](https://github.com/facebookresearch/sam2#image-prediction).

## 4. Điểm nghẽn số 3: requirements chưa mô tả đầy đủ môi trường

File [`requirements.txt`](E:/A-029/BuildPhase/requirements.txt) hiện chỉ có:

```text
fastapi
uvicorn[standard]
```

Đây chưa phải là môi trường đầy đủ để chạy YOLO-World và SAM2.1. Các dependency còn thiếu gồm:

- `python-multipart`
- `ultralytics`
- `torch`
- `torchvision`
- `numpy`
- `Pillow`
- package `sam2`

Notebook hiện đang cài phần lớn dependency bằng các cell riêng, vì vậy luồng Colab/Kaggle vẫn có thể hoạt động nếu chạy đúng thứ tự. Tuy nhiên, `requirements.txt` không phản ánh đầy đủ môi trường thật và dễ gây lỗi nếu chạy server độc lập hoặc bỏ qua một cell cài đặt.

## 5. Điểm nghẽn số 4: health check chưa phản ánh trạng thái SAM2.1

Endpoint `/health` hiện xác định trạng thái `ok` dựa trên `model_error`:

```python
"ok": model_error is None
```

Trong khi đó, `sam2_error` không được dùng để quyết định trạng thái tổng thể.

Do SAM2.1 chỉ được lazy-load khi gọi `/analyze`, `/health` có thể báo API đã kết nối dù SAM2.1 chưa khởi động được. Điều này làm cho lỗi bị phát hiện muộn ở bước phân tích ảnh.

### Hệ quả

- `/health` có thể trả trạng thái thành công.
- Frontend hiển thị kết nối bình thường.
- Lần đầu bật SAM2.1 và gọi `/analyze` mới phát sinh lỗi 503 hoặc 502.

Vì vậy, cần kiểm tra thực tế bằng endpoint `/analyze`, không chỉ dựa vào health check hiện tại.

## 6. Thứ tự xử lý đề xuất

### Ưu tiên 1 — sửa device

Tách device của YOLO-World và SAM2.1:

```python
YOLO_DEVICE = "0"
SAM2_DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
```

Đây là lỗi có khả năng làm SAM2.1 fail trực tiếp ngay khi gọi `build_sam2()`.

### Ưu tiên 2 — sửa tên config

Đổi config SAM2.1 sang format:

```text
configs/sam2.1/sam2.1_hiera_t.yaml
```

Đảm bảo file config tương ứng thực sự tồn tại trong repository SAM2 đã clone.

### Ưu tiên 3 — hoàn thiện dependency

Bổ sung đầy đủ package cần thiết vào tài liệu cài đặt hoặc requirements phù hợp với môi trường GPU đang sử dụng.

### Ưu tiên 4 — viết smoke test riêng cho SAM2.1

Trước khi kết nối frontend, cần kiểm tra độc lập các bước sau:

1. Import được package `sam2`.
2. Tồn tại checkpoint SAM2.1.
3. Tồn tại config YAML.
4. `load_sam2()` khởi tạo thành công.
5. `SAM2ImagePredictor` nhận được một ảnh mẫu và một bounding box.
6. Trả về mask hợp lệ.

Chỉ sau khi smoke test này thành công mới kiểm tra luồng frontend và ngrok.

## 7. Tiêu chí hoàn thành

Luồng được xem là ổn định khi đáp ứng đủ các điều kiện:

- `/health` phản ánh đúng trạng thái model và SAM2.1.
- `/detect` chạy được khi tắt SAM2.1.
- `/analyze` chạy được khi bật SAM2.1.
- Kết quả `/analyze` chứa `boxes`, `mask_png_base64` và `mask_score`.
- Không còn lỗi `Invalid device string: '0'`.
- Không còn lỗi `MissingConfigException` liên quan đến config SAM2.1.
- Frontend hiển thị được cả bounding box và mask.

## 8. Kết luận cuối

Pipeline hiện tại không cần thay đổi về ý tưởng. Cần tập trung sửa lớp tích hợp SAM2.1, đặc biệt là:

1. Chuẩn hóa device cho SAM2.1 thành `cuda` hoặc `cpu`.
2. Sử dụng tên config Hydra có tiền tố `configs/`.
3. Đồng bộ lại danh sách dependency.
4. Kiểm thử `load_sam2()` độc lập trước khi kiểm thử frontend.

Sau các bước này, hệ thống mới có cơ sở để đánh giá chính xác hiệu năng và độ ổn định của pipeline YOLO-World + SAM2.1.
