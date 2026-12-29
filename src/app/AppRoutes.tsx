import { Navigate, Route, Routes } from 'react-router'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/today" replace />} />

      <Route path="/today" element={<h1>امروز</h1>} />
      <Route path="/inbox" element={<h1>صندوق ورودی</h1>} />
      <Route path="/overdue" element={<h1>عقب‌افتاده</h1>} />
      <Route path="/unscheduled" element={<h1>بدون تاریخ</h1>} />
      <Route path="/completed" element={<h1>انجام‌شده</h1>} />

      <Route path="*" element={<h1>صفحه پیدا نشد</h1>} />
    </Routes>
  )
}
