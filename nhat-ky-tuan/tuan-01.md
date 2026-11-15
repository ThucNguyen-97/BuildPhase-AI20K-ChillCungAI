# Nhật ký tuần 01 · 10/11 – 12/11/2026


**Lead tuần này:** Đinh Đức Hiếu (task 208), Doãn Thị Phương Thảo (task 68)
**Dữ liệu / task CVAT:** Ảnh giao thông đô thị — segmentation: [task 208](https://cvat.edufun.ai/tasks/208) (job 889–893) · bbox: [task 68](https://cvat.edufun.ai/tasks/68) (job 187–191)
**Số liệu lấy từ CVAT ngày:** 15/11/2026, tính theo số frame có ít nhất một shape ([QĐ-008](../so-quyet-dinh.md#qđ-008))

## Thành viên và phân công

| Thành viên | Vị trí | Phân công tuần này |
|---|---|---|
| Đinh Đức Hiếu | Lead task 208 (job 889–893) · Annotator · Reviewer | Gán job 890, 188; review job 893, 191 |
| Doãn Thị Phương Thảo | Lead task 68 (job 187–191) · Annotator · Reviewer | Gán job 889, 187; review job 890, 188 |
| Nguyễn Quốc Thắng | Annotator · Reviewer | Gán job 891, 189; review job 889, 187 |
| Nguyễn Hoài Nam | Annotator · Reviewer | Gán job 892, 190; review job 891, 189 |
| Nguyễn Quang Thức | Annotator · Reviewer | Gán job 893, 191; review job 892, 190 |

Review xoay vòng: mỗi người review job của người đứng trước trong bảng. Job của Nguyễn Quang Thức (893, 191)
vòng lại cho Đinh Đức Hiếu, nên không ai review job do chính mình gán.

> **Cần kiểm lại:** trên CVAT, job 889 và 890 được giao (assignee) cho **cùng một tài khoản**, job 188, 191 và 893
> cũng cùng một tài khoản — không khớp bảng trên (889 ≠ 890 người gán, 188 ≠ 191 người gán).
> Lead chỉnh assignee trên CVAT hoặc sửa lại bảng này.

## Công việc

| # | Nội dung công việc | Annotator | Reviewer | Hoàn thành | Ghi chú |
|---|---|---|---|---|---|
| 1 | Job 187 — 20 ảnh, bbox `pedestrian` / `rider` / `car` / `truck` / `bus` / `motorcycle` / `bicycle` / `traffic light` / `traffic sign`, vùng `area/direct` / `area/alternative`, vạch `lane/*` | Doãn Thị Phương Thảo | Nguyễn Quốc Thắng | 🟡 20/20 frame | Đang review (stage validation) |
| 2 | Job 188 — 20 ảnh, cùng nhãn | Đinh Đức Hiếu | Doãn Thị Phương Thảo | 🟡 20/20 frame | Gán xong, chưa nộp review (stage `annotation`) |
| 3 | Job 189 — 20 ảnh, cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | 🟡 20/20 frame | Gán xong, chưa nộp review (stage `annotation`) |
| 4 | Job 190 — 20 ảnh, cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | 🟡 20/20 frame  |Gán xong, chưa nộp review (stage `annotation`)|
| 5 | Job 191 — 20 ảnh, cùng nhãn | Nguyễn Quang Thức | Đinh Đức Hiếu | 🟡 20/20 frame | Gán xong nhưng job vẫn ở trạng thái `new`, chưa nộp review |
| 6 | Job 889 — 20 ảnh, segmentation `road` / `sidewalk` / `building` / `wall` / `fence` / `pole` / `traffic_light` / `traffic_sign` / `vegetation` / `terrain` / `sky` / `person` / `rider` / `car` / `truck` / `bus` / `train` / `motorcycle` / `bicycle` | Doãn Thị Phương Thảo | Nguyễn Quốc Thắng | 🟡 20/20 frame | 15/11: sửa chồng lấn + tên nhãn ở frame 0–2, gán tay (`manual`) thêm frame 3–19 và phần trống frame 0–2 → 430 shape (178 polygon, 252 mask). Biên còn thô, cần người gán chỉnh lại trước khi nộp review |
| 7 | Job 890 — 20 ảnh, cùng nhãn | Đinh Đức Hiếu | Doãn Thị Phương Thảo | 🟡 20/20 frame | Đang review (stage `validation`) |
| 8 | Job 891 — 20 ảnh, cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | 🟡 5/20 frame (25%) | Chỉ frame 40–44 có nhãn, xem [P-016](../problem-backlog.md#p-016) |
| 9 | Job 892 — 20 ảnh, cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | 🟡 20/20 frame | Gán xong, chưa nộp review (stage `annotation`) |
| 10 | Job 893 — 20 ảnh, cùng nhãn | Nguyễn Quang Thức | Đinh Đức Hiếu | 🟡 20/20 frame | Đang review (stage `validation`) |
| 11 | Gom các ca guideline chưa trả lời được trong lúc gán | Đinh Đức Hiếu | — | ✅ 100% | Ra [P-004](../problem-backlog.md#p-004) → [P-006](../problem-backlog.md#p-006) (12/11) |
| 12 | Rà annotation cả 7 job xem được trên CVAT | Đinh Đức Hiếu | — | ✅ 100% | Ra [P-007](../problem-backlog.md#p-007) (14/11), [P-008](../problem-backlog.md#p-008) → [P-016](../problem-backlog.md#p-016) (15/11); đề xuất [QĐ-003](../so-quyet-dinh.md#qđ-003) → [QĐ-008](../so-quyet-dinh.md#qđ-008) |

Mức hoàn thành: ✅ xong **và đã qua review** · 🟡 đang làm (ghi số frame có nhãn) · ⛔ bị chặn (ghi lý do) · ⬜ chưa bắt đầu · ❔ chưa kiểm được

## Tổng kết

- Đã gán: **108 / 200 ảnh (54%)** — tính trên 7 job xem được (108 / 140 ảnh). 60 ảnh của job 187, 189, 190 chưa kiểm được.
- Gán đủ 20/20 frame: 5 job (188, 191, 890, 892, 893). Còn dở: 889 (3/20), 891 (5/20).
- Qua review lần đầu: **0 job**. Đang review: 890, 893. Chưa nộp review: 188, 191, 892.
- Edge case mới: P-004 → P-016 (13 mục), chưa chốt mục nào. Đã có 6 quyết định ở dạng đề xuất (QĐ-003 → QĐ-008), chờ đội họp duyệt.
- P-001 → P-003 và QĐ-001, QĐ-002 là **mục ví dụ của template**, không phải việc của đội.

## Vướng mắc

- [P-004](../problem-backlog.md#p-004): chưa phân biệt được `truck` và `bus` ở một vài ảnh.
- [P-005](../problem-backlog.md#p-005): đèn giao thông nhỏ (6–7 px), mờ nhưng vẫn thấy tín hiệu thì có gán không.
- [P-006](../problem-backlog.md#p-006): phân vân giữa `area/direct` (drivable) và `area/alternative`.
- [P-007](../problem-backlog.md#p-007): hai bộ tên nhãn cho cùng một vật (`traffic light`/`traffic_light`…) vẫn bị dùng lẫn ở job 889, 891, 893, 191.
- [P-008](../problem-backlog.md#p-008), [P-009](../problem-backlog.md#p-009): che khuất đánh ở hai chỗ khác nhau và mỗi người một ngưỡng (job 188: 51% `car` bị che, job 191: 27%).
- [P-010](../problem-backlog.md#p-010) → [P-013](../problem-backlog.md#p-013): bài segmentation chưa thống nhất độ phủ (có frame trống tới 59%), chồng lấn, dạng shape.
- [P-014](../problem-backlog.md#p-014): người trên xe gán `person` hay `rider` — cả task 208 mới có 1 mask `rider`.
- [P-015](../problem-backlog.md#p-015): khoảng 1/3 polyline làn đường chỉ có 2 điểm.
- [P-016](../problem-backlog.md#p-016): bản nhật ký trước ghi 889, 891 xong 100% nhưng CVAT chỉ có nhãn ở 3 và 5 frame.
- Job 890 (đang review): đã vẽ lại toàn bộ bằng mask và chỉ dùng bộ tên gạch dưới, nên các lỗi ghi ngày 14/11 (box lẫn trong bài segmentation, lẫn tên nhãn) không còn. Còn phải sửa:
  - Frame 26, 29, 30, 37 bỏ trống 24–31% ảnh ([P-010](../problem-backlog.md#p-010)).
  - Frame 28 có `motorcycle` nhưng không có người: kiểm xem là xe đỗ hay gán thiếu `rider` ([P-014](../problem-backlog.md#p-014)).

## Kế hoạch tuần 01 buổi 2

- Họp duyệt QĐ-003 → QĐ-008; duyệt xong đổi trạng thái sang *Hiệu lực* và đóng các P tương ứng.
- Gửi mentor câu hỏi về ngưỡng `occluded`/`truncated` (P-009) và cách chia `truck`/`bus` (P-004).
- Xong job 889 (còn 17 frame) và 891 (còn 15 frame).
- Review xong job 890, 893; nộp review job 188, 191, 892.
- Sửa nhãn theo các quyết định đã duyệt (đổi tên nhãn sai bộ, chuyển cờ che khuất sang thuộc tính, vẽ lại box ở 891 frame 41).
- Xin quyền xem job 187, 189, 190 và chỉnh assignee trên CVAT cho khớp bảng phân công.
- Viết script đếm frame có nhãn và % pixel trống qua API CVAT trong [`source-tool/`](../source-tool/) (P-016, QĐ-006).
