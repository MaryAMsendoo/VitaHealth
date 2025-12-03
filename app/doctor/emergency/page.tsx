// app/doctoremergency/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  AlertTriangle,
  Clock,
  Phone,
  MapPin,
  Heart,
  Thermometer,
  Droplets,
  Activity,
  MessageSquare,
  CheckCircle,
  XCircle,
  Search,
  Bell,
  Ambulance,
  Stethoscope,
  AlertCircle
} from 'lucide-react'

interface EmergencyCase {
  id: string
  patientName: string
  age: number
  gender: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  symptoms: string[]
  vitalSigns: {
    heartRate: number
    bloodPressure: string
    temperature: number
    oxygenSaturation: number
  }
  location: string
  contact: string
  waitingTime: number // in minutes
  status: 'pending' | 'in-progress' | 'resolved' | 'transferred'
  assignedDoctor?: string
  notes?: string
}

export default function EmergencyPage() {
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCase, setSelectedCase] = useState<EmergencyCase | null>(null)

  const emergencyCases: EmergencyCase[] = [
    {
      id: 'EM001',
      patientName: 'Mary Msendoo',
      age: 58,
      gender: 'Female',
      priority: 'critical',
      symptoms: ['Chest pain', 'Shortness of breath', 'Nausea', 'Sweating'],
      vitalSigns: {
        heartRate: 120,
        bloodPressure: '180/110',
        temperature: 37.2,
        oxygenSaturation: 88
      },
      location: 'Emergency Room - Bed 3',
      contact: '+234 807 123 4567',
      waitingTime: 5,
      status: 'pending',
      notes: 'Possible myocardial infarction. Need immediate ECG and cardiac enzymes.'
    },
    {
      id: 'EM002',
      patientName: 'Raphel Oryiman',
      age: 32,
      gender: 'Male',
      priority: 'high',
      symptoms: ['Severe headache', 'Blurred vision', 'Nausea', 'Photophobia'],
      vitalSigns: {
        heartRate: 95,
        bloodPressure: '140/90',
        temperature: 38.5,
        oxygenSaturation: 96
      },
      location: 'Triage Area',
      contact: '+234 808 234 5678',
      waitingTime: 15,
      status: 'pending',
      assignedDoctor: 'Dr. Raphel'
    },
    {
      id: 'EM003',
      patientName: 'Rejoice Ukange',
      age: 45,
      gender: 'Female',
      priority: 'medium',
      symptoms: ['Abdominal pain', 'Vomiting', 'Fever'],
      vitalSigns: {
        heartRate: 85,
        bloodPressure: '130/85',
        temperature: 39.2,
        oxygenSaturation: 97
      },
      location: 'Observation Room',
      contact: '+234 809 345 6789',
      waitingTime: 25,
      status: 'in-progress',
      assignedDoctor: 'Dr. Smith',
      notes: 'Possible appendicitis. Awaiting ultrasound results.'
    },
    {
      id: 'EM004',
      patientName: 'Maria Garcia',
      age: 28,
      gender: 'Female',
      priority: 'high',
      symptoms: ['Difficulty breathing', 'Wheezing', 'Cough'],
      vitalSigns: {
        heartRate: 110,
        bloodPressure: '125/80',
        temperature: 37.8,
        oxygenSaturation: 92
      },
      location: 'ER - Bed 5',
      contact: '+234 810 456 7890',
      waitingTime: 10,
      status: 'pending'
    },
    {
      id: 'EM005',
      patientName: 'James Johnson',
      age: 65,
      gender: 'Male',
      priority: 'low',
      symptoms: ['Minor laceration', 'Mild pain'],
      vitalSigns: {
        heartRate: 75,
        bloodPressure: '120/80',
        temperature: 36.8,
        oxygenSaturation: 98
      },
      location: 'Minor Injuries Unit',
      contact: '+234 811 567 8901',
      waitingTime: 45,
      status: 'pending'
    },
    {
      id: 'EM006',
      patientName: 'Sarah Johnson',
      age: 42,
      gender: 'Female',
      priority: 'critical',
      symptoms: ['Seizure', 'Loss of consciousness'],
      vitalSigns: {
        heartRate: 130,
        bloodPressure: '170/100',
        temperature: 38.9,
        oxygenSaturation: 85
      },
      location: 'ICU - Bed 2',
      contact: '+234 812 678 9012',
      waitingTime: 2,
      status: 'in-progress',
      assignedDoctor: 'Dr. Raphel',
      notes: 'Status epilepticus. Administered diazepam. Monitoring neurological status.'
    }
  ]

  const filteredCases = emergencyCases.filter(caseItem => {
    const matchesPriority = priorityFilter === 'all' || caseItem.priority === priorityFilter
    const matchesStatus = statusFilter === 'all' || caseItem.status === statusFilter
    const matchesSearch = searchTerm === '' || 
                         caseItem.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.symptoms.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))

    return matchesPriority && matchesStatus && matchesSearch
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-red-100 text-red-800'
      case 'in-progress': return 'bg-blue-100 text-blue-800'
      case 'resolved': return 'bg-green-100 text-green-800'
      case 'transferred': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-600" />
      case 'high': return <AlertCircle className="w-5 h-5 text-orange-600" />
      case 'medium': return <AlertCircle className="w-5 h-5 text-yellow-600" />
      case 'low': return <AlertCircle className="w-5 h-5 text-green-600" />
      default: return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  const handleAcceptCase = (caseId: string) => {
    console.log(`Accepting case ${caseId}`)
    // Update case status to in-progress and assign to current doctor
  }

  const handleResolveCase = (caseId: string) => {
    console.log(`Resolving case ${caseId}`)
    // Update case status to resolved
  }

  const handleTransferCase = (caseId: string) => {
    console.log(`Transferring case ${caseId}`)
    // Transfer case to another doctor or department
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Emergency Queue</h1>
          <p className="text-gray-600 mt-1">Monitor and manage emergency cases in real-time</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
            <Bell className="w-4 h-4" />
            Alert All Staff
          </button>
          <Link
            href="/doctoremergency/protocols"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <Stethoscope className="w-4 h-4" />
            View Protocols
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {emergencyCases.filter(c => c.priority === 'critical').length}
            </div>
          </div>
          <div className="text-gray-600 text-sm mb-1">Critical Cases</div>
          <div className="text-red-600 text-xs font-medium">Immediate attention required</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {emergencyCases.filter(c => c.status === 'pending').length}
            </div>
          </div>
          <div className="text-gray-600 text-sm mb-1">Pending Cases</div>
          <div className="text-orange-600 text-xs font-medium">Waiting for attention</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {Math.max(...emergencyCases.map(c => c.waitingTime))}
            </div>
          </div>
          <div className="text-gray-600 text-sm mb-1">Longest Wait Time</div>
          <div className="text-blue-600 text-xs font-medium">Minutes</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {emergencyCases.filter(c => c.status === 'in-progress' && c.assignedDoctor === 'Dr. Raphel').length}
            </div>
          </div>
          <div className="text-gray-600 text-sm mb-1">Your Active Cases</div>
          <div className="text-green-600 text-xs font-medium">Currently handling</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search patients or symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="transferred">Transferred</option>
          </select>

          <button 
            onClick={() => {
              setSearchTerm('')
              setPriorityFilter('all')
              setStatusFilter('all')
            }}
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 text-gray-700"
          >
            <XCircle className="w-4 h-4" />
            Clear Filters
          </button>
        </div>
      </div>

      {/* Emergency Cases Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCases.map((caseItem) => (
          <div 
            key={caseItem.id} 
            className={`border rounded-xl overflow-hidden transition-all hover:shadow-lg ${
              caseItem.priority === 'critical'
                ? 'border-red-300'
                : caseItem.priority === 'high'
                ? 'border-orange-300'
                : caseItem.priority === 'medium'
                ? 'border-yellow-300'
                : 'border-green-300'
            }`}
          >
            {/* Case Header */}
            <div className={`p-4 ${
              caseItem.priority === 'critical'
                ? 'bg-red-50'
                : caseItem.priority === 'high'
                ? 'bg-orange-50'
                : caseItem.priority === 'medium'
                ? 'bg-yellow-50'
                : 'bg-green-50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {getPriorityIcon(caseItem.priority)}
                  <div>
                    <h3 className="font-semibold text-gray-900">{caseItem.patientName}</h3>
                    <div className="text-sm text-gray-600">
                      {caseItem.age}y • {caseItem.gender} • {caseItem.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(caseItem.priority)}`}>
                    {caseItem.priority.toUpperCase()}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(caseItem.status)}`}>
                    {caseItem.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Waiting Time */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="font-medium">Waiting:</span>
                  <span className={`font-bold ${
                    caseItem.waitingTime > 30 ? 'text-red-600' :
                    caseItem.waitingTime > 15 ? 'text-orange-600' :
                    'text-green-600'
                  }`}>
                    {caseItem.waitingTime} minutes
                  </span>
                </div>
                {caseItem.assignedDoctor && (
                  <div className="text-sm text-gray-600">
                    Assigned: <span className="font-medium">{caseItem.assignedDoctor}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Case Details */}
            <div className="p-4 bg-white">
              {/* Symptoms */}
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">Symptoms</div>
                <div className="flex flex-wrap gap-1">
                  {caseItem.symptoms.map((symptom, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>

              {/* Vital Signs */}
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">Vital Signs</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <Heart className="w-4 h-4 text-red-600" />
                    <div>
                      <div className="text-xs text-gray-600">Heart Rate</div>
                      <div className={`font-semibold ${
                        caseItem.vitalSigns.heartRate > 100 ? 'text-red-600' :
                        caseItem.vitalSigns.heartRate < 60 ? 'text-blue-600' :
                        'text-gray-900'
                      }`}>
                        {caseItem.vitalSigns.heartRate} bpm
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <Activity className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="text-xs text-gray-600">Blood Pressure</div>
                      <div className={`font-semibold ${
                        parseInt(caseItem.vitalSigns.bloodPressure.split('/')[0]) > 140 ? 'text-red-600' :
                        'text-gray-900'
                      }`}>
                        {caseItem.vitalSigns.bloodPressure}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <Thermometer className="w-4 h-4 text-orange-600" />
                    <div>
                      <div className="text-xs text-gray-600">Temperature</div>
                      <div className={`font-semibold ${
                        caseItem.vitalSigns.temperature > 38 ? 'text-red-600' :
                        'text-gray-900'
                      }`}>
                        {caseItem.vitalSigns.temperature}°C
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <Droplets className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-600">O₂ Saturation</div>
                      <div className={`font-semibold ${
                        caseItem.vitalSigns.oxygenSaturation < 92 ? 'text-red-600' :
                        'text-gray-900'
                      }`}>
                        {caseItem.vitalSigns.oxygenSaturation}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{caseItem.contact}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{caseItem.location}</span>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {caseItem.notes && (
                <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Notes</div>
                  <div className="text-sm text-gray-700">{caseItem.notes}</div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                {caseItem.status === 'pending' && (
                  <button
                    onClick={() => handleAcceptCase(caseItem.id)}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Accept Case
                  </button>
                )}
                {caseItem.status === 'in-progress' && caseItem.assignedDoctor === 'Dr. Raphel' && (
                  <button
                    onClick={() => handleResolveCase(caseItem.id)}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Mark Resolved
                  </button>
                )}
                <button
                  onClick={() => setSelectedCase(caseItem)}
                  className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  View Details
                </button>
                <button
                  onClick={() => handleTransferCase(caseItem.id)}
                  className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Ambulance className="w-4 h-4" />
                  Transfer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCases.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
          <p className="text-gray-500">No emergency cases found matching your criteria.</p>
          <button 
            onClick={() => {
              setSearchTerm('')
              setPriorityFilter('all')
              setStatusFilter('all')
            }}
            className="text-[#2E37A4] hover:underline mt-2"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Emergency Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Ambulance className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Emergency Response Team</h3>
              <p className="text-white/80">Available 24/7</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span>Code Blue (Cardiac):</span>
              <span className="font-bold">5555</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Rapid Response:</span>
              <span className="font-bold">3333</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Trauma Team:</span>
              <span className="font-bold">7777</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">On-Call Specialists</h3>
              <p className="text-white/80">Immediate consultation</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span>Cardiology:</span>
              <span className="font-bold">+234 800 111 2222</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Neurology:</span>
              <span className="font-bold">+234 800 222 3333</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Surgery:</span>
              <span className="font-bold">+234 800 333 4444</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}