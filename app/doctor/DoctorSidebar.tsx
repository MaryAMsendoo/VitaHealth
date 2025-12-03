// components/doctor/doctorSidebar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home,
  Users,
  Calendar,
  FileText,
  AlertCircle,
  Bell,
  BarChart3,
  Settings,
  LogOut,
  Stethoscope,
  ClipboardList,
  Brain
} from 'lucide-react'
import { useAuth } from '@/context/UserContext'

interface DoctorSidebarProps {
  onClose?: () => void
}

export default function DoctorSidebar({ onClose }: DoctorSidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const navItems = [
    {
      name: 'Dashboard',
      href: '/doctor',
      icon: Home
    },
    {
      name: 'Patients',
      href: '/doctor/patients',
      icon: Users
    },
    {
      name: 'Appointments',
      href: '/doctor/appointments',
      icon: Calendar
    },
    {
      name: 'Prescriptions',
      href: '/doctor/prescriptions',
      icon: FileText
    },
    {
      name: 'Prescription Aid',
      href: '/doctor/prescription-aid',
      icon: Brain
    },
    {
      name: 'Emergency Queue',
      href: '/doctor/emergency',
      icon: AlertCircle
    },
    {
      name: 'Diagnosis',
      href: '/doctor/diagnosis',
      icon: Stethoscope
    },
    // {
    //   name: 'Medical Records',
    //   href: '/doctor/records',
    //   icon: ClipboardList
    // },
    {
      name: 'Notifications',
      href: '/doctor/notifications',
      icon: Bell
    },
    {
      name: 'Analytics',
      href: '/doctor/analytics',
      icon: BarChart3
    },
    {
      name: 'Settings',
      href: '/doctor/settings',
      icon: Settings
    }
  ]

  const handleNavClick = () => {
    if (onClose) onClose()
  }

  return (
    <div className="flex h-full pt-6 flex-col bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-gray-200 px-4">
        <Link href="/dashboard/doctor" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-lg flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">VitaHealth</span>
          <span className="text-xs text-blue-800 px-2 py-0.5 rounded-full">Doctor</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`)
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={handleNavClick}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-[#2E37A4]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-[#2E37A4]' : 'text-gray-500'}`} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Doctor Profile & Logout */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#2E37A4] to-[#0E9384] flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0) || 'D'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.specialization || 'Doctor'}</p>
          </div>
        </div>
        <button
          onClick={() => {
            logout()
            if (onClose) onClose()
          }}
          className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  )
}