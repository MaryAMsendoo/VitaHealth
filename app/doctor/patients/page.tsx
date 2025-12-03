// app/doctorpatients/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Search,
  Filter,
  UserPlus,
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  Eye,
  Edit,
  FileText,
  MapPin,
  User
} from 'lucide-react'

interface Patient {
  id: string
  name: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  email: string
  phone: string
  lastVisit: string
  nextAppointment: string
  condition: string
  status: 'active' | 'inactive' | 'critical'
}

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [genderFilter, setGenderFilter] = useState('all')

  const patients: Patient[] = [
    {
      id: '1',
      name: 'Mary Msendoo',
      age: 45,
      gender: 'Female',
      email: 'mary.msen@example.com',
      phone: '+234 801 234 5678',
      lastVisit: '2024-03-15',
      nextAppointment: '2024-03-25',
      condition: 'Hypertension',
      status: 'active'
    },
    {
      id: '2',
      name: 'Raphael Oryiman',
      age: 62,
      gender: 'Male',
      email: 'rapheal.oryiman@example.com',
      phone: '+234 802 345 6789',
      lastVisit: '2024-03-10',
      nextAppointment: '2024-03-20',
      condition: 'Diabetes Type 2',
      status: 'active'
    },
    {
      id: '3',
      name: 'Rejoice Ukange',
      age: 28,
      gender: 'Female',
      email: 'rejoice.ukange@example.com',
      phone: '+234 803 456 7890',
      lastVisit: '2024-03-12',
      nextAppointment: '2024-04-01',
      condition: 'Migraine',
      status: 'inactive'
    },
    {
      id: '4',
      name: 'James David',
      age: 55,
      gender: 'Male',
      email: 'james.david@example.com',
      phone: '+234 804 567 8901',
      lastVisit: '2024-03-14',
      nextAppointment: '2024-03-18',
      condition: 'Cardiac Arrhythmia',
      status: 'critical'
    },
    {
      id: '5',
      name: 'Joyce Msen',
      age: 38,
      gender: 'Female',
      email: 'Joyce.msen@example.com',
      phone: '+234 805 678 9012',
      lastVisit: '2024-03-05',
      nextAppointment: '2024-03-22',
      condition: 'Asthma',
      status: 'active'
    },
    {
      id: '6',
      name: 'Michael shadrach',
      age: 50,
      gender: 'Male',
      email: 'michael.sharach@example.com',
      phone: '+234 806 789 0123',
      lastVisit: '2024-03-08',
      nextAppointment: '2024-03-28',
      condition: 'Diabetes Type 1',
      status: 'active'
    }
  ]

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || patient.status === statusFilter
    const matchesGender = genderFilter === 'all' || patient.gender === genderFilter
    
    return matchesSearch && matchesStatus && matchesGender
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'critical': return 'bg-red-100 text-red-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Patients</h1>
          <p className="text-gray-600 mt-1">Manage and view all patient records</p>
        </div>
        <Link
          href="/doctorpatients/new"
          className="bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <UserPlus className="w-4 h-4" />
          Add New Patient
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search patients by name, email, or condition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="critical">Critical</option>
          </select>

          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredPatients.length} of {patients.length} patients
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Filter className="w-4 h-4" />
          <span>Filtered by: {statusFilter !== 'all' && `Status: ${statusFilter}`} {genderFilter !== 'all' && `Gender: ${genderFilter}`}</span>
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Medical Info
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Visit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Appointment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-full flex items-center justify-center text-white font-medium">
                        {patient.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                        <div className="text-sm text-gray-500">
                          {patient.age} years • {patient.gender}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-900">
                        <Mail className="w-3 h-3" />
                        {patient.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Phone className="w-3 h-3" />
                        {patient.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-2">
                      <span className="text-sm text-gray-900">{patient.condition}</span>
                      <div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                          {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(patient.lastVisit)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-sm text-gray-900">{formatDate(patient.nextAppointment)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/doctor/patients/${patient.id}`}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="View Profile"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/doctor/patients/${patient.id}/edit`}
                        className="text-gray-600 hover:text-gray-900 p-1"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/doctor/patients/${patient.id}/records`}
                        className="text-green-600 hover:text-green-900 p-1"
                        title="Medical Records"
                      >
                        <FileText className="w-4 h-4" />
                      </Link>
                      <button className="text-gray-400 hover:text-gray-600 p-1">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No patients found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchTerm('')
                setStatusFilter('all')
                setGenderFilter('all')
              }}
              className="text-[#2E37A4] hover:underline mt-2"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>      
    </div>
  )
}