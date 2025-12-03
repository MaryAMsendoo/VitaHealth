// app/doctorappointments/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Calendar as CalendarIcon,
  Clock,
  User,
  Video,
  MapPin,
  CheckCircle,
  XCircle,
  MoreVertical,
  Filter,
  Search,
  Plus,
  Download,
  AlertCircle,
  Phone,
  Mail
} from 'lucide-react'

interface Appointment {
  id: string
  patientId: string
  patientName: string
  patientAge: number
  patientGender: string
  date: string
  time: string
  duration: number
  type: 'in-person' | 'online' | 'emergency'
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show'
  condition: string
  notes?: string
  contactInfo: {
    phone: string
    email: string
  }
}

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const appointments: Appointment[] = [
    {
      id: '1',
      patientId: 'P001',
      patientName: 'Mary Msendoo',
      patientAge: 45,
      patientGender: 'Female',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      duration: 30,
      type: 'in-person',
      status: 'confirmed',
      condition: 'Hypertension Follow-up',
      notes: 'Need to check blood pressure readings',
      contactInfo: {
        phone: '+234 801 234 5678',
        email: 'mary.msendoo@example.com'
      }
    },
    {
      id: '2',
      patientId: 'P002',
      patientName: 'Msendoo Nick',
      patientAge: 62,
      patientGender: 'Male',
      date: new Date().toISOString().split('T')[0],
      time: '11:30',
      duration: 45,
      type: 'online',
      status: 'scheduled',
      condition: 'Diabetes Management',
      contactInfo: {
        phone: '+234 802 345 6789',
        email: 'robert.wilson@example.com'
      }
    },
    {
      id: '3',
      patientId: 'P003',
      patientName: 'Raphael Oryiman',
      patientAge: 55,
      patientGender: 'Male',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      duration: 60,
      type: 'emergency',
      status: 'scheduled',
      condition: 'Cardiac Arrhythmia',
      notes: 'Emergency consultation, monitor ECG',
      contactInfo: {
        phone: '+234 804 567 8901',
      email: 'rapheal.oryiman@example.com',
      }
    },
    {
      id: '4',
      patientId: 'P004',
      patientName: 'Rejoice Ukange',
      patientAge: 38,
      patientGender: 'Female',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '09:00',
      duration: 30,
      type: 'online',
      status: 'confirmed',
      condition: 'Asthma Review',
      contactInfo: {
        phone: '+234 805 678 9012',
        email: 'rejoice.ukange@example.com'
      }
    },
    {
      id: '5',
      patientId: 'P005',
      patientName: 'James David',
      patientAge: 28,
      patientGender: 'Male',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '15:30',
      duration: 45,
      type: 'in-person',
      status: 'scheduled',
      condition: 'Migraine Treatment',
      contactInfo: {
        phone: '+234 803 456 7890',
        email: 'james.david@example.com'
      }
    },
    {
      id: '6',
      patientId: 'P006',
      patientName: 'Michael John',
      patientAge: 50,
      patientGender: 'Male',
      date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      time: '11:00',
      duration: 30,
      type: 'in-person',
      status: 'completed',
      condition: 'Diabetes Checkup',
      contactInfo: {
        phone: '+234 806 789 0123',
        email: 'michael.john@example.com'
      }
    }
  ]

  // Filter appointments based on selected date, status, type, and search
  const filteredAppointments = appointments.filter(appointment => {
    const matchesDate = appointment.date === selectedDate
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter
    const matchesType = typeFilter === 'all' || appointment.type === typeFilter
    const matchesSearch = searchTerm === '' || 
                         appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.condition.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesDate && matchesStatus && matchesType && matchesSearch
  })

  // Group appointments by time slot
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ]

  const getAppointmentForTimeSlot = (time: string) => {
    return filteredAppointments.find(appt => {
      const appointmentHour = parseInt(appt.time.split(':')[0])
      const slotHour = parseInt(time.split(':')[0])
      return appointmentHour === slotHour
    })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'no-show': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'in-person': return 'bg-blue-100 text-blue-800'
      case 'online': return 'bg-purple-100 text-purple-800'
      case 'emergency': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage and schedule patient appointments</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link
            href="/doctorappointments/schedule"
            className="bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Schedule New
          </Link>
        </div>
      </div>

      {/* Calendar & Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Date Picker */}
          <div className="lg:w-1/3">
            <div className="sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Select Date
              </h3>
              <div className="space-y-2">
                {[
                  { label: 'Today', date: new Date() },
                  { label: 'Tomorrow', date: new Date(Date.now() + 86400000) },
                  { label: 'Day After Tomorrow', date: new Date(Date.now() + 2 * 86400000) },
                ].map((day) => (
                  <button
                    key={day.label}
                    onClick={() => setSelectedDate(day.date.toISOString().split('T')[0])}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selectedDate === day.date.toISOString().split('T')[0]
                        ? 'border-[#2E37A4] bg-blue-50 text-[#2E37A4]'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">{day.label}</div>
                    <div className="text-sm text-gray-500">
                      {day.date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </div>
                  </button>
                ))}
              </div>
              
              {/* Date Input */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Custom Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Appointments List */}
          <div className="lg:w-2/3">
            {/* Filters */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search appointments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="in-person">In-Person</option>
                  <option value="online">Online</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>
            </div>

            {/* Selected Date Header */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Appointments for {formatDate(selectedDate)}
              </h2>
              <p className="text-gray-600 mt-1">
                {filteredAppointments.length} appointment(s) found
              </p>
            </div>

            {/* Time Slot Schedule */}
            <div className="space-y-4">
              {timeSlots.map((time) => {
                const appointment = getAppointmentForTimeSlot(time)
                const endTime = `${parseInt(time.split(':')[0]) + 1}:00`
                
                return (
                  <div key={time} className="flex gap-4">
                    {/* Time Slot */}
                    <div className="w-24 flex-shrink-0">
                      <div className="text-sm font-medium text-gray-900">{time} - {endTime}</div>
                      <div className="text-xs text-gray-500">1 hour</div>
                    </div>

                    {/* Appointment Card or Empty Slot */}
                    {appointment ? (
                      <div className={`flex-1 p-4 border rounded-lg ${
                        appointment.type === 'emergency' 
                          ? 'border-red-200 bg-red-50' 
                          : appointment.type === 'online'
                          ? 'border-purple-200 bg-purple-50'
                          : 'border-blue-200 bg-blue-50'
                      }`}>
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <div className="font-semibold text-gray-900">{appointment.patientName}</div>
                                <div className="text-sm text-gray-500">
                                  {appointment.patientAge}y • {appointment.patientGender} • {appointment.condition}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(appointment.status)}`}>
                                  {appointment.status}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(appointment.type)}`}>
                                  {appointment.type}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                              <div className="flex items-center gap-2 text-sm">
                                {appointment.type === 'online' ? (
                                  <Video className="w-4 h-4 text-purple-600" />
                                ) : (
                                  <MapPin className="w-4 h-4 text-blue-600" />
                                )}
                                <span className="text-gray-700">
                                  {appointment.type === 'online' ? 'Video Consultation' : 'In-Person Visit'}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="w-4 h-4 text-gray-600" />
                                <span className="text-gray-700">{appointment.duration} minutes</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="w-4 h-4 text-gray-600" />
                                <span className="text-gray-700">{appointment.contactInfo.phone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="w-4 h-4 text-gray-600" />
                                <span className="text-gray-700">{appointment.contactInfo.email}</span>
                              </div>
                            </div>

                            {appointment.notes && (
                              <div className="mt-3 p-2 bg-white/50 rounded border border-gray-200">
                                <div className="text-xs font-medium text-gray-700 mb-1">Notes:</div>
                                <div className="text-xs text-gray-600">{appointment.notes}</div>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            {appointment.status === 'scheduled' && (
                              <>
                                <button className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" />
                                  Confirm
                                </button>
                                <button className="px-3 py-1.5 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors flex items-center gap-1">
                                  <XCircle className="w-3 h-3" />
                                  Cancel
                                </button>
                              </>
                            )}
                            {appointment.status === 'confirmed' && (
                              <button className="px-3 py-1.5 bg-[#2E37A4] text-white text-sm rounded-lg hover:opacity-90 transition-opacity">
                                Start Consultation
                              </button>
                            )}
                            <button className="p-1.5 text-gray-400 hover:text-gray-600">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">No appointment scheduled</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* No Appointments Message */}
            {filteredAppointments.length === 0 && (
              <div className="text-center py-12">
                <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No appointments found for this date.</p>
                <button 
                  onClick={() => {
                    setSelectedDate(new Date().toISOString().split('T')[0])
                    setStatusFilter('all')
                    setTypeFilter('all')
                    setSearchTerm('')
                  }}
                  className="text-[#2E37A4] hover:underline mt-2"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upcoming Appointments Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {appointments.filter(a => a.status === 'scheduled' || a.status === 'confirmed').length}
              </div>
              <div className="text-sm text-gray-600">Upcoming Appointments</div>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {appointments.filter(a => a.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-600">Completed Today</div>
            </div>
          </div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {appointments.filter(a => a.type === 'online').length}
              </div>
              <div className="text-sm text-gray-600">Online Consultations</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}