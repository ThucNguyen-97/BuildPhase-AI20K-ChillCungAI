# Nhật ký tuần 02 · 16/11 – 22/11/2026

**Lead tuần này:** Nguyễn Hoài Nam, Nguyễn Quốc Thắng (task 383)
**Dữ liệu / task CVAT:** Ảnh mặt người lái — face landmark skeleton: [task 454 `W2-FACE-G4-T1`](https://cvat.edufun.ai/tasks/454) (150 ảnh, job 1878–1882), Ảnh người lái trong cabin xe - HumanPose-17 Body Landmarks: [task 383 `W2-POSE-G4-T1`](https://cvat.edufun.ai/tasks/383)
**Số liệu lấy từ CVAT ngày:** 19/11/2026, tính theo số frame có ít nhất một skeleton (QĐ-008)



## Thành viên và phân công

| Thành viên | Vị trí | Phân công tuần này |
| --- | --- | --- |
| Nguyễn Hoài Nam | Lead · Annotator · Reviewer | Gán job 1881,1529; review job 1880,1528 |
| Nguyễn Quốc Thắng | Lead · Reviewer · Annotator | Gán job 1880,1528; review job 1878,1527 |
| Nguyễn Quang Thức | Reviewer · Annotator | Gán job 1882,1530; review job 1881,1529 |
| Đinh Đức Hiếu | Reviewer · Annotator | Gán job 1879,1527; review job 1882,1526 |
| Doãn Thị Phương Thảo | Reviewer · Annotator | Gán job 1878,1526; review job 1879,1530 |

## Công việc

| # | Nội dung công việc | Annotator | Reviewer | Hoàn thành | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | Job 1878 — 30 ảnh (frame 0–29), 7 skeleton mặt | Doãn Thị Phương Thảo | Nguyễn Quốc Thắng | 🟡 30/30 frame | Đã đánh dấu `completed` |
| 2 | Job 1879 — 30 ảnh (frame 30–59), cùng nhãn | Đinh Đức Hiếu | Doãn Thị Phương Thảo | 🟡 30/30 frame | Đã đánh dấu `completed`, có 10 issue chưa resolve |
| 3 | Job 1880 — 30 ảnh (frame 60–89), cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | 🟡 30/30 frame | Đang làm, frame 88 mới có 2/7 skeleton |
| 4 | Job 1881 — 30 ảnh (frame 90–119), cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | 🟡 30/30 frame | Đã gán đủ 7 skeleton cho cả 30 frame, đã nộp review (stage `validation`) |
| 5 | Job 1882 — 30 ảnh (frame 120–149), cùng nhãn | Nguyễn Quang Thức | Đinh Đức Hiếu | 🟡 30/30 frame | Đã nộp review (stage `validation`) |
| 6 | Job 1526 — task 383, 30 ảnh (frame 0–29), skeleton `person_vf17` 17 điểm | Doãn Thị Phương Thảo | Đinh Đức Hiếu | 🟡 30/30 frame | Đã nộp review (stage `validation`) |
| 7 | Job 1527 — task 383, 30 ảnh (frame 30–59), cùng nhãn | Đinh Đức Hiếu | Nguyễn Quốc Thắng | 🟡 30/30 frame | Đã nộp review (stage `validation`), 1 issue `LOW_VISIBILITY` chưa resolve ở frame 34 |
| 8 | Job 1528 — task 383, 30 ảnh (frame 60–89), cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | 🟡 30/30 frame | Đã nộp review (stage `validation`) |
| 9 | Job 1529 — task 383, 30 ảnh (frame 90–119), cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | 🟡 27/30 frame | Đã nộp review (stage `validation`) nhưng thiếu skeleton ở frame 108, 112, 117 |
| 10 | Job 1530 — task 383, 30 ảnh (frame 120–149), cùng nhãn | Nguyễn Quang Thức | Doãn Thị Phương Thảo | 🟡 30/30 frame | Đã nộp review (stage `validation`) |

Mức hoàn thành: ✅ xong **và đã qua review** · 🟡 đang làm (ghi số frame có nhãn) · ⛔ bị chặn (ghi lý do) · ⬜ chưa bắt đầu

## Tổng kết

- Đã gán: 150 / 150 ảnh
- Qua review lần đầu: chưa có job nào. Đang review: 1881, 1882
- Edge case mới: [P-017], [P-018], [P-019] (task 454); [P-020], [P-021] (task 383) — chưa chốt
- Đã gán 150 / 150 (task 383)
- Task 383 — đã gán: 147 / 150 ảnh; mỗi frame có nhãn đúng 1 skeleton, đủ 17 điểm, không có 2 điểm Visible trùng toạ độ.
- Task 383 — qua review lần đầu: chưa có job nào. Cả 5 job 1526–1530 đang chờ review (giao review xoay vòng trên CVAT ngày 19/11).
- Task 383 — điểm Outside / Occluded theo job: 1526: 16 / 134 · 1527: 110 / 155 · 1528: 49 / 29 · 1529: 111 / 69 · 1530: 111 / 65.

## Vướng mắc

- Job 1879: 10 issue về frame khó (mặt nhỏ, nghiêng, đeo kính, bị tay/tóc che) ở frame 35, 39, 40, 42, 45, 46, 48, 53, 58, 59 — chờ team thống nhất (P-017, P-018, P-019).
- Một số frame thiếu hoặc trùng skeleton:
  - Job 1878: frame 3, 4, 8, 10, 16 thiếu; frame 12 trùng `mattrai`.
  - Job 1879: frame 35 thiếu `moitrong`; frame 40 thiếu `moingoai`, `moitrong`.
  - Job 1880: frame 69, 88 thiếu; frame 71, 81, 89 trùng cả bộ.
  - Job 1882: frame 143 có 2 `mattrai`, thiếu `matphai`.
- Job 1529 (task 383): chuyển sang `validation` khi còn 3 frame chưa có skeleton (108, 112, 117) — trái checklist §6 và QĐ-008.
- Job 1527 frame 34 (task 383): ảnh hồng ngoại tối, nhoè, chỉ thấy một cánh tay và phần áo, không phân biệt được người với ghế. 
- Task 383: mỗi người áp dụng Occluded / Outside một kiểu (Consistency, §7) — job 1526 có 134 điểm Occluded nhưng chỉ 16 Outside, job 1528 chỉ 29 Occluded.

## Kế hoạch nửa cuối tuần

- Sửa các frame thiếu / trùng skeleton.
- Thống nhất cách xử lý frame khó, cập nhật issue job 1879.
- Nộp review các job còn lại (1878, 1879, 1880); review xong job 1881, 1882.
- Task 383: trả job 1529 về cho Nguyễn Hoài Nam bổ sung frame 108, 112, 117.
- Team vote frame 34 job 1527, gửi issue cho mentor, resolve issue.
- Reviewer rà các frame nghi đảo R/L, thống nhất cách dùng Occluded / Outside; review xong job 1526–1530.
