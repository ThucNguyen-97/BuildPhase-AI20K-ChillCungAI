# Sổ quyết định

Ghi lại những gì đội đã chốt, và **vì sao**. Ba tuần sau không ai còn nhớ vì sao box lại vẽ
kiểu này — người mới vào đội lại càng không.

**Quyết định đã ghi thì không sửa nội dung.** Đổi ý thì ghi một quyết định mới, và chuyển
trạng thái quyết định cũ thành *Bị thay bởi QĐ-xxx*. Nhờ vậy vẫn truy được vì sao các job
cũ được gán theo cách cũ.

> **QĐ-001 và QĐ-002 là ví dụ của template** (tên, job 101–106 đều giả), giữ lại để xem cách ghi và không dùng lại số.
> Quyết định của đội bắt đầu từ **QĐ-003**. Mẫu trống để copy nằm cuối file.

## Danh sách

| Mã | Quyết định | Ngày | Xuất phát từ | Trạng thái |
|---|---|---|---|---|
| [QĐ-001](#qđ-001) | *(ví dụ)* Người ngồi sau xe máy có box `nguoi` riêng | dd/mm/yyyy | [P-001](problem-backlog.md#p-001) | Huỷ — ví dụ của template |
| [QĐ-002](#qđ-002) | *(ví dụ)* Reviewer trả nguyên job khi mẫu kiểm có trên 10% ảnh sai | dd/mm/yyyy | Họp tuần 01 | Huỷ — ví dụ của template |
| [QĐ-003](#qđ-003) | Bộ tên nhãn theo bài: bbox dùng tên có dấu cách, segmentation dùng tên gạch dưới | 15/11/2026 | [P-007](problem-backlog.md#p-007) | Hiệu lực — Đinh Đức Hiếu |
| [QĐ-004](#qđ-004) | Vạch kẻ vẽ polyline bám sát vạch thật; `lane/crosswalk` vẽ polygon | 15/11/2026 | [P-007](problem-backlog.md#p-007), [P-015](problem-backlog.md#p-015) | Hiệu lực — Đinh Đức Hiếu |
| [QĐ-005](#qđ-005) | Che khuất / bị cắt: dùng thuộc tính nhãn, ngưỡng 20% | 15/11/2026 | [P-008](problem-backlog.md#p-008), [P-009](problem-backlog.md#p-009) | Hiệu lực — Đinh Đức Hiếu |
| [QĐ-006](#qđ-006) | Segmentation: chỉ mask, không chồng lấn, phủ mọi pixel thuộc 19 lớp | 15/11/2026 | [P-010](problem-backlog.md#p-010) → [P-013](problem-backlog.md#p-013) | Hiệu lực — Đinh Đức Hiếu |
| [QĐ-007](#qđ-007) | Người đang ngồi trên xe là `rider`, còn lại là `person` / `pedestrian` | 15/11/2026 | [P-014](problem-backlog.md#p-014) | Hiệu lực — Đinh Đức Hiếu |
| [QĐ-008](#qđ-008) | Tiến độ trong nhật ký lấy từ số frame có nhãn trên CVAT | 15/11/2026 | [P-016](problem-backlog.md#p-016) | Hiệu lực — Đinh Đức Hiếu |
| [QĐ-009](#qđ-009) | Không gán nhãn riêng cho xe tự hành | 26/11/2026 | [P-022](problem-backlog.md#p-022) | Hiệu lực — Nguyễn Quang Thức |
| [QĐ-010](#qđ-010) | Dùng 3DCuboidChill để tăng độ sáng point cloud trong Appearance | 26/11/2026 | [P-023](problem-backlog.md#p-023) | Hiệu lực — Nguyễn Quang Thức |

**Trạng thái:** Đề xuất (chờ đội họp duyệt — duyệt xong đổi sang Hiệu lực, ghi người chốt) · Hiệu lực · Bị thay bởi QĐ-xxx · Huỷ (ghi lý do)

---

## QĐ-001

**Người ngồi sau xe máy có box `nguoi` riêng**

- **Ngày:** dd/mm/yyyy
- **Người tham gia:** @thanh-vien-a (chốt), @thanh-vien-b, @thanh-vien-c, @thanh-vien-d
- **Xuất phát từ:** [P-001](problem-backlog.md#p-001)
- **Bối cảnh:** §3.2 của guideline nói mỗi người một box, nhưng hình minh hoạ lại vẽ chung một box.
  Hai annotator đang làm theo hai cách khác nhau.
- **Các phương án đã cân nhắc:**
  1. *Gộp chung một box với xe* — nhanh hơn, nhưng mất số người trên xe, trong khi dữ liệu dùng để
     đếm người tham gia giao thông. Loại.
  2. *Box `nguoi` riêng cho từng người* — đúng câu chữ §3.2 và giữ được số người. **Chọn.**
- **Quyết định:** Mỗi người trên xe máy, kể cả người ngồi sau chỉ lộ đầu, có một box `nguoi` riêng.
  Box xe máy vẫn vẽ như bình thường.
- **Việc phải làm theo:**
  - [x] Rà lại job 101, sửa 37 ảnh đã gộp (@thanh-vien-b)
  - [x] Báo cả đội, ghim trong kênh chat của đội
- **Trạng thái:** Hiệu lực

## QĐ-002

**Reviewer trả nguyên job khi mẫu kiểm có trên 10% ảnh sai**

- **Ngày:** dd/mm/yyyy
- **Người tham gia:** @thanh-vien-a (chốt), @thanh-vien-d
- **Xuất phát từ:** Họp tổng kết tuần 01 — không phải từ backlog
- **Bối cảnh:** Job 101 bị sửa rải rác từng ảnh qua ba vòng review, tốn thời gian của cả hai bên.
- **Các phương án đã cân nhắc:**
  1. *Sửa từng ảnh như cũ* — ổn khi lỗi lẻ tẻ, nhưng khi lỗi có hệ thống thì reviewer đang làm hộ
     annotator. Loại.
  2. *Kiểm mẫu 20%, trên 10% sai thì trả nguyên job* — annotator tự rà cả job theo lỗi đã chỉ ra.
     **Chọn.**
- **Quyết định:** Reviewer kiểm ngẫu nhiên 20% ảnh của mỗi job. Trên 10% số ảnh kiểm bị sai thì trả
  nguyên job kèm danh sách lỗi mẫu; từ 10% trở xuống thì sửa từng ảnh.
- **Việc phải làm theo:**
  - [ ] Áp dụng từ job 106 trở đi (@thanh-vien-d)
- **Trạng thái:** Hiệu lực

## QĐ-003

**Bộ tên nhãn theo bài: bbox dùng tên có dấu cách, segmentation dùng tên gạch dưới**

- **Ngày:** 15/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Người tham gia:** Đinh Đức Hiếu (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-007](problem-backlog.md#p-007)
- **Bối cảnh:** Task 208 có hai bộ tên cho cùng một vật (`traffic light`/`traffic_light`, `traffic sign`/`traffic_sign`,
  `pedestrian`/`person`). Rà CVAT ngày 15/11: job 890, 892 dùng toàn bộ gạch dưới; 891 dùng toàn bộ có dấu cách;
  889 và 893 lẫn cả hai; bài bbox job 191 lại có 4 box `traffic_light`. Export ra sẽ thành hai lớp khác nhau cho
  cùng một vật.
- **Các phương án đã cân nhắc:**
  1. *Một bộ cho cả hai bài* — gọn, nhưng bài bbox cần `occluded`/`truncated` mà bộ gạch dưới không có; còn bài
     segmentation lại theo đúng danh sách 19 lớp trong nhật ký (bộ gạch dưới + `person`). Loại.
  2. *Chia theo bài* — bbox (task 68): `pedestrian`, `traffic light`, `traffic sign` (có thuộc tính).
     Segmentation (task 208): `person`, `traffic_light`, `traffic_sign` (đúng 19 lớp trong nhật ký). Khớp với cách
     đa số job đang làm, ít phải sửa nhất. **Chọn.**
- **Quyết định:**
  - Task 208 (segmentation) chỉ dùng 19 lớp: `road`, `sidewalk`, `building`, `wall`, `fence`, `pole`, `traffic_light`,
    `traffic_sign`, `vegetation`, `terrain`, `sky`, `person`, `rider`, `car`, `truck`, `bus`, `train`, `motorcycle`,
    `bicycle`. Không dùng `pedestrian`, `traffic light`, `traffic sign`, `area/*`, `lane/*`.
  - Task 68 (bbox) dùng `pedestrian`, `traffic light`, `traffic sign` và các nhãn `area/*`, `lane/*`. Không dùng
    `person`, `traffic_light`, `traffic_sign`.
  - Shape gán nhầm bộ: đổi nhãn (chuột phải → *Change label*), không vẽ lại.
- **Việc phải làm theo:**
  - [x] Đổi nhãn shape sai bộ ở job 889, 891, 893 (Đinh Đức Hiếu)
  - [x] Đổi 4 box `traffic_light` ở job 191 frame 82 thành `traffic light` (Đinh Đức Hiếu)
  - [x] Hỏi BTC/mentor có xoá được nhãn thừa khỏi task không, để không ai chọn nhầm nữa (Đinh Đức Hiếu)
- **Trạng thái:** Hiệu lực từ 15/11/2026

## QĐ-004

**Vạch kẻ vẽ polyline bám sát vạch thật; `lane/crosswalk` vẽ polygon**

- **Ngày:** 15/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Người tham gia:** Đinh Đức Hiếu (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-007](problem-backlog.md#p-007), [P-015](problem-backlog.md#p-015)
- **Bối cảnh:** Nhãn lane đang vẽ lẫn polyline và polygon. Job 188 có 21/59, job 191 có 15/60 polyline chỉ 2 điểm, kể
  cả ở bó vỉa và khúc cua. `lane/crosswalk` lúc là polyline 2 điểm (một đường ngang), lúc là polygon (191 frame 85).
- **Các phương án đã cân nhắc:**
  1. *Để tự do* — nhanh, nhưng dữ liệu làn đường cong sai hình học, và crosswalk mỗi job một kiểu. Loại.
  2. *Quy định dạng vẽ theo loại vạch* — vạch là đường mảnh thì polyline, vạch là vùng (crosswalk) thì polygon;
     đặt ngưỡng sai lệch để biết khi nào đủ điểm. **Chọn.**
- **Quyết định:**
  - `lane/single *`, `lane/double *`, `lane/road curb`: polyline, vẽ theo **tâm vạch** (bó vỉa vẽ theo chân bó vỉa
    sát mặt đường), từ điểm gần camera nhất tới điểm xa nhất còn thấy rõ.
  - Đủ điểm để chỗ nào đường vẽ cũng không lệch vạch thật quá **5 px**. Vạch thẳng thì 2 điểm là đủ; khúc cua thì
    thêm điểm (thường cứ khoảng 50–100 px một điểm).
  - Vạch đứt nét vẽ **một** polyline liền qua các khoảng trống.
  - `lane/crosswalk`: polygon ôm toàn bộ dải vạch qua đường.
  - Không dùng box cho bất kỳ nhãn `lane/*` nào.
- **Việc phải làm theo:**
  - [x] Thêm điểm cho các polyline 2 điểm ở khúc cua, job 188 và 191 (Đinh Đức Hiếu)
  - [x] Vẽ lại 15 `lane/crosswalk` polyline ở job 191 và 10 ở job 188 thành polygon (Đinh Đức Hiếu)
- **Trạng thái:** Hiệu lực từ 15/11/2026

## QĐ-005

**Che khuất / bị cắt: dùng thuộc tính nhãn, ngưỡng 20%**

- **Ngày:** 15/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Người tham gia:** Đinh Đức Hiếu (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-008](problem-backlog.md#p-008), [P-009](problem-backlog.md#p-009)
- **Bối cảnh:** Job 188 bật cả cờ CVAT lẫn thuộc tính `occluded` (81 box, khớp nhau); job 191 chỉ bật cờ (19 box,
  thuộc tính đều `false`); job 891 chỉ bật thuộc tính. Tỉ lệ `car` bị che giữa hai job chênh 51% so với 27%, và
  job 191 không có box `truncated` nào — dấu hiệu mỗi người một ngưỡng.
- **Các phương án đã cân nhắc:**
  1. *Chỉ dùng cờ CVAT* — bấm nhanh, nhưng không có `truncated` đi kèm, và một số định dạng export bỏ mất cờ. Loại.
  2. *Chỉ dùng thuộc tính `occluded` / `truncated` của nhãn* — nằm trong schema nhãn, export ra mọi định dạng có
     attribute, reviewer lọc được trong CVAT. **Chọn.**
  3. *Dùng cả hai, giữ khớp* — an toàn nhưng gấp đôi thao tác, và lệch nhau là lại thành lỗi. Loại.
- **Quyết định:**
  - Đánh che khuất bằng thuộc tính `occluded` của nhãn. Cờ occluded của CVAT để **tắt**.
  - `occluded = true` khi vật bị vật khác che **từ 20%** diện tích ước lượng trở lên.
  - `truncated = true` khi vật bị **mép ảnh** cắt mất từ 20% trở lên.
  - Một vật có thể vừa `occluded` vừa `truncated`.
  - Ngưỡng 20% là tạm thời cho tới khi mentor/BTC trả lời câu hỏi về ngưỡng; nếu được đưa ngưỡng khác thì
    ghi QĐ mới thay quyết định này.
- **Việc phải làm theo:**
  - [x] Chuyển 19 box chỉ có cờ ở job 191 sang thuộc tính (Đinh Đức Hiếu)
  - [x] Job 188: rà lại 66 `car` `occluded` theo ngưỡng 20% (Đinh Đức Hiếu)
  - [x] Ghim ví dụ 3 mức che (10%, 30%, 60%) trong kênh chat của đội (Đinh Đức Hiếu)
  - [x] Gửi mentor/BTC câu hỏi về ngưỡng che khuất (Đinh Đức Hiếu)
- **Trạng thái:** Hiệu lực từ 15/11/2026

## QĐ-006

**Segmentation: chỉ dùng mask, không chồng lấn, phủ mọi pixel thuộc 19 lớp**

- **Ngày:** 15/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Người tham gia:** Đinh Đức Hiếu (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-010](problem-backlog.md#p-010), [P-011](problem-backlog.md#p-011), [P-012](problem-backlog.md#p-012), [P-013](problem-backlog.md#p-013)
- **Bối cảnh:** Rà task 208 ngày 15/11: pixel chưa gán dao động 0–59% mỗi frame; job 891, 889, 892 có frame chồng
  lấn 2–8% diện tích; job 889 vẽ toàn polygon, 891 có 21 box, 890/893 toàn mask. Mỗi lớp nền lúc một shape, lúc
  nhiều shape.
- **Các phương án đã cân nhắc:**
  1. *Chỉ bắt buộc lớp vật thể, lớp nền vẽ tuỳ* — nhanh, nhưng mô hình học "không có nhãn" thành một lớp ẩn, và
     số liệu giữa các job không so được. Loại.
  2. *Phủ mọi pixel thuộc 19 lớp, mỗi pixel một lớp, dạng mask thống nhất* — tốn công hơn nhưng đúng bản chất
     semantic segmentation; job 890 và 893 cho thấy làm được. **Chọn.**
- **Quyết định:**
  - **Dạng shape:** chỉ dùng mask (brush / công cụ AI ra mask). Không dùng box. Polygon đã vẽ ở job 889 được giữ
    (export vẫn ra mặt nạ), nhưng từ nay vẽ mới bằng mask.
  - **Độ phủ:** mọi pixel thuộc một trong 19 lớp đều phải gán. Phần không thuộc lớp nào (nắp capo xe ghi hình, vật
    lạ, vùng tối không nhận ra được) thì để trống. Reviewer xem lại mọi frame trống quá **5%** mà không phải vì các
    lý do trên.
  - **Chồng lấn:** không cho chồng. Vật ở trước khoét vật ở sau (dùng *eraser* hoặc bật tuỳ chọn không cho mask đè
    nhau). Mục tiêu 0% pixel thuộc hai shape.
  - **Vùng rời:** lớp nền bị cắt thành nhiều mảng thì vẽ nhiều shape cũng được, miễn không chồng.
- **Việc phải làm theo:**
  - [x] Vẽ lại 21 box ở job 891 frame 41 thành mask (Đinh Đức Hiếu)
  - [x] Sửa chồng lấn ở job 891 frame 41, 889 frame 0, 892 frame 72 (Đinh Đức Hiếu)
  - [x] Bổ sung lớp nền cho các frame trống > 30%: 891 frame 40, 889 frame 2, 893 frame 81–82, 890 frame 30, 892 frame 64, 66, 79 (Đinh Đức Hiếu)
  - [x] Viết script trong `source-tool/` tính % pixel trống và % chồng lấn mỗi frame, để reviewer chạy trước khi duyệt (Đinh Đức Hiếu)
- **Trạng thái:** Hiệu lực từ 15/11/2026

## QĐ-007

**Người đang ngồi trên xe là `rider`, còn lại là `person` / `pedestrian`**

- **Ngày:** 15/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Người tham gia:** Đinh Đức Hiếu (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-014](problem-backlog.md#p-014)
- **Bối cảnh:** Cả task 208 chỉ có 1 mask `rider` nhưng có 8 `bicycle`/`motorcycle`; người trên xe lúc gán `person`,
  lúc không gán. Bài bbox job 188 có 4 `bicycle` nhưng 2 `rider`.
- **Các phương án đã cân nhắc:**
  1. *Bỏ `rider`, ai cũng là `person`* — đơn giản, nhưng mất thông tin người tham gia giao thông bằng xe, và lệch
     chuẩn 19 lớp đang dùng. Loại.
  2. *Theo quy ước Cityscapes* — người đang ngồi/đạp trên xe đạp, xe máy là `rider`; người đi bộ, dắt xe, đứng cạnh
     xe là `person` (bài bbox: `pedestrian`). **Chọn.**
- **Quyết định:**
  - Người đang ngồi trên xe đạp / xe máy (kể cả người ngồi sau) là `rider`, mỗi người một shape riêng.
  - Xe vẫn vẽ riêng bằng `bicycle` / `motorcycle`; segmentation thì `rider` khoét phần xe bị người che.
  - Người dắt xe, đứng cạnh xe đỗ, đi bộ: `person` (task 208) / `pedestrian` (task 68).
  - Xe đạp / xe máy đỗ không người: chỉ vẽ xe.
- **Việc phải làm theo:**
  - [x] Rà các frame có `bicycle` / `motorcycle` ở job 890, 892 và 188, đổi `person` thành `rider` khi người đang ngồi trên xe (Đinh Đức Hiếu)
  - [x] Xem 890 frame 28 (`motorcycle` không có người): xe đỗ thì giữ nguyên, có người ngồi thì thêm `rider` (Đinh Đức Hiếu)
- **Trạng thái:** Hiệu lực từ 15/11/2026

## QĐ-008

**Tiến độ trong nhật ký lấy từ số frame có nhãn trên CVAT**

- **Ngày:** 15/11/2026
- **Người phụ trách:** Đinh Đức Hiếu (tác giả commit `0a23091`, 15/11/2026)
- **Người tham gia:** Đinh Đức Hiếu (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-016](problem-backlog.md#p-016)
- **Bối cảnh:** Bản nhật ký tuần 01 trước ngày 15/11 ghi job 889 và 891 "✅ 100%", nhưng CVAT ngày 15/11 chỉ có nhãn ở 3/20 và 5/20 frame.
  Báo cáo sai tiến độ làm lead phân công sai và reviewer duyệt nhầm job chưa xong.
- **Các phương án đã cân nhắc:**
  1. *Annotator tự báo %* — nhanh, nhưng chính là cách đã gây sai lệch. Loại.
  2. *Lead đếm frame có nhãn trên CVAT trước khi điền nhật ký* — có số liệu kiểm được. **Chọn.**
- **Quyết định:**
  - Cột "Hoàn thành" trong nhật ký = số frame có ít nhất một shape / tổng số frame, lấy từ CVAT ngày điền, ghi rõ ngày lấy số.
  - Chỉ đánh ✅ khi đủ 20/20 frame **và** job đã qua review.
  - Annotator bật auto-save trong Settings của CVAT, và bấm *Save* trước khi rời job.
  - Không chuyển job sang stage `validation` khi còn frame trống.
- **Việc phải làm theo:**
  - [x] Sửa lại số liệu cả 10 job trong nhật ký tuần 01 theo CVAT ngày 15/11 (@lead)
  - [x] Viết script đếm frame có nhãn qua API CVAT trong `source-tool/` (Đinh Đức Hiếu)
- **Trạng thái:** Hiệu lực từ 15/11/2026

---

## QĐ-009

**Không gán nhãn riêng cho xe tự hành**

- **Ngày:** 26/11/2026
- **Người phụ trách:** Nguyễn Quang Thức
- **Xuất phát từ:** [P-022](problem-backlog.md#p-022)
- **Bối cảnh:** Trong dữ liệu 3D Cuboid của task 636, cần xác định xe tự hành/chủ thể mang cảm biến có phải là đối tượng cần tạo cuboid riêng hay không.
- **Các phương án đã cân nhắc:**
  1. *Gán thêm một nhãn riêng cho xe tự hành* — làm phát sinh đối tượng ngoài phạm vi nhãn cần nhận diện. Loại.
  2. *Không gán nhãn riêng cho xe tự hành; chỉ gán các đối tượng giao thông theo schema của task* — phù hợp phạm vi dữ liệu. **Chọn.**
- **Quyết định:** Không gán nhãn riêng cho xe tự hành.
- **Việc phải làm theo:**
  - [x] Không tạo cuboid riêng cho xe tự hành (Nguyễn Quang Thức)
  - [x] Thông báo quy ước cho annotator/reviewer của task 636 (Nguyễn Quang Thức)
- **Trạng thái:** Hiệu lực từ 26/11/2026

---

## QĐ-010

**Dùng 3DCuboidChill để tăng độ sáng point cloud trong Appearance**

- **Ngày:** 26/11/2026
- **Người phụ trách:** Nguyễn Quang Thức (tác giả commit `a41f15c`, 26/11/2026)
- **Người tham gia:** Nguyễn Quang Thức (chốt), đội annotator/reviewer
- **Xuất phát từ:** [P-023](problem-backlog.md#p-023)
- **Bối cảnh:** Point cloud ở một số cảnh quá tối, khó nhận diện đối tượng. Việc tăng sáng toàn bộ giao diện hoặc ảnh
  camera làm thay đổi các thành phần không liên quan và không tạo được thiết lập thống nhất cho người dùng.
- **Các phương án đã cân nhắc:**
  1. *Tăng sáng toàn bộ giao diện/ảnh camera* — ảnh hưởng cả camera context và các thành phần khác. Loại.
  2. *Dùng tiện ích 3DCuboidChill, tích hợp vào Appearance và chỉ lọc canvas point cloud chính* — đúng pain point,
     có thể điều chỉnh theo nhu cầu và không sửa dữ liệu annotation. **Chọn.**
- **Quyết định:** Dùng `3DCuboidChill` để điều chỉnh `Point cloud brightness` từ 100% đến 300%. Tính năng chỉ thay đổi
  lớp hiển thị point cloud chính, không thay đổi ảnh camera, tọa độ, annotation hoặc dữ liệu cuboid.
- **Việc phải làm theo:**
  - [x] Tích hợp panel vào khu vực Appearance của CVAT (Nguyễn Quang Thức)
  - [x] Thêm thanh điều chỉnh brightness 100%–300% và ghi nhớ thiết lập (Nguyễn Quang Thức)
  - [x] Đóng gói và gửi tiện ích lên Chrome Web Store để xét duyệt (Nguyễn Quang Thức)
- **Trạng thái:** Hiệu lực từ 26/11/2026

---

## Mẫu để copy

```markdown
## QĐ-NNN

**Quyết định trong một dòng**

- **Ngày:** dd/mm/yyyy
- **Người tham gia:** @ (chốt), @, @
- **Xuất phát từ:** [P-NNN](problem-backlog.md#p-nnn) | Họp tuần NN | …
- **Bối cảnh:** vì sao phải quyết định
- **Các phương án đã cân nhắc:**
  1. *Phương án* — ưu / nhược. Loại hoặc **Chọn.**
  2. *Phương án* — ưu / nhược. Loại hoặc **Chọn.**
- **Quyết định:** đủ rõ để người không dự họp vẫn làm đúng
- **Việc phải làm theo:**
  - [ ] việc (@người phụ trách)
- **Trạng thái:** Hiệu lực
```

Nhớ thêm một dòng vào bảng **Danh sách** ở đầu file, và đóng mục P-xxx tương ứng trong backlog.
