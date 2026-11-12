# Nhật ký tuần 01 · 10/11 – 12/11/2026


**Lead tuần này:** Đinh Đức Hiếu, Doãn Thị Phương Thảo
**Dữ liệu / task CVAT:** Ảnh giao thông đô thị — [task 208](https://cvat.edufun.ai/tasks/208)

## Thành viên và phân công

| Thành viên | Vị trí | Phân công tuần này |
|---|---|---|
| Đinh Đức Hiếu | Lead Job 889-893 | Job 890, 188 |
| Doãn Thị Phương Thảo | Lead Job 189-191 | Review job 890, 188 ; gán job 889, 187 |
| Nguyễn Quốc Thắng | Reviewer · Annotator | Review job 889, 187; gán Job 891, 189 |
| Nguyễn Hoài Nam | Reviewer · Annotator | Review job 891, 189; gán Job 892, 190 |
| Nguyễn Quang Thức | Reviewer · Annotator | Review job 892, 190; gán job 893, 191 |


Nguyễn Quang Thức vừa review vừa gán, nên job 893, 191 do Lead review.

## Công việc

| # | Nội dung công việc | Annotator | Reviewer | Hoàn thành | Ghi chú |
|---|---|---|---|---|---|
| 1 | Job 187 — 20 ảnh, bbox `road` / `sidewalk` / `building` / `wall` / `fence` / `pole` / `traffic_light` / `traffic_sign` / `vegetation` / `terrain` / `sky` / `person` / `rider` / `car` / `truck` / `bus` / `train` / `motorcycle` / `bicycle` | Doãn Thị Phương Thảo | Nguyễn Quốc Thắng | ⬜ 0% |
| 2 | Job 188 — 20 ảnh, cùng nhãn | Đinh Đức Hiếu | Doãn Thị Phương Thảo | ⬜ 0% |  |
| 3 | Job 189 — 20 ảnh, cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | ⬜ 0% | Dừng, chờ chốt [P-002](../problem-backlog.md#p-002) |
| 4 | Job 190 — 20 ảnh, cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | ⬜ 0% | Làm sau job 103 |
| 5 | Job 191 — 20 ảnh, cùng nhãn | Nguyễn Quang Thức | Đinh Đức Hiếu | ⬜ 0% |  |
| 6 | Job 889 — 20 ảnh, segmentation `road` / `sidewalk` / `building` / `wall` / `fence` / `pole` / `traffic_light` / `traffic_sign` / `vegetation` / `terrain` / `sky` / `person` / `rider` / `car` / `truck` / `bus` / `train` / `motorcycle` / `bicycle` | Doãn Thị Phương Thảo | Nguyễn Quốc Thắng | ⬜ 0% | 
| 7 | Job 890 — 20 ảnh, cùng nhãn | Đinh Đức Hiếu | Doãn Thị Phương Thảo | ⬜ 0% |  
| 8 | Job 891 — 20 ảnh, cùng nhãn | Nguyễn Quốc Thắng | Nguyễn Hoài Nam | ⬜ 0% |  
| 9 | Job 892 — 20 ảnh, cùng nhãn | Nguyễn Hoài Nam | Nguyễn Quang Thức | ⬜ 0% |  
| 10 | Job 893 — 20 ảnh, cùng nhãn | Nguyễn Quang Thức | Đinh Đức Hiếu | ⬜ 0% |   
| 11 | Đọc lại guideline §3, gom các ca chưa rõ | Đinh Đức Hiếu | — | ✅ 100% | Ra P-001, P-002 |

Mức hoàn thành: ✅ xong **và đã qua review** · 🟡 đang làm (ghi %) · ⛔ bị chặn (ghi lý do) · ⬜ chưa bắt đầu

## Tổng kết

- Đã gán: 74 / 200 ảnh (37%)
- Qua review lần đầu: 
- Edge case mới: P-001, P-002, P-003 — đã chốt P-001 thành [QĐ-001](../so-quyet-dinh.md#qđ-001)

## Vướng mắc

- P-002 (xe bị che khuất) chưa chốt nên job 890 phải dừng. Lead đã gửi câu hỏi lên mentor.
- P-003: vẽ lại box y hệt qua các frame liên tiếp mất ~40% thời gian qua nhiều job.
- P-004: Chưa phân biệt được truck và bus ở 1 vài ảnh.
- P-005: Các ligth traffic nhỏ mờ, nhưng thấy tín hiệu đèn có đánh dấu không
- P-006: Phân vân giữa driable và alternative area

## Kế hoạch tuần 01 buổi 2

- Chốt P-002, mở lại job 103.
- Xong job 102, 104, 105.
- Quyết định có làm tool cho P-003 hay dùng chế độ Track sẵn có của CVAT.
