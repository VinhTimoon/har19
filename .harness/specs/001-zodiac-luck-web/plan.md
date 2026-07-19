# Plan: Ứng dụng cung hoàng đạo và vận may

**Status:** draft

**Baseline:** Repo chưa có lệnh test/lint/build; `package.json` hiện chỉ có dependency `harness-skills`.

## Assumptions

- Frontend dùng Vite + React, JavaScript/JSX và CSS thuần.
- UI dùng Atomic Design: `atoms`, `molecules`, `organisms`, `templates`, `pages`.
- Phát triển theo TDD: Red → Green → Refactor; test logic trước, component sau, E2E cuối.
- MVP lưu local-only bằng `localStorage`, không có backend hay tài khoản.
- Giao diện mặc định tiếng Việt; nội dung vận may là bộ nội dung tĩnh theo 12 cung.

## Code quality rules

- Component React nhỏ, một trách nhiệm; ưu tiên composition hơn component quá nhiều props.
- Logic cung hoàng đạo và persistence nằm ngoài JSX, có type shape/documentation rõ ràng.
- Không dùng magic string cho key `localStorage`; xử lý lỗi parse dữ liệu cũ an toàn.
- Form có label, trạng thái lỗi và keyboard accessibility; không dùng index làm key cho danh sách động.
- Mỗi thay đổi chức năng phải có unit/component test tương ứng trước hoặc cùng commit.

## Task 1: Khởi tạo Vite + React và Atomic Design

- Spec: Goal, responsive UI, acceptance criteria 1–2 và 5.
- Files: `package.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles.css`, `vite.config.js`.
- Do:
  - Cấu hình Vite, React, Vitest và scripts `dev`, `build`, `test`, `preview`.
  - Tạo cấu trúc `src/components/{atoms,molecules,organisms,templates,pages}`.
  - Xác định component: atoms (Button, Input, Badge), molecules (BirthDateForm, FortuneMetric), organisms (SearchPanel, ResultPanel, ProfilePanel, HistoryPanel), template và page chính.
  - Thiết kế responsive, không cuộn ngang trên mobile.
- Verify: `npm run build`

## Task 2: TDD cho dữ liệu và logic 12 cung

- Spec: Xác định đúng cung và acceptance criteria 1, 5.
- Files: `src/data/zodiac.js`, `src/lib/zodiac.js`, `src/lib/zodiac.test.js`.
- Do:
  - Viết test trước cho 12 cung, ngày chuyển cung, tháng 2, ngày thiếu và ngày ngoài phạm vi.
  - Implement bảng dữ liệu và hàm validate/resolve cung để test chuyển xanh.
  - Refactor để logic thuần, không phụ thuộc UI hoặc ngày hiện tại.
- Verify: `npm test -- --run src/lib/zodiac.test.js`

## Task 3: TDD cho nội dung vận may và UI kết quả

- Spec: Kết quả gồm 4 lĩnh vực, số/màu may mắn và disclaimer.
- Files: `src/data/fortunes.js`, `src/components/atoms/*`, `src/components/molecules/*`, `src/components/organisms/ResultPanel.jsx`, `src/components/organisms/ResultPanel.test.jsx`.
- Do:
  - Viết test component cho trạng thái rỗng, kết quả đủ 6 nhóm, disclaimer và lỗi nhập liệu.
  - Tạo nội dung tĩnh đủ 12 cung, rồi implement các component Atomic tương ứng.
  - Refactor props/API component và CSS để giao diện dễ đọc, responsive.
- Verify: `npm test -- --run src/components/organisms/ResultPanel.test.jsx` và `npm run build`

## Task 4: TDD cho hồ sơ và lịch sử local-only

- Spec: Lưu hồ sơ, lưu/mở/xóa lịch sử; acceptance criteria 3–4.
- Files: `src/lib/storage.js`, `src/lib/storage.test.js`, `src/components/organisms/ProfilePanel.jsx`, `src/components/organisms/HistoryPanel.jsx`.
- Do:
  - Viết test cho CRUD hồ sơ, snapshot lịch sử, sắp xếp mới nhất, xóa và dữ liệu `localStorage` không hợp lệ.
  - Implement storage adapter với schema/key tập trung và xử lý lỗi an toàn.
  - Kết nối organism với page; thông báo dữ liệu chỉ lưu trên thiết bị hiện tại.
- Verify: `npm test -- --run src/lib/storage.test.js`

## Task 5: Tích hợp page và kiểm thử component theo TDD

- Spec: Toàn bộ acceptance criteria.
- Files: `src/components/templates/*`, `src/components/pages/*`, `src/App.jsx`, `src/**/*.test.jsx`.
- Do:
  - Viết test cho luồng form → kết quả → lưu lịch sử → mở lại → xóa.
  - Implement state orchestration ở page, giữ business logic trong `src/lib`.
  - Bổ sung accessibility cơ bản: label, focus, thông báo lỗi và tương phản.
- Verify: `npm test -- --run` và `npm run build`

## Task 6: Thiết lập và chạy 3 kịch bản E2E

- Spec: acceptance criteria 1–5, đặc biệt tra cứu, hồ sơ và lịch sử.
- Files: `playwright.config.js`, `e2e/zodiac.spec.js`, `package.json`.
- Do:
  - Cấu hình Playwright chạy app qua Vite preview/dev server và reset storage trước mỗi test.
  - Kịch bản 1 — Tra cứu hợp lệ: nhập 21/03, submit, xác nhận cung Bạch Dương và đủ tình cảm/công việc/tài chính/sức khỏe/số/màu cùng disclaimer.
  - Kịch bản 2 — Validation: submit thiếu ngày/tháng và ngày không hợp lệ, xác nhận lỗi hiển thị, không có kết quả và không tạo history.
  - Kịch bản 3 — Persistence: tạo hồ sơ, tra cứu, refresh, mở history, xác nhận kết quả còn đó, rồi xóa hồ sơ/history và xác nhận biến mất.
- Verify: `npx playwright test`

## Task 7: Hoàn thiện tài liệu và kiểm tra cuối

- Spec: Toàn bộ acceptance criteria và out of scope.
- Files: `README.md`, cấu hình lint nếu bổ sung, test files liên quan.
- Do:
  - Ghi cách chạy, test, E2E, giới hạn MVP và chính sách local-only.
  - Kiểm tra thủ công viewport mobile/desktop và keyboard navigation.
  - Chạy toàn bộ test và build trước khi bàn giao.
- Verify: `npm test -- --run`, `npx playwright test`, `npm run build`
