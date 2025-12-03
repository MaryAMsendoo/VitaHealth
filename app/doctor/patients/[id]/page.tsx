// app/doctorpatients/[id]/page.tsx
'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  ArrowLeft,
  User,
  Calendar,
  FileText,
  Pill,
  Activity,
  Droplets,
  Thermometer,
  Heart,
  MapPin,
  Phone,
  Mail,
  Edit,
  Download,
  Printer,
  Share2,
  AlertCircle,
  XCircle,
  TrendingUp,
  FilePlus,
  MessageSquare,
  Video
} from 'lucide-react'

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  bloodType: string
  allergies: string[]
  chronicConditions: string[]
  contactInfo: {
    phone: string
    email: string
    address: string
    emergencyContact: {
      name: string
      relationship: string
      phone: string
    }
  }
  vitalSigns: {
    lastUpdated: string
    heartRate: number
    bloodPressure: string
    temperature: number
    oxygenSaturation: number
    weight: number
    height: number
    bmi: number
  }
  lastVisit: string
  nextAppointment: string
}

interface MedicalRecord {
  id: string
  date: string
  type: 'consultation' | 'follow-up' | 'emergency' | 'lab-test'
  diagnosis: string
  doctor: string
  notes: string
  medications?: string[]
  attachments?: string[]
}

interface Prescription {
  id: string
  date: string
  medications: {
    name: string
    dosage: string
    frequency: string
    duration: string
  }[]
  status: 'active' | 'completed' | 'cancelled'
}

