# Nhật ký tuần 02 · 16/11 – 22/11/2026

**Lead tuần này:** Nguyễn Hoài Nam (task 454), Nguyễn Quốc Thắng (task 383)
**Dữ liệu / task CVAT:** Ảnh mặt người lái — face landmark skeleton: [task 454 `W2-FACE-G4-T1`](https://cvat.edufun.ai/tasks/454) (150 ảnh `week2-human-face/G04/G04_001.jpg` → `G04_150.jpg`, job 1878–1882, mỗi ảnh 7 skeleton: `longmaytrai`, `longmayphai`, `songmui`, `mattrai`, `matphai`, `moingoai`, `moitrong`) · Ảnh người lái trong cabin xe - HumanPose-17 Body Landmarks: [task 383 `W2-POSE-G4-T1`](https://cvat.edufun.ai/tasks/383) (150 ảnh `week2-human-pose/G04/G04_001.jpg` → `G04_150.jpg`, job 1526–1530, mỗi ảnh 1 skeleton `person_vf17` 17 điểm: 1 Nose · 2/3 Eye · 4/5 Ear · 6/7 Shoulder · 8/9 Elbow · 10/11 Wrist · 12/13 Hip · 14/15 Knee · 16/17 Ankle; số chẵn = R, số lẻ = L)
**Số liệu lấy từ CVAT ngày:** task 454 chốt 22/11/2026 · task 383 chốt 22/11/2026, tính theo số frame có ít nhất một skeleton ([QĐ-008](../so-quyet-dinh.md#qđ-008))

## Thành viên và phân công

| Thành viên | Mã học viên (tài khoản CVAT) | Vị trí | Phân công tuần này |
| --- | --- | --- | --- |
| Nguyễn Hoài Nam | 2A202603186 | Lead task 454 · Annotator · Reviewer | Gán job 1881, 1529; review job 1880, 1528 |
| Nguyễn Quốc Thắng | 2A202603158 | Lead task 383 · Reviewer · Annotator | Gán job 1880, 1528; review job 1878, 1527 |
| Nguyễn Quang Thức | 2A202603116 | Reviewer · Annotator | Gán job 1882, 1530; review job 1881, 1529 |
| Đinh Đức Hiếu | 2A202603327 | Reviewer · Annotator | Gán job 1879, 1527; review job 1882, 1526 |
| Doãn Thị Phương Thảo | 2A202603255 | Reviewer · Annotator | Gán job 1878, 1526; review job 1879, 1530 |

Review xoay vòng, không ai review job do chính mình gán.

## Công việc

| # | Nội dung công việc | Annotator | Reviewer | Hoàn thành | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | [Job 1878](https://cvat.edufun.ai/tasks/454/jobs/1878) — task 454, 30 ảnh (frame 0–29), 7 skeleton mặt | Doãn Thị Phương Thảo (2A202603255) | Nguyễn Quốc Thắng (2A202603158) | ✅ 30/30 frame | Review mở 53 issue; annotator đã sửa theo review, reviewer duyệt lại. Completed |
| 2 | [Job 1879](https://cvat.edufun.ai/tasks/454/jobs/1879) — task 454, 30 ảnh (frame 30–59), cùng nhãn | Đinh Đức Hiếu (2A202603327) | Doãn Thị Phương Thảo (2A202603255) | ✅ 30/30 frame | Review mở 15 issue (frame khó, xem [P-017](../problem-backlog.md#p-017) → [P-019](../problem-backlog.md#p-019)); đã sửa theo review. Completed |
| 3 | [Job 1880](https://cvat.edufun.ai/tasks/454/jobs/1880) — task 454, 30 ảnh (frame 60–89), cùng nhãn | Nguyễn Quốc Thắng (2A202603158) | Nguyễn Hoài Nam (2A202603186) | ✅ 30/30 frame | Review mở 26 issue; đã sửa theo review, reviewer duyệt lại. Completed |
| 4 | [Job 1881](https://cvat.edufun.ai/tasks/454/jobs/1881) — task 454, 30 ảnh (frame 90–119), cùng nhãn | Nguyễn Hoài Nam (2A202603186) | Nguyễn Quang Thức (2A202603116) | ✅ 30/30 frame | Review mở 5 issue; đã sửa theo review. Completed. Còn 2 câu hỏi gửi mentor (frame [92](https://cvat.edufun.ai/tasks/454/jobs/1881?frame=92), [112](https://cvat.edufun.ai/tasks/454/jobs/1881?frame=112)) |
| 5 | [Job 1882](https://cvat.edufun.ai/tasks/454/jobs/1882) — task 454, 30 ảnh (frame 120–149), cùng nhãn | Nguyễn Quang Thức (2A202603116) | Đinh Đức Hiếu (2A202603327) | ✅ 30/30 frame | Review mở 11 issue; đã sửa theo review. Completed |
| 6 | [Job 1526](https://cvat.edufun.ai/tasks/383/jobs/1526) — task 383, 30 ảnh (frame 0–29), 1 skeleton `person_vf17` 17 điểm | Doãn Thị Phương Thảo (2A202603255) | Đinh Đức Hiếu (2A202603327) | ✅ 30/30 frame | Review mở 31 issue; annotator đã sửa theo review, reviewer duyệt lại. Acceptance · completed |
| 7 | [Job 1527](https://cvat.edufun.ai/tasks/383/jobs/1527) — task 383, 30 ảnh (frame 30–59), cùng nhãn | Đinh Đức Hiếu (2A202603327) | Nguyễn Quốc Thắng (2A202603158) | ✅ 30/30 frame | Review mở 60 issue; annotator đã sửa theo review, reviewer duyệt lại. Issue `LOW_VISIBILITY` frame [34](https://cvat.edufun.ai/tasks/383/jobs/1527?frame=34) đã được mentor trả lời ([P-020](../problem-backlog.md#p-020)). Acceptance · completed |
| 8 | [Job 1528](https://cvat.edufun.ai/tasks/383/jobs/1528) — task 383, 30 ảnh (frame 60–89), cùng nhãn | Nguyễn Quốc Thắng (2A202603158) | Nguyễn Hoài Nam (2A202603186) | ✅ 30/30 frame | Review mở 18 issue; annotator đã sửa theo review, reviewer duyệt lại. Acceptance · completed |
| 9 | [Job 1529](https://cvat.edufun.ai/tasks/383/jobs/1529) — task 383, 30 ảnh (frame 90–119), cùng nhãn | Nguyễn Hoài Nam (2A202603186) | Nguyễn Quang Thức (2A202603116) | ✅ 30/30 frame | Review mở 182 issue; annotator đã sửa theo review (gồm bổ sung frame 108, 112, 117 còn thiếu giữa tuần), reviewer duyệt lại. Acceptance · completed |
| 10 | [Job 1530](https://cvat.edufun.ai/tasks/383/jobs/1530) — task 383, 30 ảnh (frame 120–149), cùng nhãn | Nguyễn Quang Thức (2A202603116) | Doãn Thị Phương Thảo (2A202603255) | ✅ 30/30 frame | Review mở 7 issue; annotator đã sửa theo review, reviewer duyệt lại. Acceptance · completed |
| 11 | Điều phối task 454: chia job, xếp review chéo, gom edge case ra backlog | Nguyễn Hoài Nam (2A202603186) | — | ✅ 100% | Ra [P-017](../problem-backlog.md#p-017), [P-018](../problem-backlog.md#p-018), [P-019](../problem-backlog.md#p-019); bổ sung ca G04_093, G04_113 |
| 12 | Điều phối task 383: chia job, xếp review chéo trên CVAT, gom edge case ra backlog, rà soát trước khi chuyển acceptance | Nguyễn Quốc Thắng (2A202603158) | — | ✅ 100% | Ra [P-020](../problem-backlog.md#p-020), [P-021](../problem-backlog.md#p-021); chuyển cả 5 job sang acceptance |

Mức hoàn thành: ✅ xong **và đã qua review** · 🟡 đang làm (ghi số frame có nhãn) · ⛔ bị chặn (ghi lý do) · ⬜ chưa bắt đầu

## Tổng kết

- Task 454 — đã gán: 150 / 150 ảnh (5/5 job), mỗi ảnh 7 skeleton
- Task 454 — review: 5/5 job đã review chéo, tổng 110 issue (1878: 53 · 1879: 15 · 1880: 26 · 1881: 5 · 1882: 11). Annotator
  đã sửa theo review, reviewer duyệt lại; cả 5 job completed.
- Task 383 — đã gán: 150 / 150 ảnh (5/5 job), mỗi ảnh 1 skeleton đủ 17 điểm
- Task 383 — review: 5/5 job đã review chéo, tổng 298 issue (1526: 31 · 1527: 60 · 1528: 18 · 1529: 182 · 1530: 7). Annotator
  đã sửa theo review, reviewer duyệt lại; cả 5 job đã chuyển sang acceptance, completed.
- Edge case: [P-017](../problem-backlog.md#p-017), [P-018](../problem-backlog.md#p-018), [P-019](../problem-backlog.md#p-019) (task 454, đã gửi mentor; bổ sung 2 ca mới vào P-017 và P-019);
  [P-020](../problem-backlog.md#p-020) (task 383, mentor đã trả lời: vẫn tạo skeleton, phần không thấy đánh `outside`), [P-021](../problem-backlog.md#p-021) (task 383) — chưa chốt

## Vướng mắc

- [G04_093.jpg — job 1881 frame 92](https://cvat.edufun.ai/tasks/454/jobs/1881?frame=92): ảnh mờ, không thấy rõ nét viền môi
  ngoài và môi trong (`moingoai`, `moitrong`). Chưa rõ nên ước lượng điểm theo hình dạng môi hay đánh `outside` /
  `occluded` cho điểm không chắc ([P-017](../problem-backlog.md#p-017)).
- [G04_113.jpg — job 1881 frame 112](https://cvat.edufun.ai/tasks/454/jobs/1881?frame=112): người lái quay mặt đi. Chưa rõ có
  được đánh `outside` toàn bộ điểm không, hay vẫn phải đặt các điểm còn thấy / suy ra được ([P-019](../problem-backlog.md#p-019)).
- P-017, P-018, P-019 vẫn chờ mentor trả lời. Trong lúc chờ, mỗi reviewer xử lý theo một cách (ví dụ issue job 1882 có
  người đề xuất đánh `outside` hết, có người ước lượng), nên cần chốt để thống nhất toàn task.
- [G04_035.jpg — job 1527 frame 34](https://cvat.edufun.ai/tasks/383/jobs/1527?frame=34) (task 383): ảnh hồng ngoại tối, nhoè, chỉ thấy một cánh tay và phần áo,
  không phân biệt được người với ghế. Mentor đã trả lời: vẫn tạo 1 skeleton, phần không thấy đánh `outside`. Cần ghi thành QĐ
  và đóng [P-020](../problem-backlog.md#p-020).
- [Job 1529](https://cvat.edufun.ai/tasks/383/jobs/1529) (task 383): giữa tuần bị chuyển sang `validation` khi còn 3 frame chưa có skeleton (108, 112, 117) —
  trái checklist §6 và [QĐ-008](../so-quyet-dinh.md#qđ-008). Đã trả về bổ sung đủ 30/30 trước khi review.
- Task 383: ảnh có 3 cỡ (512 × 424, 960 × 540, 1280 × 1024) trong khi guideline ghi 960 × 540 ([P-021](../problem-backlog.md#p-021)).
  Nhóm thấy không ảnh hưởng cách gán; cần quyết định đóng hay bỏ mục này.

## Kế hoạch tuần 03

- Task 454: hỏi mentor chốt P-017, P-018, P-019 → ghi thành QĐ trong [`so-quyet-dinh.md`](../so-quyet-dinh.md), rồi rà lại
  các frame liên quan cho đúng quyết định.
- Task 383: ghi câu trả lời của mentor cho P-020 thành QĐ trong [`so-quyet-dinh.md`](../so-quyet-dinh.md) rồi đóng P-020;
  quyết định đóng hoặc bỏ P-021.
- Trước khi nộp review, annotator tự kiểm đủ số frame có skeleton theo [QĐ-008](../so-quyet-dinh.md#qđ-008), tránh lặp lại ca job 1529.
- Áp dụng cách phân công và review chéo của tuần 02 cho task tuần 03.
