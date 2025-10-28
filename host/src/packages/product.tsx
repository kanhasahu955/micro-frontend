import React, { Suspense } from 'react'

const DashboardApp = React.lazy(() => import('dashboard/DashboardApp'))

export default function DashboardRemote() {
  return (
    <Suspense fallback={<div>Loading dashboard...</div>}>
      <DashboardApp />
    </Suspense>
  )
}
