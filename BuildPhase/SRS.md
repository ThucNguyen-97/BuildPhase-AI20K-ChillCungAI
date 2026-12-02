# Software Requirements Specification (SRS)

## BuildPhase — YOLO-World + SAM2.1 Annotation Demo

**Phiên bản:** 0.1  
**Ngày lập:** 02/12/2026  
**Phạm vi:** Chỉ thư mục BuildPhase/  
**Trạng thái:** Bản nháp kỹ thuật dựa trên source và notebook hiện tại

---

## 1. Mục đích

BuildPhase là demo hỗ trợ annotation bằng AI. Hệ thống nhận ảnh và prompt lớp, chạy YOLO-World để phát hiện đối tượng, tùy chọn chạy SAM2.1 để sinh segmentation mask, hiển thị kết quả và cho phép xuất JSON.

SRS này chỉ mô tả các thành phần trong BuildPhase/. Quy trình annotation tổng thể, source CVAT 3D và Chrome extension ngoài phạm vi.

## 2. Phạm vi hệ thống

### 2.1. Trong phạm vi

- Frontend demo: vlm-bbox-demo.html.
- Static server: server.py.
- Inference API: m26_yolo_sam2_server.py.
- YOLO-World object detection.
- SAM2.1 promptable image segmentation.
- Chạy inference trên Google Colab hoặc Kaggle.
- Kết nối frontend với backend qua ngrok HTTPS tunnel.
- Hiển thị bbox/mask và xuất JSON.

### 2.2. Ngoài phạm vi

- Không thay thế CVAT.
- Không tự động import annotation trở lại CVAT.
- Không quản lý user, project, job hoặc reviewer.
- Không có database hoặc lưu lịch sử inference phía server.
- Không benchmark CPU như môi trường production.
- Không bao gồm các thành phần trong source-tool/.

## 3. Mục tiêu và người dùng

### 3.1. Mục tiêu

1. Thử detection theo prompt tự do.
2. Chuyển bbox detection thành mask bằng SAM2.1.
3. Hiển thị kết quả theo tọa độ ảnh gốc.
4. Kiểm tra nhanh trạng thái backend, GPU và model.
5. Tải kết quả dạng JSON để dùng tiếp trong quy trình annotation.

### 3.2. Người dùng mục tiêu

- Annotator cần gợi ý bbox/mask.
- Developer cần smoke test YOLO-World và SAM2.1.
- Người đánh giá cần xem kết quả trực quan trước khi dùng thủ công.

## 4. Kiến trúc và luồng dữ liệu

~~~mermaid
flowchart LR
    U[Người dùng] --> F[vlm-bbox-demo.html]
    F --> S[server.py - static server local]
    F --> T[ngrok HTTPS tunnel]
    T --> A[m26_yolo_sam2_server.py - FastAPI]
    A --> Y[YOLO-World]
    Y --> B[Bounding boxes]
    B --> M[SAM2.1 tùy chọn]
    M --> K[Segmentation masks]
    B --> R[Kết quả JSON]
    K --> R
    R --> F
~~~

| Thành phần | Trách nhiệm |
|---|---|
| Frontend | Chọn ảnh, nhập API URL/prompt, chọn model, bật/tắt SAM2.1, hiển thị kết quả |
| Static server | Phục vụ HTML local; không chạy inference |
| FastAPI server | Validate request, load model và chạy inference |
| YOLO-World | Detection theo lớp do prompt cung cấp |
| SAM2.1 | Sinh mask từ ảnh và bbox |
| Colab/Kaggle notebook | Cài dependency, tải model, chạy API và tạo tunnel |
| ngrok | Expose API inference ra URL HTTPS |

## 5. Yêu cầu chức năng — frontend

**FR-FE-001.** Cho phép chọn một hoặc nhiều file ảnh.

**FR-FE-002.** Hỗ trợ kéo-thả ảnh và hiển thị tên, kích thước file.

