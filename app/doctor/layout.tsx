// app/doctorlayout.tsx
'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/DashboardHeader'
import DoctorSidebar from './DoctorSidebar'

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-64 z-50">
            <DoctorSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64">
        <DoctorSidebar />
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        <DashboardHeader onMenuToggle={() => setSidebarOpen(true)} />
        <main className="pt-16 px-4 lg:px-8 py-8">
          {children}
        </main>
      </div>
    </div>
  )
}