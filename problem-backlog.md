# Problem backlog

Những chỗ gặp trong lúc gán nhãn mà **guideline chưa trả lời được**, cộng các pain point về công cụ.

Ghi ngay khi gặp, kể cả lúc chưa biết xử lý thế nào. Một edge case không được ghi lại thì
mỗi người sẽ tự xử lý theo một kiểu — và đó là nguồn lớn nhất của nhãn không nhất quán.

> **P-001 → P-003 là ví dụ của template** (tên, link `cvat.example.com`, mục guideline §3.x đều giả), giữ lại để
> xem cách ghi và không dùng lại số. Vấn đề thật của đội bắt đầu từ **P-004**. Mẫu trống để copy nằm cuối file.

## Danh sách

| Mã | Tóm tắt | Loại | Mục guideline | Người phụ trách | Trạng thái | Kết quả |
|---|---|---|---|---|---|---|
| [P-001](#p-001) | *(ví dụ)* Người ngồi sau xe máy: box riêng hay gộp với người lái | Guideline mơ hồ | §3.2 | — | ⚪ Bỏ — ví dụ của template | — |
| [P-002](#p-002) | *(ví dụ)* Xe bị che khuất hơn một nửa | Guideline chưa nói tới | §3.4 | — | ⚪ Bỏ — ví dụ của template | — |
| [P-003](#p-003) | *(ví dụ)* Phải vẽ lại box y hệt qua nhiều frame liên tiếp | Pain point công cụ | — | — | ⚪ Bỏ — ví dụ của template | — |
| [P-004](#p-004) | Khó phân biệt `truck` và `bus` | Guideline mơ hồ | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | Đã xử lý theo commit `0a23091` |
| [P-005](#p-005) | Đèn giao thông nhỏ, mờ có gán không | Guideline chưa nói tới | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | Đã xử lý theo commit `0a23091` |
| [P-006](#p-006) | `area/direct` hay `area/alternative` | Guideline mơ hồ | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | Đã xử lý theo commit `0a23091` |
| [P-007](#p-007) | Nhãn trùng tên, nhãn lane không thống nhất dạng vẽ | Guideline mâu thuẫn | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-003](so-quyet-dinh.md#qđ-003), [QĐ-004](so-quyet-dinh.md#qđ-004) hiệu lực từ 15/11/2026 |
| [P-008](#p-008) | Hai chỗ đánh dấu che khuất: cờ CVAT và thuộc tính `occluded` | Guideline mơ hồ | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-005](so-quyet-dinh.md#qđ-005) hiệu lực từ 15/11/2026 |
| [P-009](#p-009) | Mỗi người bật `occluded`/`truncated` theo một ngưỡng | Guideline chưa nói tới | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-005](so-quyet-dinh.md#qđ-005) hiệu lực từ 15/11/2026 |
| [P-010](#p-010) | Segmentation: bỏ trống bao nhiêu pixel thì được | Guideline chưa nói tới | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-006](so-quyet-dinh.md#qđ-006) hiệu lực từ 15/11/2026 |
| [P-011](#p-011) | Segmentation: mask/polygon chồng lấn nhau | Guideline chưa nói tới | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-006](so-quyet-dinh.md#qđ-006) hiệu lực từ 15/11/2026 |
| [P-012](#p-012) | Segmentation trộn mask, polygon và box | Guideline mâu thuẫn | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-006](so-quyet-dinh.md#qđ-006) hiệu lực từ 15/11/2026 |
| [P-013](#p-013) | Lớp nền bị cắt thành nhiều vùng rời: một shape hay nhiều | Guideline chưa nói tới | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-006](so-quyet-dinh.md#qđ-006) hiệu lực từ 15/11/2026 |
| [P-014](#p-014) | Người đang đi xe: `person` hay `rider` | Guideline mơ hồ | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-007](so-quyet-dinh.md#qđ-007) hiệu lực từ 15/11/2026 |
| [P-015](#p-015) | Polyline làn đường chỉ có 2 điểm, không bám đường cong | Guideline chưa nói tới | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-004](so-quyet-dinh.md#qđ-004) hiệu lực từ 15/11/2026 |
| [P-016](#p-016) | Nhật ký ghi 100% nhưng CVAT chỉ có nhãn ở vài frame | Pain point công cụ | — | Đinh Đức Hiếu | ✅ Hoàn thành — 15/11/2026 | [QĐ-008](so-quyet-dinh.md#qđ-008) hiệu lực từ 15/11/2026 |
| [P-017](#p-017) | Mặt quá nhỏ / ảnh tối, không đặt được 50 điểm trong sai số ±5 px | Guideline chưa nói tới | — | Nguyễn Hoài Nam | ✅ Hoàn thành — 19/11/2026 | Đã xử lý theo commit `33e0cda` |
| [P-018](#p-018) | Mắt, lông mày bị che (tay, kính, mặt nghiêng): `occluded` hay `outside` | Guideline mơ hồ | — | Nguyễn Hoài Nam | ✅ Hoàn thành — 19/11/2026 | Đã xử lý theo commit `33e0cda` |
| [P-019](#p-019) | Gần như không thấy mặt: bỏ qua frame hay gán `outside` từng skeleton | Guideline chưa nói tới | — | Nguyễn Hoài Nam | ✅ Hoàn thành — 19/11/2026 | Đã xử lý theo commit `33e0cda` |
| [P-020](#p-020) | Pose: ảnh tối, nhoè, không phân biệt được người lái với ghế — bỏ frame hay gán toàn bộ Outside | Guideline chưa nói tới | §4, §5 | Nguyễn Quốc Thắng | ✅ Hoàn thành — 19/11/2026 | Đã xử lý theo commit `ce14411` |
| [P-021](#p-021) | Pose: ảnh có 3 cỡ khác nhau, guideline ghi 960 × 540 — sai số ±5 / ±20 px tính theo cỡ nào | Guideline mâu thuẫn | §1, §2 | Nguyễn Quốc Thắng | ✅ Hoàn thành — 19/11/2026 | Đã xử lý theo commit `ce14411` |
| [P-022](#p-022) | Có gán nhãn riêng cho xe tự hành trong dữ liệu 3D Cuboid không | Guideline chưa nói tới | — | Nguyễn Quang Thức | ✅ Hoàn thành — 26/11/2026 | [QĐ-009](so-quyet-dinh.md#qđ-009) hiệu lực từ 26/11/2026 |
| [P-023](#p-023) | Point cloud quá tối, khó nhìn rõ đối tượng khi thao tác 3D Cuboid | Pain point công cụ | — | Nguyễn Quang Thức | ✅ Hoàn thành — 26/11/2026 | [QĐ-010](so-quyet-dinh.md#qđ-010) hiệu lực từ 26/11/2026 |

**Loại**

| Loại | Nghĩa là |
|---|---|
| Guideline chưa nói tới | Tình huống không có trong guideline |
| Guideline mơ hồ | Đọc guideline ra được hai cách hiểu trở lên |
| Guideline mâu thuẫn | Hai mục trong guideline nói ngược nhau |
| Pain point công cụ | Guideline rõ, nhưng làm trên CVAT chậm hoặc dễ sai |

**Trạng thái:** 🔴 Mở · 🗣️ Đang bàn · ↗️ Hỏi BTC · ✅ Đã chốt (trỏ sang QĐ) · 🛠️ Làm tool (trỏ sang `source-tool/`) · ⚪ Bỏ (ghi lý do)

---

## P-001

**Người ngồi sau xe máy: box riêng hay gộp chung với người lái**

- **Loại:** Guideline mơ hồ
- **Mục guideline:** §3.2 — "mỗi người một bounding box"
- **Người phát hiện:** @thanh-vien-b · dd/mm/yyyy
- **Link CVAT:**
  - https://cvat.example.com/tasks/12/jobs/101?frame=37 — hai người, gần như chồng khít
  - https://cvat.example.com/tasks/12/jobs/101?frame=112 — người ngồi sau chỉ lộ đầu
- **Mô tả:** §3.2 nói mỗi người một box, nhưng hình minh hoạ trong guideline lại vẽ một box
  cho cả xe máy lẫn người trên xe.
- **Các cách hiểu:**
  1. Theo câu chữ: người ngồi sau có box `nguoi` riêng.
  2. Theo hình minh hoạ: không vẽ box `nguoi` cho ai đang ngồi trên xe.
- **Xử lý tạm trong lúc chờ:** vẽ box riêng và gắn tag `can_xem_lai` để dễ lọc ra sửa.
- **Kết quả:** ✅ [QĐ-001](so-quyet-dinh.md#qđ-001)

## P-002

**Xe bị che khuất hơn một nửa**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** §3.4 — chỉ nói về vật thể bị cắt ở mép ảnh, không nói về bị che
- **Người phát hiện:** @thanh-vien-c · dd/mm/yyyy
- **Link CVAT:**
  - https://cvat.example.com/tasks/12/jobs/103?frame=8 — ô tô sau xe buýt, lộ khoảng 30%
  - https://cvat.example.com/tasks/12/jobs/103?frame=64 — xe máy sau cột điện, lộ khoảng 50%
- **Mô tả:** Không rõ có gán nhãn vật thể bị che không, và nếu có thì box ôm phần nhìn thấy
  hay ôm cả phần ước lượng bị che.
- **Các cách hiểu:**
  1. Bỏ qua khi lộ dưới 50%.
  2. Luôn gán, box chỉ ôm phần nhìn thấy.
  3. Luôn gán, box ôm cả phần ước lượng.
- **Xử lý tạm trong lúc chờ:** dừng job 103, chuyển sang job khác ít ca che khuất.
- **Kết quả:** ↗️ Đã hỏi BTC ngày dd/mm/yyyy, chờ trả lời.

## P-003

**Phải vẽ lại box y hệt qua nhiều frame liên tiếp**

- **Loại:** Pain point công cụ
- **Mục guideline:** —
- **Người phát hiện:** @thanh-vien-d · dd/mm/yyyy
- **Link CVAT:** https://cvat.example.com/tasks/12/jobs/105?frame=200 — frame 200–260, xe đỗ không di chuyển
- **Mô tả:** Ảnh chụp liên tiếp từ camera cố định. Xe đỗ bên đường xuất hiện y nguyên ở hàng chục
  frame, annotator phải vẽ lại ở từng frame. Ước tính chiếm ~40% thời gian job 105.
- **Hướng đang cân nhắc:**
  1. Dùng chế độ *Track* sẵn có của CVAT — cần thử xem có hợp với dữ liệu dạng ảnh rời không.
  2. Viết script đọc file export của CVAT, nhân box sang các frame kế tiếp, rồi import lại.
- **Kết quả:** 🗣️ Đang bàn. Nếu chọn hướng 2 thì đổi trạng thái sang 🛠️ và làm trong
  [`source-tool/`](source-tool/).

## P-004

**Khó phân biệt `truck` và `bus`**

- **Loại:** Guideline mơ hồ
- **Mục guideline:** — (cần bổ sung)
- **Người phát hiện:** Đinh Đức Hiếu · 12/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=22 — 16 `truck` trong một frame
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=34 — có cả `bus` lẫn `truck`
- **Mô tả:** Một số xe (xe khách nhỏ, xe tải thùng kín) nhìn từ xa hoặc từ phía sau không rõ là chở người hay chở hàng.
- **Các cách hiểu:**
  1. Theo công dụng: chở người là `bus`, chở hàng là `truck`.
  2. Theo hình dáng: có cửa sổ hành khách dọc thân là `bus`, còn lại là `truck`.
- **Xử lý tạm trong lúc chờ:** gán theo cách 2, ghi lại link frame để rà lại sau.
- **Cập nhật 15/11/2026 (rà CVAT):** job 890 đã vẽ lại nên frame 22 nay chỉ còn 1 `truck` (không còn 16). Các frame có
  cả `bus` lẫn `truck` để đối chiếu: [890 frame 34](https://cvat.edufun.ai/tasks/208/jobs/890?frame=34),
  [892 frame 66](https://cvat.edufun.ai/tasks/208/jobs/892?frame=66), [893 frame 84](https://cvat.edufun.ai/tasks/208/jobs/893?frame=84).
- **Kết quả:** ✅ Hoàn thành theo commit `0a23091` ngày 15/11/2026.

## P-005

**Đèn giao thông nhỏ, mờ nhưng vẫn thấy tín hiệu thì có gán không**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 12/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:** (bổ sung khi rà CVAT ngày 15/11/2026)
  - https://cvat.edufun.ai/tasks/68/jobs/188?frame=35 — box `traffic light` chỉ 6 × 12 px
  - https://cvat.edufun.ai/tasks/68/jobs/191?frame=91 — hai box `traffic light` cỡ 7 × 7,5 px
  - Job 188 có 25 box `traffic light`, cạnh ngắn trung vị chỉ 15 px; job 191 có 29 box, trung vị 14,5 px.
- **Mô tả:** Đèn ở xa chỉ vài pixel, hình đèn mờ nhưng vẫn thấy màu tín hiệu. Không rõ có cần vẽ polygon `traffic_light` không, và có ngưỡng kích thước tối thiểu không.
- **Các cách hiểu:**
  1. Thấy tín hiệu là gán, dù nhỏ.
  2. Chỉ gán khi đèn lớn hơn một ngưỡng (ví dụ cạnh ngắn ≥ 5 px).
- **Xử lý tạm trong lúc chờ:** gán nếu thấy rõ màu tín hiệu.
- **Kết quả:** ✅ Hoàn thành theo commit `0a23091` ngày 15/11/2026.

## P-006

**`area/direct` (drivable) hay `area/alternative`**

- **Loại:** Guideline mơ hồ
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 12/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=21 — job 890 có 1 `area/alternative`, không có `area/direct` nào
- **Mô tả:** Task 208 có hai nhãn vùng lái xe. Không rõ ranh giới giữa làn xe đang đi (`direct`) và làn có thể chuyển sang (`alternative`), cũng không rõ hai nhãn này có vẽ chồng lên `road` không, hay có bắt buộc vẽ ở mọi frame không.
- **Các cách hiểu:**
  1. Vẽ cả hai ở mọi frame có đường, chồng lên `road`.
  2. Chỉ vẽ khi thấy rõ vạch chia làn.
  3. Không dùng hai nhãn này cho bài segmentation.
- **Xử lý tạm trong lúc chờ:** chưa vẽ thêm, chờ chốt.
- **Cập nhật 15/11/2026 (rà CVAT):** Bài segmentation (job 889–893) hiện không còn shape `area/*` nào. Bài bbox (task 68) thì dùng cả hai:
  job 188 và 191 có `area/direct` ở đủ 40/40 frame, `area/alternative` ở 16 frame. Có frame vẽ **hai** `area/direct`
  ([188 frame 20](https://cvat.edufun.ai/tasks/68/jobs/188?frame=20)), có frame vẽ `alternative` hai bên một `direct`
  ([188 frame 35](https://cvat.edufun.ai/tasks/68/jobs/188?frame=35)) — cần chốt thêm: mỗi frame được bao nhiêu `area/direct`.
  Cách hiểu 3 có vẻ đúng với thực tế đang làm.
- **Kết quả:** ✅ Hoàn thành theo commit `0a23091` ngày 15/11/2026.

## P-007

**Nhãn trùng tên và nhãn lane không thống nhất dạng vẽ**

- **Loại:** Guideline mâu thuẫn
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 14/11/2026 (rà job 890)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=20 — có cả `traffic sign` lẫn `traffic_sign`, và 4 box (`truck`, `traffic_sign`)
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=21 — có cả `traffic light` lẫn `traffic_light`; `lane/double yellow` vẽ polygon
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=27 — `lane/double yellow` vẽ polyline
- **Mô tả:** Task 208 có hai bộ tên nhãn cho cùng một vật: `traffic light`/`traffic_light`, `traffic sign`/`traffic_sign`, `pedestrian`/`person`. Khi export sẽ thành hai lớp riêng. Bộ có dấu cách có thuộc tính `occluded`/`truncated`, bộ gạch dưới thì không. Ngoài ra nhãn lane đang vẽ lẫn polygon và polyline, và một số đối tượng trong bài segmentation lại vẽ bằng box.
- **Các cách hiểu:**
  1. Dùng bộ gạch dưới (khớp danh sách nhãn trong nhật ký), bỏ thuộc tính `occluded`/`truncated` cho đèn và biển.
  2. Dùng bộ có dấu cách để giữ thuộc tính.
  3. Nhãn lane: vạch kẻ vẽ polyline, `lane/crosswalk` vẽ polygon. Bài segmentation không dùng box.
- **Xử lý tạm trong lúc chờ:** không tạo thêm shape bằng tên nhãn chưa chốt; ghi frame bị lẫn để sửa hàng loạt sau khi chốt.
- **Cập nhật 15/11/2026 (rà CVAT):** Job 890 đã được vẽ lại toàn bộ bằng mask (178 mask, hết box/polyline), nhưng lẫn tên vẫn còn ở job khác:
  - https://cvat.edufun.ai/tasks/208/jobs/893 — 1 `traffic light` + 3 `traffic sign` lẫn với 3 `traffic_light` + 5 `traffic_sign`
  - https://cvat.edufun.ai/tasks/208/jobs/889?frame=1 — 2 `traffic sign` cạnh 1 `traffic_sign` và 2 `traffic_light`
  - https://cvat.edufun.ai/tasks/208/jobs/891?frame=43 — chỉ dùng bộ có dấu cách (`traffic light`, `traffic sign`, `pedestrian`)
  - https://cvat.edufun.ai/tasks/68/jobs/191?frame=82 — bài bbox lại có 4 box `traffic_light` (bộ của bài segmentation)
  - Nhận xét: đa số job segmentation dùng bộ gạch dưới + `person`; bài bbox dùng bộ có dấu cách + `pedestrian`. Chia theo bài là cách tự nhiên nhất.
- **Kết quả:** ✅ Hoàn thành — tên nhãn: [QĐ-003](so-quyet-dinh.md#qđ-003); dạng vẽ lane: [QĐ-004](so-quyet-dinh.md#qđ-004), hiệu lực từ 15/11/2026.

## P-008

**Hai chỗ đánh dấu che khuất: cờ `occluded` của CVAT và thuộc tính `occluded` của nhãn**

- **Loại:** Guideline mơ hồ
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/68/jobs/188?frame=20 — 81 box bật **cả hai** (cờ và thuộc tính khớp nhau)
  - https://cvat.edufun.ai/tasks/68/jobs/191?frame=80 — 19 box chỉ bật **cờ** CVAT, thuộc tính `occluded` của mọi box đều `false`
  - https://cvat.edufun.ai/tasks/208/jobs/891?frame=41 — 12 box `car` chỉ bật **thuộc tính**, cờ CVAT tắt
- **Mô tả:** CVAT có sẵn nút "occluded" trên mỗi shape, đồng thời các nhãn có dấu cách lại có thuộc tính
  checkbox `occluded`. Mỗi annotator dùng một chỗ. Khi export, tuỳ định dạng mà chỉ một trong hai được giữ, nên cùng
  một xe bị che có thể ra `occluded=true` ở job này và `false` ở job khác.
- **Các cách hiểu:**
  1. Chỉ dùng thuộc tính `occluded` của nhãn (nằm trong schema, export ra mọi định dạng có attribute).
  2. Chỉ dùng cờ CVAT (bấm nhanh, nhưng nhãn gạch dưới không có thuộc tính đi kèm để đối chiếu).
  3. Bật cả hai, giữ khớp nhau (như job 188) — chính xác nhưng tốn gấp đôi thao tác.
- **Xử lý tạm trong lúc chờ:** bật cả hai cho tới khi chốt, để sau này lọc theo cách nào cũng không mất dữ liệu.
- **Kết quả:** ✅ Hoàn thành — [QĐ-005](so-quyet-dinh.md#qđ-005), hiệu lực từ 15/11/2026.

## P-009

**Mỗi người bật `occluded` / `truncated` theo một ngưỡng khác nhau**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/68/jobs/188 — 66/130 `car` (51%) bị đánh `occluded`, 15 `car` bị đánh `truncated`
  - https://cvat.edufun.ai/tasks/68/jobs/191 — 15/55 `car` (27%) có cờ che khuất, **0** box nào `truncated`
- **Mô tả:** Hai job cùng loại cảnh đô thị nhưng tỉ lệ `occluded` chênh gần gấp đôi và một job không có
  `truncated` nào. Khả năng cao là khác ngưỡng giữa người gán (bị che một chút đã bật, hay phải che nhiều mới bật),
  không phải khác dữ liệu. Cùng gốc với [P-008](#p-008).
- **Các cách hiểu:**
  1. Bị che bất kỳ phần nào nhìn thấy được là `occluded`; chạm mép ảnh là `truncated`.
  2. Chỉ bật khi bị che / bị cắt từ một ngưỡng (ví dụ ≥ 20% diện tích ước lượng).
- **Xử lý tạm trong lúc chờ:** gán theo cách 2 với ngưỡng 20%, ghi frame nghi ngờ.
- **Kết quả:** ✅ Hoàn thành — [QĐ-005](so-quyet-dinh.md#qđ-005), hiệu lực từ 15/11/2026.

## P-010

**Segmentation: bỏ trống bao nhiêu pixel thì được**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT, tính độ phủ từng frame)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/891?frame=40 — 58,9% ảnh chưa có nhãn
  - https://cvat.edufun.ai/tasks/208/jobs/889?frame=2 — 51,6% chưa có nhãn
  - https://cvat.edufun.ai/tasks/208/jobs/893?frame=82 — 46,7% chưa có nhãn
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=27 — chỉ 0,9% trống (đối chiếu: frame làm kỹ)
- **Mô tả:** Tỉ lệ pixel chưa gán dao động từ 0% đến gần 60% giữa các frame, kể cả trong job đã chuyển
  sang `validation` (890 có frame 30 trống 31%, 893 có frame 81 trống 40,7%). Guideline không nói có phải phủ kín ảnh
  không, và phần không thuộc 19 lớp (nắp capo xe ghi hình, vật lạ trên đường) thì để trống hay gán lớp gần nhất.
- **Các cách hiểu:**
  1. Phủ kín: mọi pixel phải thuộc một lớp.
  2. Chỉ bắt buộc lớp "vật thể" (`car`, `person`…), lớp nền (`sky`, `building`, `vegetation`) vẽ được bao nhiêu thì vẽ.
  3. Phủ mọi pixel thuộc 19 lớp; phần không thuộc lớp nào thì để trống có chủ đích.
- **Xử lý tạm trong lúc chờ:** theo cách 3; reviewer ghi lại frame trống > 10% để xem lại.
- **Kết quả:** ✅ Hoàn thành — [QĐ-006](so-quyet-dinh.md#qđ-006), hiệu lực từ 15/11/2026.

## P-011

**Segmentation: mask/polygon chồng lấn nhau**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/891?frame=41 — 7,8% diện tích ảnh thuộc từ hai shape trở lên
  - https://cvat.edufun.ai/tasks/208/jobs/889?frame=0 — 2,8% chồng lấn
  - https://cvat.edufun.ai/tasks/208/jobs/892?frame=72 — 2,4% chồng lấn
- **Mô tả:** Ở bài semantic segmentation mỗi pixel chỉ có một lớp. Khi hai shape chồng nhau, lớp cuối cùng của
  pixel phụ thuộc thứ tự z-order lúc export — tức là phụ thuộc vào việc ai vẽ trước, không phải vào guideline. Job 890
  và 893 gần như không chồng (0%), nên đây là thói quen vẽ, không phải giới hạn của công cụ.
- **Các cách hiểu:**
  1. Cấm chồng lấn: vật ở trước "khoét" vật ở sau.
  2. Cho chồng, quy định thứ tự z-order: vật thể nằm trên lớp nền.
- **Xử lý tạm trong lúc chờ:** vẽ vật ở trước sau cùng (z-order cao nhất) để export ra đúng.
- **Cập nhật 15/11/2026:** guideline segmentation V1 đã nói rõ "Hai class khác nhau không được cùng chiếm một pixel".
  Đã sửa job 889: vật ở gần camera giữ pixel, vùng nền bị khoét chuyển thành mask. Còn lại 0–2 px chồng lấn mỗi frame
  (sai số làm tròn ở biên polygon).
- **Kết quả:** ✅ Hoàn thành — [QĐ-006](so-quyet-dinh.md#qđ-006), hiệu lực từ 15/11/2026.

## P-012

**Segmentation trộn mask, polygon và box**

- **Loại:** Guideline mâu thuẫn
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/889?frame=0 — toàn bộ 69 shape của job là polygon
  - https://cvat.edufun.ai/tasks/208/jobs/891?frame=41 — 21 box (`car`, `bus`, `traffic light`, `traffic sign`) trong bài segmentation
  - https://cvat.edufun.ai/tasks/208/jobs/892?frame=61 — 4 `fence` vẽ polygon; frame 63 có 2 `sky` polygon; còn lại cả job là mask
  - Job 890, 893: 100% mask
- **Mô tả:** Cùng một task segmentation, mỗi job dùng một dạng shape. Mask và polygon đều ra được mặt nạ khi export,
  nhưng box thì không mô tả được biên vật thể — 21 box ở job 891 frame 41 thực chất là nhãn chưa làm xong.
  Phần box đã được ghi ở [P-007](#p-007); mục này tách riêng để chốt dạng shape cho cả bài.
- **Các cách hiểu:**
  1. Chỉ dùng mask (brush) — đồng nhất với 890, 892, 893.
  2. Cho phép cả mask và polygon, cấm box.
- **Xử lý tạm trong lúc chờ:** không vẽ thêm box trong task 208; box cũ đánh dấu để vẽ lại.
- **Cập nhật 15/11/2026:** guideline segmentation V1 cho phép Mask/Brush, và Polygon cho vùng lớn biên rõ; không nói
  tới box hay polyline. Vậy cách hiểu 2 khớp guideline. Job 889 sau khi sửa chồng lấn có 41 polygon + 28 mask, và 5 nhãn
  `traffic sign` đã đổi thành `traffic_sign`.
- **Kết quả:** ✅ Hoàn thành — [QĐ-006](so-quyet-dinh.md#qđ-006), hiệu lực từ 15/11/2026.

## P-013

**Lớp nền bị vật khác cắt thành nhiều vùng rời: một shape hay nhiều shape**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/893?frame=92 — 4 shape `building`, 2 shape `vegetation`
  - https://cvat.edufun.ai/tasks/208/jobs/892?frame=63 — 3 shape `sky`
  - https://cvat.edufun.ai/tasks/208/jobs/890 — mỗi lớp nền chỉ đúng một mask mỗi frame
- **Mô tả:** Toà nhà bị cột điện cắt đôi, bầu trời bị cây chia làm nhiều mảng. Có người gộp thành một mask, có
  người vẽ mỗi mảng một shape. Với semantic segmentation kết quả export như nhau, nhưng reviewer khó đếm và dễ tưởng
  là shape bị trùng.
- **Các cách hiểu:**
  1. Mỗi lớp nền một shape duy nhất mỗi frame.
  2. Thoải mái nhiều shape, miễn là không chồng lấn.
- **Xử lý tạm trong lúc chờ:** theo cách 2.
- **Kết quả:** ✅ Hoàn thành — [QĐ-006](so-quyet-dinh.md#qđ-006), hiệu lực từ 15/11/2026.

## P-014

**Người đang đi xe đạp / xe máy: `person` hay `rider`**

- **Loại:** Guideline mơ hồ
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/892?frame=73 — có `rider`, `person` và `bicycle` cùng frame
  - https://cvat.edufun.ai/tasks/208/jobs/892?frame=71 — `motorcycle` đi kèm `person`, không có `rider`
  - https://cvat.edufun.ai/tasks/208/jobs/890?frame=28 — `motorcycle` không có người nào được gán
  - https://cvat.edufun.ai/tasks/68/jobs/188 — 4 `bicycle` nhưng chỉ 2 `rider`
- **Mô tả:** Cả hai task đều có nhãn `rider`, nhưng cả task 208 chỉ có đúng 1 mask `rider` (job 892), trong khi có
  8 `bicycle`/`motorcycle`. Người trên xe lúc thì gán `person`, lúc thì không gán. Không rõ người dắt xe, người đứng
  cạnh xe đỗ thì tính là gì.
- **Các cách hiểu:**
  1. Người đang ngồi/đạp trên xe là `rider`; đi bộ, dắt xe, đứng cạnh xe là `person` / `pedestrian`.
  2. Mọi người đều là `person`, bỏ nhãn `rider`.
- **Xử lý tạm trong lúc chờ:** theo cách 1 (giống quy ước Cityscapes mà bộ 19 lớp này lấy theo).
- **Kết quả:** ✅ Hoàn thành — [QĐ-007](so-quyet-dinh.md#qđ-007), hiệu lực từ 15/11/2026.

## P-015

**Polyline làn đường chỉ có 2 điểm, không bám đường cong**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/68/jobs/188?frame=20 — `lane/road curb` vẽ bằng 2 điểm
  - https://cvat.edufun.ai/tasks/68/jobs/191?frame=82 — `lane/road curb` 2 điểm
  - https://cvat.edufun.ai/tasks/68/jobs/191?frame=85 — `lane/crosswalk` vẽ polygon, các frame khác vẽ polyline
- **Mô tả:** Job 188 có 21/59 polyline chỉ 2 điểm, job 191 có 15/60. Với vạch thẳng thì đủ, nhưng bó vỉa và vạch
  ở khúc cua bị nắn thành đoạn thẳng, lệch khỏi vạch thật hàng chục pixel ở giữa. `lane/crosswalk` thì 10 polyline
  2 điểm ở job 188 — chỉ là một đường ngang, không thể hiện vùng vạch qua đường.
- **Các cách hiểu:**
  1. Bao nhiêu điểm cũng được, miễn đúng hướng.
  2. Đủ điểm để đường vẽ không lệch vạch thật quá vài pixel; crosswalk vẽ polygon.
- **Xử lý tạm trong lúc chờ:** đường cong thêm điểm; crosswalk giữ nguyên, chờ chốt.
- **Kết quả:** ✅ Hoàn thành — [QĐ-004](so-quyet-dinh.md#qđ-004), hiệu lực từ 15/11/2026.

## P-016

**Nhật ký ghi 100% nhưng CVAT chỉ có nhãn ở vài frame**

- **Loại:** Pain point công cụ
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 15/11/2026 (rà CVAT)
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/208/jobs/889 — chỉ frame 0–2 có nhãn (3/20)
  - https://cvat.edufun.ai/tasks/208/jobs/891 — chỉ frame 40–44 có nhãn (5/20)
- **Mô tả:** Bản nhật ký tuần 01 trước ngày 15/11 ghi job 889 và 891 "✅ 100%", nhưng trên CVAT ngày 15/11 chỉ có nhãn ở 3 và 5 frame.
  Có thể (a) chưa bấm *Save* nên mất phần đã vẽ, (b) đánh giá tiến độ bằng mắt thay vì số liệu, hoặc (c) còn đang làm.
  Cả hai job vẫn ở stage `annotation`, trạng thái `in progress`.
- **Hướng đang cân nhắc:**
  1. Nhắc *Ctrl+S* thường xuyên, bật auto-save trong Settings của CVAT.
  2. Viết script nhỏ trong [`source-tool/`](source-tool/) gọi API CVAT, đếm frame có nhãn của từng job để điền nhật ký.
- **Kết quả:** ✅ Hoàn thành — [QĐ-008](so-quyet-dinh.md#qđ-008), hiệu lực từ 15/11/2026.

## P-017

**Mặt quá nhỏ / ảnh tối, không đặt được 50 điểm trong sai số ±5 px**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 17/11/2026 (issue trên CVAT)
- **Người phụ trách:** Nguyễn Hoài Nam (tác giả commit `33e0cda`, 19/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=35 — ảnh hồng ngoại, người lái cúi đọc giấy, đeo kính; phóng to quá mờ để xác định khoé mắt, bờ mi, bờ môi
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=39 — ảnh 512×424, mặt chỉ khoảng 35 px, đeo kính, quay nghiêng
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=40 — ảnh tối, người lái ngả ra sau, mặt nghiêng mạnh và rất nhỏ
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=48 — ảnh tối, mặt nghiêng mạnh, tay đưa lên gần mặt
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=58 — người lái nằm nghiêng, mặt sát mép phải và bị cắt, ảnh tối
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=59 — mặt khoảng 30 px, nghiêng 3/4
  - https://cvat.edufun.ai/tasks/454/jobs/1881?frame=92 — `G04_093.jpg`: ảnh mờ, không thấy rõ nét viền môi ngoài và môi trong (bổ sung 22/11/2026)
- **Mô tả:** Ảnh 512×424, mặt người lái chỉ 30–35 px, nhiều ảnh tối. Phóng to thì vỡ hạt, không xác định được vị trí
  điểm trong sai số ±5 px. Guideline chưa nói mặt nhỏ / mờ tới mức nào thì vẫn phải gán.
- **Các cách hiểu:**
  1. Vẫn gán đủ 7 skeleton, điểm không chắc đánh `occluded`.
  2. Chỉ gán phần xác định được, phần còn lại `outside`.
  3. Đặt ngưỡng kích thước mặt; nhỏ hơn ngưỡng thì bỏ qua frame.
- **Xử lý tạm trong lúc chờ:**
- **Kết quả:** ✅ Hoàn thành theo commit `33e0cda` ngày 19/11/2026.

## P-018

**Mắt, lông mày bị che (tay, kính, mặt nghiêng): `occluded` hay `outside`**

- **Loại:** Guideline mơ hồ
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 17/11/2026 (issue trên CVAT)
- **Người phụ trách:** Nguyễn Hoài Nam (tác giả commit `33e0cda`, 19/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=42 — mặt nghiêng 3/4, đeo kính, mắt sau tròng kính bị mờ
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=45 — người lái đưa tay che mắt, lông mày và mắt bị tay che
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=53 — mặt nghiêng hẳn (profile), tròng kính nhìn từ cạnh che mất mắt, không phân biệt được lông mày trái/phải
- **Mô tả:** Mắt và lông mày vẫn nằm trong ảnh nhưng bị vật khác che, hoặc bị chính khuôn mặt che khi nghiêng.
  Chưa rõ khi nào đánh `occluded` (ước lượng vị trí) và khi nào đánh `outside` (bỏ điểm).
- **Các cách hiểu:**
  1. Bị vật che (tay, kính) → `occluded`, ước lượng vị trí; bị chính mặt che khi nghiêng → `outside`.
  2. Không thấy được thì đều `outside`.
- **Xử lý tạm trong lúc chờ:**
- **Kết quả:** ✅ Hoàn thành theo commit `33e0cda` ngày 19/11/2026.

## P-019

**Gần như không thấy mặt: bỏ qua frame hay gán `outside` từng skeleton**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Đinh Đức Hiếu · 17/11/2026 (issue trên CVAT)
- **Người phụ trách:** Nguyễn Hoài Nam (tác giả commit `33e0cda`, 19/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=46 — người lái cúi gằm, tóc che gần hết mặt
  - https://cvat.edufun.ai/tasks/454/jobs/1879?frame=40 — mặt nghiêng mạnh, rất nhỏ; hỏi gán `outside` từng skeleton hay bỏ qua frame
  - https://cvat.edufun.ai/tasks/454/jobs/1881?frame=112 — `G04_113.jpg`: người lái quay mặt đi; hỏi có được đánh `outside` toàn bộ không (bổ sung 22/11/2026)
- **Mô tả:** Khi gần như không nhìn thấy mặt, chưa rõ có tính là "không có mặt" để bỏ qua frame, hay vẫn phải tạo đủ
  7 skeleton với các điểm `outside`. Frame 46 cần mentor xác nhận.
- **Các cách hiểu:**
  1. Coi là không có mặt, không gán gì cho frame.
  2. Vẫn tạo 7 skeleton, toàn bộ điểm không thấy đánh `outside`.
- **Xử lý tạm trong lúc chờ:**
- **Kết quả:** ✅ Hoàn thành theo commit `33e0cda` ngày 19/11/2026.

## P-020

**Pose: ảnh tối, nhoè, không phân biệt được người lái với ghế — bỏ frame hay gán toàn bộ Outside**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** HumanPose-17 §4 — "Ảnh thiếu sáng, mờ, nhòe: chủ động nội suy, bàn với team"; §4 — "Không có người lái thì bỏ qua"
- **Người phát hiện:** Đinh Đức Hiếu · 17/11/2026 (issue `LOW_VISIBILITY` trên CVAT)
- **Người phụ trách:** Nguyễn Quốc Thắng (tác giả commit `ce14411`, 19/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/383/jobs/1527?frame=34 — ảnh hồng ngoại tối, nhoè chuyển động, chỉ thấy một cánh tay giơ lên và phần áo
- **Mô tả:** Không xác định được đầu, vai, hông, gối của người lái. Guideline chỉ nói "nội suy hợp lý" cho ảnh mờ và "bỏ qua"
  khi không có người lái, nhưng không nói trường hợp có người lái mà không nhìn ra được. Hiện frame 34 đã có skeleton
  dù issue ghi "chưa gán". Cùng kiểu với [P-019](#p-019) (task face), nhưng khác guideline nên cần chốt riêng.
- **Các cách hiểu:**
  1. Vẫn tạo 1 skeleton đủ 17 điểm; điểm suy ra được (cánh tay) đánh Visible/Occluded, còn lại Outside.
  2. Coi như không nhìn thấy người lái, bỏ qua frame.
- **Xử lý tạm trong lúc chờ:** giữ skeleton hiện có, team vote theo §5 rồi gửi mentor chốt.
- **Kết quả:** ✅ Hoàn thành theo commit `ce14411` ngày 19/11/2026.

## P-021

**Pose: ảnh có 3 cỡ khác nhau, guideline ghi 960 × 540 — sai số ±5 / ±20 px tính theo cỡ nào**

- **Loại:** Guideline mâu thuẫn
- **Mục guideline:** HumanPose-17 §1 — "Ảnh 960 x 540 pixel"; §2 — sai số ±5 px (visible), ±20 px (occluded)
- **Người phát hiện:** Nguyễn Quốc Thắng · 19/11/2026 (rà CVAT)
- **Người phụ trách:** Nguyễn Quốc Thắng (tác giả commit `ce14411`, 19/11/2026)
- **Link CVAT:**
  - https://cvat.edufun.ai/tasks/383/jobs/1528?frame=64 — ảnh 512 × 424, xoay 90°, vai rộng khoảng 69 px
  - https://cvat.edufun.ai/tasks/383/jobs/1528?frame=63 — ảnh 960 × 540, xoay 90°
  - https://cvat.edufun.ai/tasks/383/jobs/1528?frame=60 — ảnh 1280 × 1024, vai rộng khoảng 305 px
- **Mô tả:** Task 383 trộn ảnh 512 × 424, 960 × 540 và 1280 × 1024, nhiều ảnh bị xoay 90°. Sai số cố định ±5 px ở ảnh
  512 × 424 rộng tương đương ±12 px ở ảnh 1280 × 1024, nên cùng một mức lệch có ảnh đạt, có ảnh không.
- **Các cách hiểu:**
  1. Áp dụng ±5 / ±20 px theo pixel thật của từng ảnh.
  2. Quy đổi sai số theo tỉ lệ cỡ ảnh so với 960 × 540.
- **Xử lý tạm trong lúc chờ:** reviewer áp dụng ±5 / ±20 px theo pixel thật; ghi lại frame nghi ngờ.
- **Kết quả:** ✅ Hoàn thành theo commit `ce14411` ngày 19/11/2026.

## P-022

**Có gán nhãn riêng cho xe tự hành trong dữ liệu 3D Cuboid không**

- **Loại:** Guideline chưa nói tới
- **Mục guideline:** —
- **Người phát hiện:** Nguyễn Quang Thức · 26/11/2026 (rà task 636 trên CVAT)
- **Người phụ trách:** Nguyễn Quang Thức
- **Link CVAT:** [task 636](https://cvat.edufun.ai/tasks/636)
- **Mô tả:** Trong dữ liệu 3D Cuboid của task 636, cần xác định xe tự hành/chủ thể mang cảm biến có phải là một đối tượng cần tạo cuboid riêng hay không.
- **Các cách hiểu:**
  1. Gán thêm một nhãn riêng cho xe tự hành.
  2. Không gán nhãn riêng cho xe tự hành; chỉ gán các đối tượng giao thông cần nhận diện theo schema của task. **Chọn.**
- **Quyết định áp dụng:** Không gán nhãn riêng cho xe tự hành.
- **Kết quả:** ✅ Hoàn thành — [QĐ-009](so-quyet-dinh.md#qđ-009), hiệu lực từ 26/11/2026.

## P-023

**Point cloud quá tối, khó nhìn rõ đối tượng khi thao tác 3D Cuboid**

- **Loại:** Pain point công cụ
- **Mục guideline:** —
- **Người phát hiện:** Nguyễn Quang Thức · 26/11/2026 (rà task 636 trên CVAT)
- **Người phụ trách:** Nguyễn Quang Thức
- **Link CVAT:** [task 636](https://cvat.edufun.ai/tasks/636)
- **Mô tả:** Khi làm việc ở chế độ 3D Cuboid, point cloud hiển thị quá tối ở một số cảnh nên khó nhận diện
  hình dạng và vị trí đối tượng. CVAT chưa có điều khiển riêng trong khu vực Appearance để tăng độ sáng point cloud
  mà không làm thay đổi ảnh camera.
- **Hướng đang cân nhắc:**
  1. Tăng độ sáng toàn bộ giao diện hoặc ảnh camera — làm sai độ sáng các thành phần khác. Loại.
  2. Tạo tiện ích hiển thị riêng trong Appearance, chỉ điều chỉnh brightness của canvas point cloud chính — **Chọn.**
- **Xử lý tạm trong lúc chờ:** tăng độ sáng màn hình hoặc điều chỉnh thủ công, nhưng không ổn định giữa các máy.
- **Quyết định áp dụng:** Dùng tiện ích `3DCuboidChill` để điều chỉnh `Point cloud brightness` từ 100% đến 300%.
- **Kết quả:** ✅ Hoàn thành — [QĐ-010](so-quyet-dinh.md#qđ-010), hiệu lực từ 26/11/2026.

---

## Mẫu để copy

```markdown
## P-NNN

**Tóm tắt một dòng**

- **Loại:** Guideline chưa nói tới | Guideline mơ hồ | Guideline mâu thuẫn | Pain point công cụ
- **Mục guideline:** §
- **Người phát hiện:** @ · dd/mm/yyyy
- **Link CVAT:** (bỏ trống nếu không có)
  - https://…/tasks/<id>/jobs/<id>?frame=<n> — frame này có gì
- **Mô tả:**
- **Các cách hiểu:** (với pain point công cụ thì ghi **Hướng đang cân nhắc:**)
  1.
  2.
- **Xử lý tạm trong lúc chờ:**
- **Kết quả:** 🔴 Mở
```

Nhớ thêm một dòng vào bảng **Danh sách** ở đầu file.