**FR-FE-003.** Hỗ trợ file ảnh thông qua accept=image/*, tối thiểu JPG, PNG và WEBP.

**FR-FE-004.** Cho phép nhập URL API Colab/Kaggle, chuẩn hóa dấu slash cuối URL và lưu URL gần nhất trong localStorage.

**FR-FE-005.** Gọi GET /health khi người dùng kiểm tra kết nối.

**FR-FE-006.** Cho phép chọn model: yolov8s-worldv2.pt, yolov8m-worldv2.pt hoặc yolov8l-worldv2.pt.

**FR-FE-007.** Cho phép nhập prompt lớp bằng text tự do.

**FR-FE-008.** Cho phép bật/tắt checkbox chạy SAM2.1.

**FR-FE-009.** Khi tắt SAM2.1, gọi POST /detect; khi bật SAM2.1, gọi POST /analyze.

**FR-FE-010.** Xóa kết quả cũ trước mỗi request mới.

**FR-FE-011.** Hiển thị ảnh preview, bbox, label, confidence và mask nếu response có mask.

**FR-FE-012.** Vẽ bbox theo tỷ lệ giữa tọa độ pixel kết quả và kích thước ảnh gốc.

**FR-FE-013.** Hiển thị số object, confidence trung bình và inference time.

**FR-FE-014.** Hiển thị lỗi request rõ ràng và cho phép xóa trạng thái hiện tại.

**FR-FE-015.** Cho phép tải kết quả hiện tại thành file JSON.

## 6. Yêu cầu chức năng — static server

**FR-STATIC-001.** GET / phải trả về vlm-bbox-demo.html.

**FR-STATIC-002.** GET /api/health phải trả trạng thái frontend-only.

**FR-STATIC-003.** Static server không được chứa logic inference hoặc yêu cầu GPU/model.

**FR-STATIC-004.** Phải chạy được bằng:

~~~powershell
python -m uvicorn server:app --host 127.0.0.1 --port 8000
~~~

## 7. Yêu cầu chức năng — inference API

### 7.1. Khởi động và model

**FR-API-001.** API phải dùng FastAPI và hỗ trợ CORS cho frontend qua ngrok.

**FR-API-002.** YOLO-World phải lazy-load ở request inference đầu tiên và được cache cho request sau.

**FR-API-003.** SAM2.1 phải lazy-load khi có request /analyze đầu tiên và được cache.

**FR-API-004.** Model YOLO được phép phải thuộc allowlist s, m, l World v2.

**FR-API-005.** API phải chọn GPU khi có CUDA và fallback CPU cho smoke test.

**FR-API-006.** Device của YOLO và device của SAM2.1 phải dùng format phù hợp với từng framework; không dùng chung mù quáng giá trị 0.

**FR-API-007.** API phải hỗ trợ các biến môi trường:

| Biến | Ý nghĩa | Mặc định |
|---|---|---|
| YOLO_WORLD_MODEL | Model mặc định | yolov8s-worldv2.pt |
| YOLO_WORLD_CONF | Confidence | 0.15 |
| YOLO_WORLD_IOU | IoU | 0.45 |
| YOLO_WORLD_DEVICE | Device yêu cầu | auto |
| SAM2_SIZE | Kích thước SAM2.1 | tiny |
| SAM2_CHECKPOINT | Checkpoint | /content/sam2.1_hiera_tiny.pt |
| SAM2_REPO | Repository SAM2 | /content/sam2 |

### 7.2. Prompt parser

**FR-API-008.** Loại bỏ các từ chỉ dẫn như tìm, phát hiện, detect, find, all, tất cả, trong ảnh và trên ảnh.

**FR-API-009.** Phân tách lớp bằng dấu phẩy, chấm phẩy hoặc xuống dòng.

**FR-API-010.** Hỗ trợ alias tối thiểu:

| Alias | Lớp YOLO |
|---|---|
| ô tô, oto, xe hơi, xe ô tô | car |
| xe máy | motorcycle |
| xe đạp, xe dap | bicycle |
| người, con người | person |
| xe tải | truck |
| xe buýt | bus |
| đèn giao thông | traffic light |
| biển báo | stop sign |

**FR-API-011.** Loại bỏ lớp trùng, không phân biệt hoa thường và giới hạn tối đa 32 lớp.

### 7.3. GET /

**FR-API-012.** GET / phải trả service, status và model mặc định.

~~~json
{
  "service": "yolo-world",
  "status": "ok",
  "model": "yolov8s-worldv2.pt"
}
~~~

### 7.4. GET /health

**FR-API-013.** /health phải trả ok, model, requested_device, device, cuda_available, cuda_device, model_loaded và trạng thái SAM2.1 gồm available, size, error.

**FR-API-014.** Health check phải phân biệt trạng thái YOLO và SAM2.1; không được báo hoàn toàn sẵn sàng nếu thành phần SAM2.1 được yêu cầu nhưng đang lỗi.

### 7.5. POST /detect

**FR-API-015.** /detect phải nhận multipart form:

| Field | Kiểu | Bắt buộc | Mô tả |
|---|---|---:|---|
| image | file | Có | File ảnh |
| prompt | string | Có | Danh sách lớp |
| model_name | string | Không | Model YOLO-World |
| confidence | float | Không | Trong khoảng (0, 1) |
| iou | float | Không | Trong khoảng (0, 1) |

**FR-API-016.** Từ chối file không phải ảnh bằng HTTP 415; file rỗng, prompt rỗng hoặc tham số không hợp lệ bằng HTTP 400.

**FR-API-017.** Decode ảnh và chuyển về RGB.

**FR-API-018.** Chạy YOLO-World với classes, confidence, IoU và device đã chọn.

**FR-API-019.** Trả bbox theo tọa độ pixel ảnh gốc, tối thiểu:

~~~json
{
  "label": "car",
  "score": 0.91,
  "x": 100,
  "y": 120,
  "width": 240,
  "height": 150
}
~~~

**FR-API-020.** Trả thời gian inference YOLO bằng mili-giây.

### 7.6. POST /analyze

**FR-API-021.** /analyze nhận input giống /detect và chạy theo thứ tự:

1. Decode ảnh.
2. Chạy YOLO-World.
3. Load SAM2.1 nếu chưa load.
4. Đặt ảnh vào SAM2ImagePredictor.
5. Dùng từng bbox YOLO làm box prompt cho SAM2.1.
6. Sinh một mask cho mỗi bbox.
7. Encode mask thành PNG base64.
8. Trả bbox, mask score và thời gian xử lý.

**FR-API-022.** Mỗi box có mask phải có mask_png_base64 và mask_score.

**FR-API-023.** /analyze phải trả yolo_ms, sam2_ms và inference_ms.

**FR-API-024.** Lỗi khởi tạo hoặc inference SAM2.1 phải trả lỗi có thông tin chẩn đoán và mã 503/502 phù hợp.

## 8. Định dạng response chuẩn

Response thành công của /analyze dự kiến:

~~~json
{
  "ok": true,
  "provider": "m26-yolo-world-sam2",
  "model": "yolov8s-worldv2.pt",
  "sam2_model": "sam2.1_hiera_tiny",
  "prompt": "tìm ô tô và người",
  "classes": ["car", "person"],
  "image": "sample.jpg",
  "image_width": 1280,
  "image_height": 720,
  "yolo_ms": 120,
  "sam2_ms": 180,
  "inference_ms": 310,
  "boxes": []
}
~~~

### Mã lỗi

| Mã | Trường hợp |
|---:|---|
| 400 | Prompt/ảnh rỗng, tham số không hợp lệ hoặc model ngoài allowlist |
| 415 | File upload không phải ảnh |
| 502 | Lỗi xử lý ảnh hoặc inference backend |
| 503 | Không tải được model hoặc SAM2.1 |

## 9. Yêu cầu triển khai notebook

### 9.1. Google Colab

**FR-COLAB-001.** Kiểm tra CUDA và in tên GPU nếu có.

**FR-COLAB-002.** Cài FastAPI, Uvicorn, python-multipart, Ultralytics, Pyngrok và Pillow.

**FR-COLAB-003.** Clone SAM2 vào /content/sam2, cài editable và tải checkpoint tiny vào /content.

**FR-COLAB-004.** Tải hoặc xác nhận m26_yolo_sam2_server.py tồn tại trước khi import.

**FR-COLAB-005.** Khởi động Uvicorn trên 0.0.0.0:8000 và không tạo duplicate server nếu port đã mở.

**FR-COLAB-006.** Lấy NGROK_AUTHTOKEN từ Colab Secrets, tạo tunnel và in URL public.

**FR-COLAB-007.** Gọi /health sau khi khởi động.

### 9.2. Kaggle

**FR-KAGGLE-001.** Yêu cầu attach Dataset chứa m26_yolo_sam2_server.py.

**FR-KAGGLE-002.** Yêu cầu Internet và GPU accelerator.

**FR-KAGGLE-003.** Clone/cài SAM2, tải checkpoint vào /kaggle/working và cấu hình SAM2_REPO/SAM2_CHECKPOINT.

**FR-KAGGLE-004.** Khởi động API, tạo ngrok tunnel và in URL.

**FR-KAGGLE-005.** Gọi /health sau khi tạo tunnel.

## 10. Yêu cầu phi chức năng

**NFR-001.** GPU là môi trường benchmark chính; CPU chỉ dùng cho smoke test.

**NFR-002.** Model đã load phải được tái sử dụng giữa các request.

**NFR-003.** /detect không được bắt buộc load SAM2.1.

**NFR-004.** Bbox phải theo tọa độ pixel ảnh gốc và mask phải phủ đúng lên ảnh preview.

**NFR-005.** Không được trộn kết quả của request trước với request hiện tại.

**NFR-006.** Lỗi checkpoint, config, package, device, model và inference phải đủ thông tin để chẩn đoán.

**NFR-007.** Frontend phải chạy trên trình duyệt hiện đại hỗ trợ Fetch, FormData, File API, Image và localStorage.

**NFR-008.** API phải hỗ trợ request từ frontend qua HTTPS tunnel.

**NFR-009.** Token ngrok không được hard-code vào source.

**NFR-010.** Người dùng phải biết ảnh được upload tới Colab/Kaggle để inference.

**NFR-011.** Backend hiện không có authentication; đây là giới hạn khi dùng dữ liệu thật.

## 11. Dependency và cấu hình

### 11.1. Dependency cần thiết

- fastapi
- uvicorn[standard]
- python-multipart
- ultralytics
- pyngrok
- pillow
- torch
- torchvision
- numpy
- package SAM2 cài editable từ repository clone

### 11.2. Khoảng trống hiện tại

BuildPhase/requirements.txt hiện chỉ có FastAPI và Uvicorn. colab_requirements.txt có thêm phần lớn dependency ứng dụng nhưng chưa thay thế yêu cầu cài PyTorch/SAM2 phù hợp với môi trường GPU.

Vì vậy, cài riêng requirements.txt chưa đủ để chạy /detect hoặc /analyze.

## 12. Điểm nghẽn kỹ thuật đã biết

### 12.1. Device SAM2.1

resolve_device() hiện có thể trả chuỗi 0. Đây là format thường dùng cho Ultralytics nhưng SAM2.1 cần cuda, cpu hoặc torch.device. Cần tách device YOLO và SAM2.1.

### 12.2. Tên config Hydra

Server hiện tạo config name dạng:

~~~python
"sam2.1/sam2.1_hiera_t.yaml"
~~~

Format tham chiếu của SAM2 thường là:

~~~text
configs/sam2.1/sam2.1_hiera_t.yaml
~~~

Nếu gặp MissingConfigException, cần kiểm tra và chuẩn hóa lại tên config.

### 12.3. Health check lazy-load

SAM2.1 chỉ được load khi gọi /analyze. Vì vậy /health có thể báo API/YOLO hoạt động trước khi SAM2.1 thực sự được kiểm tra.

### 12.4. Xử lý nhiều file

Frontend cho phép chọn nhiều file nhưng luồng hiện tại chỉ đưa file đầu tiên vào request. Batch inference chưa được triển khai.

### 12.5. Không có CVAT importer

Kết quả hiện được hiển thị và xuất JSON tại frontend. Chưa có chức năng chuyển JSON thành annotation CVAT.

### 12.6. CORS demo

Backend cho phép allow_origins=["*"]. Cấu hình này phù hợp demo nhưng chưa phù hợp production.

## 13. Tiêu chí nghiệm thu

### 13.1. Static server

- Lệnh Uvicorn khởi động thành công.
- GET / mở được frontend.
- GET /api/health trả ok=true và service frontend-only.
- Không yêu cầu GPU/model.

### 13.2. Detection

- /health trả đúng thông tin device và model.
- /detect nhận ảnh và prompt hợp lệ.
- Response có boxes và tọa độ pixel hợp lệ.
- Prompt tiếng Việt được chuyển alias phù hợp.
- Input lỗi bị từ chối đúng mã lỗi.

### 13.3. Segmentation

- /analyze load được checkpoint SAM2.1.
- SAM2.1 nhận ảnh và bbox YOLO.
- Mỗi bbox hợp lệ trả mask_png_base64 và mask_score.
- Frontend phủ mask đúng lên ảnh.
- Không còn lỗi device 0 khi khởi tạo SAM2.1.
- Không còn lỗi Hydra config khi checkpoint/config đúng vị trí.

### 13.4. Frontend

- Có thể tải ảnh, nhập prompt, kiểm tra API và chạy inference.
- Có thể bật/tắt SAM2.1.
- Có thể xem bbox, mask, confidence và thời gian.
- Có thể tải JSON và xóa kết quả.

## 14. Kiểm thử đề xuất

### 14.1. Smoke test môi trường

1. Kiểm tra torch.cuda.is_available().
2. Import ultralytics.
3. Import sam2.
4. Kiểm tra checkpoint tồn tại.
5. Kiểm tra config YAML tồn tại.
6. Gọi load_model().
7. Gọi load_sam2().

### 14.2. Functional test API

- Ảnh JPEG hợp lệ với prompt car, person.
- Prompt tiếng Việt: tìm tất cả ô tô và xe máy trong ảnh.
- Prompt rỗng.
- File không phải ảnh.
- Ảnh rỗng.
- Model ngoài allowlist.
- Confidence/IoU ngoài khoảng.
- Không có GPU.
- Có GPU với YOLO device 0 và SAM2 device cuda.
- Response /analyze khi không có bbox.

### 14.3. UI test

- Upload qua file picker và drag-and-drop.
- Đổi model sau khi đã có kết quả.
- Bật/tắt SAM2.1.
- API URL có hoặc không có slash cuối.
- Request lỗi.
- Download JSON.

## 15. Yêu cầu cần chốt cho phiên bản tiếp theo

- Có hỗ trợ batch inference cho tất cả file đã chọn hay không.
- Có đưa confidence và IoU thành control trên frontend hay không.
- Có giới hạn kích thước file và thời gian request hay không.
- Có authentication cho API tunnel hay không.
- Có lưu kết quả inference trên server hay chỉ tải JSON tại trình duyệt.
- Có import bbox/mask trực tiếp vào CVAT hay không.
- Version cố định của PyTorch, TorchVision, Ultralytics và SAM2.

## 16. Ma trận truy vết

| Nhóm yêu cầu | Nguồn trong BuildPhase/ |
|---|---|
| Frontend UI và request flow | vlm-bbox-demo.html |
| Static server | server.py, COLAB_SETUP.md |
| FastAPI endpoint và inference | m26_yolo_sam2_server.py |
| Colab deployment | M26_YOLO_World_Colab.ipynb, COLAB_SETUP.md, colab_requirements.txt |
| Kaggle deployment | M26_YOLO_World_Kaggle.ipynb, KAGGLE_SETUP.md |
| Checkpoint/model | Hai notebook M26 |
| Điểm nghẽn runtime | bao-cao-diem-nghen-sam2.md |

## 17. Kết luận

BuildPhase hiện là demo AI có pipeline hợp lý: frontend gửi ảnh và prompt, YOLO-World tạo bbox, SAM2.1 tùy chọn tạo mask, frontend hiển thị và xuất JSON.

Để đạt trạng thái ổn định, cần ưu tiên xử lý device SAM2.1, tên config Hydra, đồng bộ dependency và smoke test load_sam2() trước khi đánh giá frontend. Sau đó mới nên quyết định mở rộng sang batch inference hoặc tích hợp kết quả trực tiếp vào CVAT.
