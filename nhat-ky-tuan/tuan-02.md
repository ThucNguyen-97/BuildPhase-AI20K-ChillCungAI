# Nhật ký tuần 02 · 16/11 – 22/11/2026

**Lead tuần này:** Nguyễn Hoài Nam (task 454), Nguyễn Quốc Thắng (task 383)
**Dữ liệu / task CVAT:** Ảnh mặt người lái — face landmark skeleton: [task 454 `W2-FACE-G4-T1`](https://cvat.edufun.ai/tasks/454) (150 ảnh `week2-human-face/G04/G04_001.jpg` → `G04_150.jpg`, job 1878–1882, mỗi ảnh 7 skeleton: `longmaytrai`, `longmayphai`, `songmui`, `mattrai`, `matphai`, `moingoai`, `moitrong`) · Ảnh người lái trong cabin xe - HumanPose-17 Body Landmarks: [task 383 `W2-POSE-G4-T1`](https://cvat.edufun.ai/tasks/383) (job 1526–1530)
**Số liệu lấy từ CVAT ngày:** task 454 chốt 22/11/2026 · task 383 theo CVAT 19/11/2026, tính theo số frame có ít nhất một skeleton ([QĐ-008](../so-quyet-dinh.md#qđ-008))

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
| 6 | Job 1526 — task 383, 30 ảnh (frame 0–29), skeleton `person_vf17` 17 điểm | Doãn Thị Phương Thảo | Đinh Đức Hiếu | 🟡 30/30 frame | Đã nộp review (stage `validation`) |
| 7 | Job 1527 — task 383, 30 ảnh (frame 30–59), cùng nhãn | Đinh Đức Hiếu | Nguyễn Quốc Thắng | 🟡 30/30 frame | Đã nộp review (stage `validation`), 1 issue `LOW_VISIBILITY` chưa resolve ở frame 34 |
| 8 | Job 1528 — task 383, 30 ảnh (frame 60–89), cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | 🟡 30/30 frame | Đã nộp review (stage `validation`) |
| 9 | Job 1529 — task 383, 30 ảnh (frame 90–119), cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | 🟡 27/30 frame | Đã nộp review (stage `validation`) nhưng thiếu skeleton ở frame 108, 112, 117 |
| 10 | Job 1530 — task 383, 30 ảnh (frame 120–149), cùng nhãn | Nguyễn Quang Thức | Doãn Thị Phương Thảo | 🟡 30/30 frame | Đã nộp review (stage `validation`) |
| 11 | Điều phối task 454: chia job, xếp review chéo, gom edge case ra backlog | Nguyễn Hoài Nam (2A202603186) | — | ✅ 100% | Ra [P-017](../problem-backlog.md#p-017), [P-018](../problem-backlog.md#p-018), [P-019](../problem-backlog.md#p-019); bổ sung ca G04_093, G04_113 |

Mức hoàn thành: ✅ xong **và đã qua review** · 🟡 đang làm (ghi số frame có nhãn) · ⛔ bị chặn (ghi lý do) · ⬜ chưa bắt đầu

## Tổng kết

- Task 454 — đã gán: 150 / 150 ảnh (5/5 job), mỗi ảnh 7 skeleton
- Task 454 — review: 5/5 job đã review chéo, tổng 110 issue (1878: 53 · 1879: 15 · 1880: 26 · 1881: 5 · 1882: 11). Annotator
  đã sửa theo review, reviewer duyệt lại; cả 5 job completed.
- Task 383 — đã gán: 147 / 150 ảnh; mỗi frame có nhãn đúng 1 skeleton, đủ 17 điểm, không có 2 điểm Visible trùng toạ độ.
- Task 383 — qua review lần đầu: chưa có job nào. Cả 5 job 1526–1530 đang chờ review (giao review xoay vòng trên CVAT ngày 19/11).
- Task 383 — điểm Outside / Occluded theo job: 1526: 16 / 134 · 1527: 110 / 155 · 1528: 49 / 29 · 1529: 111 / 69 · 1530: 111 / 65.
- Edge case: [P-017](../problem-backlog.md#p-017), [P-018](../problem-backlog.md#p-018), [P-019](../problem-backlog.md#p-019) (task 454, đã gửi mentor; bổ sung 2 ca mới vào P-017 và P-019);
  [P-020](../problem-backlog.md#p-020), [P-021](../problem-backlog.md#p-021) (task 383) — chưa chốt

## Vướng mắc

- [G04_093.jpg — job 1881 frame 92](https://cvat.edufun.ai/tasks/454/jobs/1881?frame=92): ảnh mờ, không thấy rõ nét viền môi
  ngoài và môi trong (`moingoai`, `moitrong`). Chưa rõ nên ước lượng điểm theo hình dạng môi hay đánh `outside` /
  `occluded` cho điểm không chắc ([P-017](../problem-backlog.md#p-017)).
- [G04_113.jpg — job 1881 frame 112](https://cvat.edufun.ai/tasks/454/jobs/1881?frame=112): người lái quay mặt đi. Chưa rõ có
  được đánh `outside` toàn bộ điểm không, hay vẫn phải đặt các điểm còn thấy / suy ra được ([P-019](../problem-backlog.md#p-019)).
- P-017, P-018, P-019 vẫn chờ mentor trả lời. Trong lúc chờ, mỗi reviewer xử lý theo một cách (ví dụ issue job 1882 có
  người đề xuất đánh `outside` hết, có người ước lượng), nên cần chốt để thống nhất toàn task.
- Job 1529 (task 383): chuyển sang `validation` khi còn 3 frame chưa có skeleton (108, 112, 117) — trái checklist §6 và QĐ-008.
- Job 1527 frame 34 (task 383): ảnh hồng ngoại tối, nhoè, chỉ thấy một cánh tay và phần áo, không phân biệt được người với ghế.
- Task 383: mỗi người áp dụng Occluded / Outside một kiểu (Consistency, §7) — job 1526 có 134 điểm Occluded nhưng chỉ 16 Outside, job 1528 chỉ 29 Occluded.

## Kế hoạch tuần 03

- Task 454: hỏi mentor chốt P-017, P-018, P-019 → ghi thành QĐ trong [`so-quyet-dinh.md`](../so-quyet-dinh.md), rồi rà lại
  các frame liên quan cho đúng quyết định.
- Task 383 (theo bản giữa tuần, Lead task 383 cập nhật):
  - Trả job 1529 về cho Nguyễn Hoài Nam bổ sung frame 108, 112, 117.
  - Team vote frame 34 job 1527, gửi issue cho mentor, resolve issue.
  - Reviewer rà các frame nghi đảo R/L, thống nhất cách dùng Occluded / Outside; review xong job 1526–1530.
- Áp dụng cách phân công và review chéo của tuần 02 cho task tuần 03.
