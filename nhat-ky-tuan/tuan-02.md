# Nhật ký tuần 02 · 16/11 – 22/11/2026

**Lead tuần này:** Nguyễn Hoài Nam
**Dữ liệu / task CVAT:** Ảnh mặt người lái — face landmark skeleton: [task 454 `W2-FACE-G4-T1`](https://cvat.edufun.ai/tasks/454) (150 ảnh, job 1878–1882)
**Cập nhật giữa tuần:** 19/11/2026 (11:45)

## Thành viên và phân công

| Thành viên | Vị trí | Phân công tuần này |
| --- | --- | --- |
| Nguyễn Hoài Nam | Lead · Annotator · Reviewer | Gán job 1881; review job 1880 |
| Nguyễn Quang Thức | Reviewer · Annotator | Gán job 1882; review job 1881 |
| Đinh Đức Hiếu | Reviewer · Annotator | Gán job 1879; review job 1882 |
| Doãn Thị Phương Thảo | Reviewer · Annotator | Gán job 1878; review job 1879 |
| Nguyễn Quốc Thắng | Reviewer · Annotator | Gán job 1880; review job 1878 |

## Công việc

| # | Nội dung công việc | Annotator | Reviewer | Hoàn thành | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | Job 1878 — 30 ảnh (frame 0–29), 7 skeleton mặt | Doãn Thị Phương Thảo | Nguyễn Quốc Thắng | 🟡 30/30 frame | Đã đánh dấu `completed` |
| 2 | Job 1879 — 30 ảnh (frame 30–59), cùng nhãn | Đinh Đức Hiếu | Doãn Thị Phương Thảo | 🟡 30/30 frame | Đã đánh dấu `completed`, có 10 issue chưa resolve |
| 3 | Job 1880 — 30 ảnh (frame 60–89), cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | 🟡 30/30 frame | Đang làm, frame 88 mới có 2/7 skeleton |
| 4 | Job 1881 — 30 ảnh (frame 90–119), cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | 🟡 30/30 frame | Đã gán đủ 7 skeleton cho cả 30 frame, đã nộp review (stage `validation`) |
| 5 | Job 1882 — 30 ảnh (frame 120–149), cùng nhãn | Nguyễn Quang Thức | Đinh Đức Hiếu | 🟡 30/30 frame | Đã nộp review (stage `validation`) |

Mức hoàn thành: ✅ xong **và đã qua review** · 🟡 đang làm (ghi số frame có nhãn) · ⛔ bị chặn (ghi lý do) · ⬜ chưa bắt đầu

## Tổng kết

- Đã gán: 150 / 150 ảnh
- Qua review lần đầu: chưa có job nào. Đang review: 1881, 1882
- Edge case mới: [P-017](../problem-backlog.md#p-017), [P-018](../problem-backlog.md#p-018), [P-019](../problem-backlog.md#p-019) — chưa chốt

## Vướng mắc

- [Job 1879](https://cvat.edufun.ai/tasks/454/jobs/1879): 10 issue về frame khó (mặt nhỏ, nghiêng, đeo kính, bị tay/tóc che) ở frame [35](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=35), [39](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=39), [40](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=40), [42](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=42), [45](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=45), [46](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=46), [48](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=48), [53](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=53), [58](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=58), [59](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=59) — chờ team thống nhất ([P-017](../problem-backlog.md#p-017), [P-018](../problem-backlog.md#p-018), [P-019](../problem-backlog.md#p-019)).
- Một số frame thiếu hoặc trùng skeleton:
  - Job 1878: frame [3](https://cvat.edufun.ai/tasks/454/jobs/1878?frame=3), [4](https://cvat.edufun.ai/tasks/454/jobs/1878?frame=4), [8](https://cvat.edufun.ai/tasks/454/jobs/1878?frame=8), [10](https://cvat.edufun.ai/tasks/454/jobs/1878?frame=10), [16](https://cvat.edufun.ai/tasks/454/jobs/1878?frame=16) thiếu; frame [12](https://cvat.edufun.ai/tasks/454/jobs/1878?frame=12) trùng `mattrai`.
  - Job 1879: frame [35](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=35) thiếu `moitrong`; frame [40](https://cvat.edufun.ai/tasks/454/jobs/1879?frame=40) thiếu `moingoai`, `moitrong`.
  - Job 1880: frame [69](https://cvat.edufun.ai/tasks/454/jobs/1880?frame=69), [88](https://cvat.edufun.ai/tasks/454/jobs/1880?frame=88) thiếu; frame [71](https://cvat.edufun.ai/tasks/454/jobs/1880?frame=71), [81](https://cvat.edufun.ai/tasks/454/jobs/1880?frame=81), [89](https://cvat.edufun.ai/tasks/454/jobs/1880?frame=89) trùng cả bộ.
  - Job 1882: frame [143](https://cvat.edufun.ai/tasks/454/jobs/1882?frame=143) có 2 `mattrai`, thiếu `matphai`.

## Kế hoạch nửa cuối tuần

- Sửa các frame thiếu / trùng skeleton.
- Thống nhất cách xử lý frame khó, cập nhật issue job 1879.
- Nộp review các job còn lại (1878, 1879, 1880); review xong job 1881, 1882.
