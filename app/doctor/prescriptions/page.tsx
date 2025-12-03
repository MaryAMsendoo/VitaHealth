// app/doctorprescriptions/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Search,
  Plus,
  Pill,
  User,
  Calendar,
  FileText,
  Brain,
  Send,
  Download,
  Printer,
  Clock,
  AlertCircle,
  X,
  ChevronRight
} from 'lucide-react'

interface Prescription {
  id: string
  patientId: string
  patientName: string
  date: string
  medications: {
    name: string
    dosage: string
    frequency: string
    duration: string
    instructions: string
  }[]
  diagnosis: string
  notes: string
  status: 'active' | 'completed' | 'cancelled'
}

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  conditions: string[]
}

export default function PrescriptionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false)
  const [showAIModal, setShowAIModal] = useState(false)
  const [prescriptionData, setPrescriptionData] = useState({
    diagnosis: '',
    medications: [{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }],
    notes: '',
    followUpDate: ''
  })
  const [aiSuggestion, setAiSuggestion] = useState('')

  const patients: Patient[] = [
    {
      id: 'P001',
      name: 'Mary Msendoo',
      age: 45,
      gender: 'Female',
      conditions: ['Hypertension', 'High Cholesterol']
    },
    {
      id: 'P002',
      name: 'Rapheal Oryiman',
      age: 62,
      gender: 'Male',
      conditions: ['Diabetes Type 2', 'Hypertension']
    },
    {
      id: 'P003',
      name: 'James Divid',
      age: 55,
      gender: 'Male',
      conditions: ['Cardiac Arrhythmia', 'Angina']
    },
    {
      id: 'P004',
      name: 'Rejoice Ukange',
      age: 38,
      gender: 'Female',
      conditions: ['Asthma', 'Allergic Rhinitis']
    }
  ]

  const prescriptions: Prescription[] = [
    {
      id: 'RX001',
      patientId: 'P001',
      patientName: 'Mary Msendoo',
      date: '2024-03-15',
      medications: [
        {
          name: 'Lisinopril 10mg',
          dosage: '10mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take in the morning'
        },
        {
          name: 'Atorvastatin 20mg',
          dosage: '20mg',
          frequency: 'Once daily at bedtime',
          duration: '30 days',
          instructions: 'Take with food'
        }
      ],
      diagnosis: 'Essential Hypertension',
      notes: 'Monitor BP weekly. Follow up in 4 weeks.',
      status: 'active'
    },
    {
      id: 'RX002',
      patientId: 'P002',
      patientName: 'Rapheal Oryiman',
      date: '2024-03-12',
      medications: [
        {
          name: 'Metformin 500mg',
          dosage: '500mg',
          frequency: 'Twice daily',
          duration: '30 days',
          instructions: 'Take with meals'
        },
        {
          name: 'Losartan 50mg',
          dosage: '50mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take in the morning'
        }
      ],
      diagnosis: 'Type 2 Diabetes Mellitus with Hypertension',
      notes: 'Check HbA1c in 3 months',
      status: 'active'
    },
    {
      id: 'RX003',
      patientId: 'P003',
      patientName: 'Rejoice Ukange',
      date: '2024-03-10',
      medications: [
        {
          name: 'Amiodarone 200mg',
          dosage: '200mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with food'
        },
        {
          name: 'Aspirin 81mg',
          dosage: '81mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with plenty of water'
        }
      ],
      diagnosis: 'Atrial Fibrillation',
      notes: 'Monitor heart rate daily. Report any dizziness.',
      status: 'completed'
    }
  ]

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || prescription.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAddMedication = () => {
    setPrescriptionData({
      ...prescriptionData,
      medications: [...prescriptionData.medications, { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]
    })
  }

  const handleMedicationChange = (index: number, field: string, value: string) => {
    const updatedMedications = [...prescriptionData.medications]
    updatedMedications[index] = { ...updatedMedications[index], [field]: value }
    setPrescriptionData({ ...prescriptionData, medications: updatedMedications })
  }

  const handleRemoveMedication = (index: number) => {
    if (prescriptionData.medications.length > 1) {
      const updatedMedications = prescriptionData.medications.filter((_, i) => i !== index)
      setPrescriptionData({ ...prescriptionData, medications: updatedMedications })
    }
  }

  const handleGetAISuggestion = () => {
    // Simulate AI API call
    setShowAIModal(true)
    setAiSuggestion('Analyzing symptoms and medical history...')
    
    setTimeout(() => {
      setAiSuggestion(`Based on the diagnosis of "${prescriptionData.diagnosis}", here are recommended medications:\n\n1. **First-line treatment**: Amoxicillin 500mg\n   - Dosage: 500mg every 8 hours\n   - Duration: 7-10 days\n\n2. **For pain/fever**: Paracetamol 500mg\n   - Dosage: 500-1000mg every 6 hours as needed\n\n3. **Supportive care**: Advise rest, hydration, and warm saline gargles.\n\n**Monitoring**: Follow up if symptoms worsen or persist beyond 3 days.`)
    }, 2000)
  }

  const handleSavePrescription = () => {
    // Save prescription logic here
    console.log('Saving prescription:', prescriptionData)
    setShowPrescriptionModal(false)
    setPrescriptionData({
      diagnosis: '',
      medications: [{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }],
      notes: '',
      followUpDate: ''
    })
  }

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Prescriptions</h1>
          <p className="text-gray-600 mt-1">Create and manage patient prescriptions</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPrescriptionModal(true)}
            className="bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            New Prescription
          </button>
          <Link
            href="/doctorprescription-aid"
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors"
          >
            <Brain className="w-4 h-4" />
            AI Prescription Aid
          </Link>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search prescriptions by patient or diagnosis..."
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
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <button 
            onClick={() => {
              setSearchTerm('')
              setStatusFilter('all')
            }}
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 text-gray-700"
          >
            <X className="w-4 h-4" />
            Clear Filters
          </button>
        </div>
      </div>

      {/* Prescriptions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrescriptions.map((prescription) => (
          <div key={prescription.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Prescription Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-full flex items-center justify-center text-white text-xs font-bold">
                      RX
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{prescription.patientName}</h3>
                      <div className="text-xs text-gray-500">#{prescription.id}</div>
                    </div>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(prescription.status)}`}>
                  {prescription.status}
                </span>
              </div>

              {/* Diagnosis */}
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-1">Diagnosis</div>
                <div className="font-medium text-gray-900">{prescription.diagnosis}</div>
                <div className="text-xs text-gray-500 mt-1">
                  <Calendar className="w-3 h-3 inline mr-1" />
                  {formatDate(prescription.date)}
                </div>
              </div>

              {/* Medications */}
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">Medications</div>
                <div className="space-y-2">
                  {prescription.medications.map((med, index) => (
                    <div key={index} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                      <Pill className="w-3 h-3 text-blue-600 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{med.name}</div>
                        <div className="text-xs text-gray-600">
                          {med.dosage} • {med.frequency} • {med.duration}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{med.instructions}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {prescription.notes && (
                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-1">Notes</div>
                  <div className="text-sm text-gray-700 bg-blue-50 p-3 rounded">
                    {prescription.notes}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <button className="p-1.5 text-gray-400 hover:text-gray-600">
                    <Printer className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-gray-600">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-gray-600">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <Link
                  href={`/doctorprescriptions/${prescription.id}`}
                  className="text-[#2E37A4] hover:text-blue-700 text-sm font-medium flex items-center gap-1"
                >
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPrescriptions.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No prescriptions found matching your criteria.</p>
          <button 
            onClick={() => {
              setSearchTerm('')
              setStatusFilter('all')
            }}
            className="text-[#2E37A4] hover:underline mt-2"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* New Prescription Modal */}
      {showPrescriptionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-4xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowPrescriptionModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Create New Prescription</h2>
            <p className="text-gray-600 mb-6">Fill in the prescription details</p>

            {/* Patient Selection */}
            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-2">Select Patient</label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {patients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      selectedPatient?.id === patient.id
                        ? 'border-[#2E37A4] bg-blue-50'
                        : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{patient.name}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      {patient.age}y • {patient.gender}
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {patient.conditions.join(', ')}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {selectedPatient && (
              <div className="space-y-6">
                {/* Diagnosis */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Diagnosis</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={prescriptionData.diagnosis}
                      onChange={(e) => setPrescriptionData({...prescriptionData, diagnosis: e.target.value})}
                      placeholder="Enter diagnosis..."
                      className="flex-1 border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={handleGetAISuggestion}
                      className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <Brain className="w-4 h-4" />
                      AI Suggestion
                    </button>
                  </div>
                </div>

                {/* Medications */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm text-gray-600">Medications</label>
                    <button
                      onClick={handleAddMedication}
                      className="text-sm text-[#2E37A4] hover:text-blue-700 flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      Add Medication
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {prescriptionData.medications.map((med, index) => (
                      <div key={index} className="p-4 border border-gray-300 rounded-lg bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Pill className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-gray-700">Medication {index + 1}</span>
                          </div>
                          {prescriptionData.medications.length > 1 && (
                            <button
                              onClick={() => handleRemoveMedication(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Medication Name</label>
                            <input
                              type="text"
                              value={med.name}
                              onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                              placeholder="e.g., Amoxicillin 500mg"
                              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Dosage</label>
                            <input
                              type="text"
                              value={med.dosage}
                              onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                              placeholder="e.g., 500mg"
                              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Frequency</label>
                            <input
                              type="text"
                              value={med.frequency}
                              onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                              placeholder="e.g., Every 8 hours"
                              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Duration</label>
                            <input
                              type="text"
                              value={med.duration}
                              onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                              placeholder="e.g., 7 days"
                              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-xs text-gray-600 mb-1">Special Instructions</label>
                            <input
                              type="text"
                              value={med.instructions}
                              onChange={(e) => handleMedicationChange(index, 'instructions', e.target.value)}
                              placeholder="e.g., Take with food, Avoid alcohol"
                              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes and Follow-up */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Notes</label>
                    <textarea 
                      value={prescriptionData.notes}
                      onChange={(e) => setPrescriptionData({...prescriptionData, notes: e.target.value})}
                      placeholder="Additional instructions or notes..."
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Follow-up Date</label>
                    <input
                      type="date"
                      value={prescriptionData.followUpDate}
                      onChange={(e) => setPrescriptionData({...prescriptionData, followUpDate: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setShowPrescriptionModal(false)}
                    className="px-4 py-2 rounded-lg text-sm border border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button"
                    onClick={handleSavePrescription}
                    disabled={!prescriptionData.diagnosis || prescriptionData.medications.some(m => !m.name)}
                    className="px-6 py-2 rounded-lg text-sm text-white bg-gradient-to-r from-[#2E37A4] to-[#0E9384] hover:opacity-90 disabled:opacity-50"
                  >
                    Save Prescription
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Suggestion Modal */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowAIModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#2E37A4] to-[#0E9384] rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">AI Prescription Assistant</h2>
                <p className="text-gray-600">Based on diagnosis and medical guidelines</p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <User className="w-4 h-4" />
                <span className="font-medium">Patient:</span> {selectedPatient?.name}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <AlertCircle className="w-4 h-4" />
                <span className="font-medium">Diagnosis:</span> {prescriptionData.diagnosis}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Suggested Treatment Plan</h3>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-500">AI-generated recommendation</span>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="whitespace-pre-line text-sm text-gray-700 leading-relaxed">
                  {aiSuggestion}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setShowAIModal(false)}
                className="px-4 py-2 rounded-lg text-sm border border-gray-300 hover:bg-gray-100"
              >
                Close
              </button>
              <button 
                type="button"
                onClick={() => {
                  // Auto-fill prescription based on AI suggestion
                  const medications = [
                    {
                      name: 'Amoxicillin 500mg',
                      dosage: '500mg',
                      frequency: 'Every 8 hours',
                      duration: '7-10 days',
                      instructions: 'Take with plenty of water'
                    },
                    {
                      name: 'Paracetamol 500mg',
                      dosage: '500-1000mg',
                      frequency: 'Every 6 hours as needed',
                      duration: '3-5 days',
                      instructions: 'Take with food if needed'
                    }
                  ]
                  setPrescriptionData({
                    ...prescriptionData,
                    medications: medications
                  })
                  setShowAIModal(false)
                }}
                className="px-6 py-2 rounded-lg text-sm text-white bg-gradient-to-r from-[#2E37A4] to-[#0E9384] hover:opacity-90"
              >
                Apply Suggestions
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-2xl font-bold text-gray-900">{prescriptions.length}</div>
          <div className="text-sm text-gray-600">Total Prescriptions</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-2xl font-bold text-gray-900">
            {prescriptions.filter(p => p.status === 'active').length}
          </div>
          <div className="text-sm text-gray-600">Active Prescriptions</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-2xl font-bold text-gray-900">
            {patients.length}
          </div>
          <div className="text-sm text-gray-600">Patients</div>
        </div>
      </div>
    </div>
  )
}