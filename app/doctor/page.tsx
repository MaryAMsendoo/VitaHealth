 // app/doctorpage.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Users,
  Calendar,
  AlertCircle,
  FileText,
  Clock,
  User,
  Phone,
  MessageSquare,
  Pill,
  Brain
} from 'lucide-react'

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  lastVisit: string
  nextAppointment: string
  condition: string
  // status: 'stable' | 'critical' | 'improving'
}

interface Appointment {
  id: string
  patientName: string
  time: string
  type: 'consultation' | 'follow-up' | 'emergency'
  status: 'confirmed' | 'pending' | 'completed'
  condition: string
}

interface EmergencyCase {
  id: string
  patientName: string
  priority: 'high' | 'medium' | 'low'
  symptoms: string[]
  waitingTime: string
}

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'all'>('today')

  // Stats for doctor dashboard
  const stats = [
    {
      icon: Users,
      label: 'Total Patients',
      value: '156',
      change: '+12%',
      description: 'This month'
    },
    {
      icon: Calendar,
      label: 'Today\'s Appointments',
      value: '8',
      change: '+2',
      description: '3 confirmed, 1 emergency'
    },
    {
      icon: AlertCircle,
      label: 'Emergency Cases',
      value: '3',
      change: '-1',
      description: 'Waiting for attention'
    },
    {
      icon: FileText,
      label: 'Pending Prescriptions',
      value: '5',
      change: '+2',
      description: 'Need review'
    }
  ]

  const recentPatients: Patient[] = [
    {
      id: '1',
      name: 'Mary Msen',
      age: 45,
      gender: 'Female',
      lastVisit: '2 days ago',
      nextAppointment: 'Tomorrow, 10:00 AM',
      condition: 'Hypertension',
      // status: 'stable'
    },
    {
      id: '2',
      name: 'Ukange Rejoice',
      age: 62,
      gender: 'Female',
      lastVisit: '1 week ago',
      nextAppointment: 'Today, 2:00 PM',
      condition: 'Diabetes Type 2',
      // status: 'improving'
    },
    {
      id: '3',
      name: 'Oryiman Raphel',
      age: 28,
      gender: 'Male',
      lastVisit: '3 days ago',
      nextAppointment: 'Not scheduled',
      condition: 'Migraine',
      // status: 'stable'
    },
    {
      id: '4',
      name: 'Mary Ann',
      age: 55,
      gender: 'Female',
      lastVisit: 'Yesterday',
      nextAppointment: 'Today, 11:00 AM',
      condition: 'Cardiac Arrhythmia',
      // status: 'critical'
    }
  ]

  const todayAppointments: Appointment[] = [
    {
      id: '1',
      patientName: 'Mary Doo',
      time: '10:00 AM',
      type: 'follow-up',
      status: 'confirmed',
      condition: 'Hypertension'
    },
    {
      id: '2',
      patientName: 'Rejoice Ngodoo',
      time: '11:00 AM',
      type: 'emergency',
      status: 'confirmed',
      condition: 'Cardiac Arrhythmia'
    },
    {
      id: '3',
      patientName: 'Emma David',
      time: '2:00 PM',
      type: 'consultation',
      status: 'pending',
      condition: 'General Checkup'
    },
    {
      id: '4',
      patientName: 'Michael Shadrach',
      time: '3:30 PM',
      type: 'follow-up',
      status: 'confirmed',
      condition: 'Diabetes'
    }
  ]

  const emergencyQueue: EmergencyCase[] = [
    {
      id: '1',
      patientName: 'David Wilson',
      priority: 'high',
      symptoms: ['Chest pain', 'Shortness of breath'],
      waitingTime: '15 mins'
    },
    {
      id: '2',
      patientName: 'Lisa Rodriguez',
      priority: 'medium',
      symptoms: ['High fever', 'Severe headache'],
      waitingTime: '25 mins'
    },
    {
      id: '3',
      patientName: 'Thomas Anderson',
      priority: 'low',
      symptoms: ['Minor injury', 'Mild pain'],
      waitingTime: '45 mins'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable': return 'bg-green-100 text-green-800'
      case 'critical': return 'bg-red-100 text-red-800'
      case 'improving': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, Dr. ! Here's your daily overview</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/doctor/prescription-aid"
            className="bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Brain className="w-4 h-4" />
            Prescription Aid
          </Link>
          <Link
            href="/doctor/patients/new"
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors"
          >
            <User className="w-4 h-4" />
            Add Patient
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white rounded-full flex items-center justify-center">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                stat.change.startsWith('+') 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {stat.change}
              </div>
            </div>
            <div className="text-gray-600 text-sm mb-1">{stat.label}</div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
            <div className="text-gray-500 text-xs">{stat.description}</div>
          </div>
        ))}
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Recent Patients */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Patients */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Patients</h2>
              <Link 
                href="/doctor/patients"
                className="text-blue-600 text-sm font-medium hover:underline"
              >
                View all patients
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-full flex items-center justify-center text-white font-medium">
                      {patient.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-semibold text-gray-900">{patient.name}</div>
                        {/* <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(patient.status)}`}>
                          {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                        </span> */}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-4 mt-1">
                        <span>{patient.age} years • {patient.gender}</span>
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {patient.condition}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">Last visit: {patient.lastVisit}</div>
                    {patient.nextAppointment !== 'Not scheduled' ? (
                      <div className="text-sm text-blue-600 flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        {patient.nextAppointment}
                      </div>
                    ) : (
                      <button className="text-sm text-blue-600 hover:text-blue-700 mt-1">
                        Schedule follow-up
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Appointments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Today's Appointments</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('today')}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    activeTab === 'today'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Today
                </button>
                <button
                  onClick={() => setActiveTab('upcoming')}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    activeTab === 'upcoming'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Upcoming
                </button>
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    activeTab === 'all'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  All
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      {appointment.type === 'emergency' ? (
                        <AlertCircle className="w-6 h-6 text-red-600" />
                      ) : appointment.type === 'follow-up' ? (
                        <Calendar className="w-6 h-6 text-blue-600" />
                      ) : (
                        <User className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{appointment.patientName}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          appointment.type === 'emergency'
                            ? 'bg-red-100 text-red-700'
                            : appointment.type === 'follow-up'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {appointment.type}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {appointment.condition}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{appointment.time}</div>
                    <button className={`text-sm mt-1 px-3 py-1 rounded-full ${
                      appointment.status === 'confirmed'
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : appointment.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    }`}>
                      {appointment.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Emergency & Quick Actions */}
        <div className="space-y-6">
          {/* Emergency Queue */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                Emergency Queue
              </h2>
              <Link 
                href="/doctor/emergency"
                className="text-red-600 text-sm font-medium hover:underline"
              >
                View all
              </Link>
            </div>
            
            <div className="space-y-3">
              {emergencyQueue.map((caseItem) => (
                <div 
                  key={caseItem.id}
                  className={`p-3 rounded-lg border ${
                    caseItem.priority === 'high'
                      ? 'border-red-200 bg-red-50' 
                      : caseItem.priority === 'medium'
                      ? 'border-yellow-200 bg-yellow-50'
                      : 'border-green-200 bg-green-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{caseItem.patientName}</div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(caseItem.priority)}`}>
                        Priority: {caseItem.priority}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {caseItem.waitingTime}
                    </div>
                  </div>
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">Symptoms:</span> {caseItem.symptoms.join(', ')}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 bg-red-600 text-white py-1.5 rounded text-xs font-medium hover:bg-red-700 transition-colors">
                      Accept Case
                    </button>
                    <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-1.5 rounded text-xs font-medium hover:bg-gray-50 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/doctor/prescriptions/new"
                className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors text-center group"
              >
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-200 transition-colors">
                  <Pill className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-gray-900">New Prescription</div>
              </Link>
              
              <Link
                href="/doctor/records/new"
                className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors text-center group"
              >
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-green-200 transition-colors">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-gray-900">Add Record</div>
              </Link>
              
              <Link
                href="/doctor/consultation"
                className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors text-center group"
              >
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-purple-200 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-gray-900">Start Consultation</div>
              </Link>
              
              <Link
                href="/doctor/messages"
                className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors text-center group"
              >
                <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-orange-200 transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-gray-900">Messages</div>
              </Link>
            </div>
          </div>

          {/* AI Assistance */}
          <div className="bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">AI Prescription Aid</h3>
                <p className="text-sm text-white/80">Get medication suggestions</p>
              </div>
            </div>
            
            <Link
              href="/doctor/prescription-aid"
              className="w-full bg-white text-[#2E37A4] py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <Brain className="w-4 h-4" />
              Try Prescription Aid
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}