export default function PatientProfilePage() {
  const params = useParams()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'records' | 'prescriptions' | 'vitals'>('overview')
  const [showNewRecordModal, setShowNewRecordModal] = useState(false)

  // Mock patient data - in real app, fetch using params.id
  const patient: Patient = {
    id: params.id as string || 'P001',
      name: 'Mary Msendoo',
    age: 45,
    gender: 'Female',
    bloodType: 'O+',
    allergies: ['Penicillin', 'Peanuts', 'Shellfish'],
    chronicConditions: ['Hypertension', 'High Cholesterol', 'Type 2 Diabetes'],
    contactInfo: {
      phone: '+234 801 234 5678',
      email: 'mary.msen@example.com',
      address: '123 Healthcare Ave, Medical District, Makurdi, Nigeria',
      emergencyContact: {
        name: 'John Doe',
        relationship: 'Spouse',
        phone: '+234 802 345 6789'
      }
    },
    vitalSigns: {
      lastUpdated: '2024-03-15',
      heartRate: 78,
      bloodPressure: '130/85',
      temperature: 36.8,
      oxygenSaturation: 98,
      weight: 68,
      height: 165,
      bmi: 25.0
    },
    lastVisit: '2024-03-15',
    nextAppointment: '2024-03-25'
  }

  const medicalRecords: MedicalRecord[] = [
    {
      id: 'R001',
      date: '2024-03-15',
      type: 'consultation',
      diagnosis: 'Hypertension Management',
      doctor: 'Dr. Raphel',
      notes: 'Patient reports stable blood pressure with current medication. Advised to continue lifestyle modifications.',
      medications: ['Lisinopril 10mg', 'Atorvastatin 20mg'],
      attachments: ['lab-results.pdf', 'ecg-report.pdf']
    },
    {
      id: 'R002',
      date: '2024-02-28',
      type: 'follow-up',
      diagnosis: 'Diabetes Follow-up',
      doctor: 'Dr. Smith',
      notes: 'HbA1c levels improved from 8.2% to 7.1%. Continue current medication and diet plan.',
      medications: ['Metformin 500mg']
    },
    {
      id: 'R003',
      date: '2024-02-10',
      type: 'lab-test',
      diagnosis: 'Routine Blood Work',
      doctor: 'Lab Dept',
      notes: 'Complete blood count and lipid profile. Results within normal ranges.',
      attachments: ['cbc-results.pdf']
    },
    {
      id: 'R004',
      date: '2024-01-20',
      type: 'emergency',
      diagnosis: 'Hypertensive Urgency',
      doctor: 'ER Dept',
      notes: 'Patient presented with BP 180/110. Administered IV medications. Admitted for observation.',
      medications: ['Labetalol IV', 'Nifedipine']
    }
  ]

  const prescriptions: Prescription[] = [
    {
      id: 'RX001',
      date: '2024-03-15',
      medications: [
        {
          name: 'Lisinopril 10mg',
          dosage: '10mg',
          frequency: 'Once daily',
          duration: '30 days'
        },
        {
          name: 'Atorvastatin 20mg',
          dosage: '20mg',
          frequency: 'Once daily at bedtime',
          duration: '30 days'
        }
      ],
      status: 'active'
    },
    {
      id: 'RX002',
      date: '2024-02-28',
      medications: [
        {
          name: 'Metformin 500mg',
          dosage: '500mg',
          frequency: 'Twice daily',
          duration: '30 days'
        }
      ],
      status: 'completed'
    }
  ]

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
      case 'completed': return 'bg-blue-100 text-blue-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-100 text-blue-800'
      case 'follow-up': return 'bg-green-100 text-green-800'
      case 'emergency': return 'bg-red-100 text-red-800'
      case 'lab-test': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Patient Profile</h1>
            <p className="text-gray-600 mt-1">View and manage patient medical information</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Printer className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Download className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
          <Link
            href={`/doctorpatients/${patient.id}/edit`}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Edit className="w-5 h-5 text-gray-600" />
          </Link>
        </div>
      </div>

      {/* Patient Info Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Patient Avatar & Basic Info */}
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {patient.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{patient.name}</h2>
              <div className="text-gray-600 mt-1">
                {patient.age} years • {patient.gender} • Blood Type: {patient.bloodType}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {patient.chronicConditions.map((condition, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {condition}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{patient.contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{patient.contactInfo.email}</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                <span className="text-gray-700">{patient.contactInfo.address}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900">Emergency Contact</div>
              <div className="text-sm text-gray-700">
                {patient.contactInfo.emergencyContact.name} ({patient.contactInfo.emergencyContact.relationship})
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{patient.contactInfo.emergencyContact.phone}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-2">
            <Link
              href={`/doctorprescriptions/new?patientId=${patient.id}`}
              className="px-4 py-2 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Pill className="w-4 h-4" />
              New Prescription
            </Link>
            <button
              onClick={() => setShowNewRecordModal(true)}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <FilePlus className="w-4 h-4" />
              Add Record
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Video className="w-4 h-4" />
              Start Consultation
            </button>
          </div>
        </div>

        {/* Allergies */}
        {patient.allergies.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span className="font-medium text-gray-900">Allergies</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {patient.allergies.map((allergy, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"
                >
                  {allergy}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex overflow-x-auto px-4 md:px-6" aria-label="Tabs">
            <div className="flex space-x-4 md:space-x-8 min-w-max">
              {[
                { id: 'overview', name: 'Overview', icon: User },
                { id: 'records', name: 'Medical Records', icon: FileText },
                { id: 'prescriptions', name: 'Prescriptions', icon: Pill },
                { id: 'vitals', name: 'Vital Signs', icon: Activity }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#2E37A4] text-[#2E37A4]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.name}
                </button>
              ))}
            </div>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Appointment Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Last Visit</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{formatDate(patient.lastVisit)}</div>
                  <div className="text-sm text-gray-600 mt-1">Hypertension Consultation</div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">Next Appointment</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{formatDate(patient.nextAppointment)}</div>
                  <div className="text-sm text-gray-600 mt-1">Follow-up Consultation</div>
                  <button className="text-sm text-blue-600 hover:text-blue-700 mt-2">
                    Reschedule
                  </button>
                </div>
              </div>

              {/* Recent Vital Signs */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Recent Vital Signs</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-4 h-4 text-red-600" />
                      <span className="text-sm text-gray-600">Heart Rate</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{patient.vitalSigns.heartRate} bpm</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-600">Blood Pressure</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{patient.vitalSigns.bloodPressure}</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="w-4 h-4 text-orange-600" />
                      <span className="text-sm text-gray-600">Temperature</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{patient.vitalSigns.temperature}°C</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-gray-600">O₂ Sat</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{patient.vitalSigns.oxygenSaturation}%</div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {medicalRecords.slice(0, 3).map((record) => (
                    <div key={record.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${getRecordTypeColor(record.type)}`}>
                            {record.type}
                          </span>
                          <span className="text-sm text-gray-600">{formatDate(record.date)}</span>
                        </div>
                        <span className="text-sm text-gray-600">{record.doctor}</span>
                      </div>
                      <div className="font-medium text-gray-900">{record.diagnosis}</div>
                      <div className="text-sm text-gray-600 mt-1 line-clamp-2">{record.notes}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'records' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">Medical Records</h3>
                <button
                  onClick={() => setShowNewRecordModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Add New Record
                </button>
              </div>
              
              {medicalRecords.map((record) => (
                <div key={record.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b border-gray-200">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${getRecordTypeColor(record.type)}`}>
                          {record.type.toUpperCase()}
                        </span>
                        <span className="font-medium text-gray-900">{record.diagnosis}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{formatDate(record.date)}</span>
                        <span>By: {record.doctor}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-700 mb-4">{record.notes}</p>
                    
                    {record.medications && record.medications.length > 0 && (
                      <div className="mb-3">
                        <div className="text-sm text-gray-600 mb-2">Medications Prescribed:</div>
                        <div className="flex flex-wrap gap-2">
                          {record.medications.map((med, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {med}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {record.attachments && record.attachments.length > 0 && (
                      <div>
                        <div className="text-sm text-gray-600 mb-2">Attachments:</div>
                        <div className="flex flex-wrap gap-2">
                          {record.attachments.map((file, index) => (
                            <a
                              key={index}
                              href="#"
                              className="inline-flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                            >
                              <FileText className="w-4 h-4" />
                              {file}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2 mt-4">
                      <button className="text-sm text-blue-600 hover:text-blue-700">
                        <MessageSquare className="w-4 h-4 inline mr-1" />
                        Add Comment
                      </button>
                      <button className="text-sm text-gray-600 hover:text-gray-700">
                        <Download className="w-4 h-4 inline mr-1" />
                        Download
                      </button>
                      <button className="text-sm text-gray-600 hover:text-gray-700">
                        <Printer className="w-4 h-4 inline mr-1" />
                        Print
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Prescription History</h3>
              
              {prescriptions.map((prescription) => (
                <div key={prescription.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b border-gray-200">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">#{prescription.id}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(prescription.status)}`}>
                          {prescription.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Prescribed on: {formatDate(prescription.date)}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="space-y-3">
                      {prescription.medications.map((med, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-medium text-gray-900">{med.name}</div>
                              <div className="text-sm text-gray-600 mt-1">
                                {med.dosage} • {med.frequency} • {med.duration}
                              </div>
                            </div>
                            <Pill className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <button className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                        Renew Prescription
                      </button>
                      <button className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50">
                        Print
                      </button>
                      <button className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50">
                        Send to Pharmacy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'vitals' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="w-5 h-5 text-red-600" />
                    <span className="font-medium text-gray-900">Heart Rate</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{patient.vitalSigns.heartRate}</div>
                  <div className="text-sm text-gray-600 mt-1">bpm • Last: {formatDate(patient.vitalSigns.lastUpdated)}</div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600">Stable</span>
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Blood Pressure</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{patient.vitalSigns.bloodPressure}</div>
                  <div className="text-sm text-gray-600 mt-1">mmHg • Last: {formatDate(patient.vitalSigns.lastUpdated)}</div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600">Improving</span>
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-gray-900">Temperature</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{patient.vitalSigns.temperature}°</div>
                  <div className="text-sm text-gray-600 mt-1">Celsius • Last: {formatDate(patient.vitalSigns.lastUpdated)}</div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600">Normal</span>
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">Oxygen Saturation</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{patient.vitalSigns.oxygenSaturation}%</div>
                  <div className="text-sm text-gray-600 mt-1">SpO2 • Last: {formatDate(patient.vitalSigns.lastUpdated)}</div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600">Excellent</span>
                  </div>
                </div>
              </div>

              {/* BMI & Measurements */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="font-medium text-gray-900 mb-2">Weight</div>
                  <div className="text-2xl font-bold text-gray-900">{patient.vitalSigns.weight} kg</div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="font-medium text-gray-900 mb-2">Height</div>
                  <div className="text-2xl font-bold text-gray-900">{patient.vitalSigns.height} cm</div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="font-medium text-gray-900 mb-2">BMI</div>
                  <div className="text-2xl font-bold text-gray-900">{patient.vitalSigns.bmi}</div>
                  <div className={`text-sm mt-1 ${
                    patient.vitalSigns.bmi < 18.5 ? 'text-yellow-600' :
                    patient.vitalSigns.bmi < 25 ? 'text-green-600' :
                    patient.vitalSigns.bmi < 30 ? 'text-orange-600' : 'text-red-600'
                  }`}>
                    {patient.vitalSigns.bmi < 18.5 ? 'Underweight' :
                     patient.vitalSigns.bmi < 25 ? 'Normal' :
                     patient.vitalSigns.bmi < 30 ? 'Overweight' : 'Obese'}
                  </div>
                </div>
              </div>

              {/* Vital Signs History Chart */}
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-4">Vital Signs History</h4>
                <div className="h-64 bg-gray-50 rounded border border-gray-200 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Activity className="w-12 h-12 mx-auto mb-2" />
                    <p>Vital signs chart will appear here</p>
                    <p className="text-sm">Track historical data over time</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add New Record Modal */}
      {showNewRecordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowNewRecordModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <XCircle className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Add New Medical Record</h2>
            <p className="text-gray-600 mb-6">Record new consultation or test results for {patient.name}</p>
            
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Record Type</label>
                  <select className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select type</option>
                    <option value="consultation">Consultation</option>
                    <option value="follow-up">Follow-up</option>
                    <option value="emergency">Emergency</option>
                    <option value="lab-test">Lab Test</option>
                    <option value="procedure">Procedure</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-2">Diagnosis</label>
                <input
                  type="text"
                  placeholder="Enter diagnosis..."
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-2">Notes</label>
                <textarea 
                  rows={4}
                  placeholder="Enter consultation notes, test results, or observations..."
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-2">Attachments (Optional)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Click to upload files
                    </div>
                    <p className="text-xs text-gray-500 mt-1">JPG, PNG, or PDF (Max 10MB each)</p>
                  </label>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowNewRecordModal(false)}
                  className="px-4 py-2 rounded-lg text-sm border border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 rounded-lg text-sm text-white bg-gradient-to-r from-[#2E37A4] to-[#0E9384] hover:opacity-90"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}