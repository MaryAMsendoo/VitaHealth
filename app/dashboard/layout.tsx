// app/dashboard/layout.tsx - UPDATE THIS FILE
'use client'

import DashboardHeader from '@/components/DashboardHeader'
import DashboardSidebar from '@/components/DashboardSidebar'
import { useAuth } from '@/context/UserContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/signin')
    }
    
    // Add this: Redirect based on role when user is logged in
    if (user) {
      const currentPath = window.location.pathname
      
      if (user.role === 'doctor' && !currentPath.startsWith('/dashboard/doctor')) {
        router.push('/dashboard/doctor')
      } else if (user.role === 'patient' && !currentPath.startsWith('/dashboard/patient')) {
        router.push('/dashboard/patient')
      }
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2E37A4] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="bg-gray-50 min-h-screen">
      <DashboardHeader onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <DashboardSidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
          user={user}
        />
        
        <main className="flex-1 lg:ml-64 min-h-screen p-4 mt-14 md:mt-12 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}