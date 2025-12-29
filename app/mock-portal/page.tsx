"use client"

import { useState } from 'react'

export default function MockPortal() {
  const [patientName, setPatientName] = useState<string>("")
  const [cptCode, setCptCode] = useState<string>("")
  const [diagnosis, setDiagnosis] = useState<string>("")
  const [providerNpi, setProviderNpi] = useState<string>("")
  const [submitted, setSubmitted] = useState<boolean>(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setPatientName("")
    setCptCode("")
    setDiagnosis("")
    setProviderNpi("")
    setSubmitted(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-[#1e40af] rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <h1 className="text-3xl font-bold text-[#1e40af]">
              Aetna Provider Portal
            </h1>
          </div>
          <h2 className="text-xl text-gray-700 font-medium">
            Prior Authorization Submission
          </h2>
        </div>

        {/* Form */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 space-y-6">
            <div>
              <label htmlFor="patientName" className="block text-sm font-bold text-gray-700 mb-2">
                Patient Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="patientName"
                data-testid="patient-name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-colors"
                placeholder="Enter patient full name"
              />
            </div>

            <div>
              <label htmlFor="cptCode" className="block text-sm font-bold text-gray-700 mb-2">
                CPT Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="cptCode"
                data-testid="cpt-code"
                value={cptCode}
                onChange={(e) => setCptCode(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-colors"
                placeholder="Enter CPT code"
              />
            </div>

            <div>
              <label htmlFor="diagnosis" className="block text-sm font-bold text-gray-700 mb-2">
                Diagnosis <span className="text-red-500">*</span>
              </label>
              <textarea
                id="diagnosis"
                data-testid="diagnosis"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                required
                rows={5}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-colors resize-y"
                placeholder="Enter diagnosis information"
              />
            </div>

            <div>
              <label htmlFor="providerNpi" className="block text-sm font-bold text-gray-700 mb-2">
                Provider NPI <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="providerNpi"
                data-testid="provider-npi"
                value={providerNpi}
                onChange={(e) => setProviderNpi(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-colors"
                placeholder="10-digit NPI"
                maxLength={10}
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                data-testid="submit-button"
                className="w-full bg-[#1e40af] hover:bg-[#1e3a8a] text-white font-semibold py-3.5 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2"
              >
                Submit Prior Authorization
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            {/* Success Message */}
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <svg className="h-6 w-6 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-green-700">
                  ✓ Prior Authorization Submitted Successfully
                </h3>
              </div>
            </div>

            {/* Submission Details */}
            <div className="bg-green-50 border border-green-200 rounded-md p-6 mb-6">
              <h4 className="text-sm font-bold text-gray-700 mb-4">Submission Details:</h4>
              <div className="space-y-3 text-sm">
                <div className="flex">
                  <span className="font-semibold text-gray-600 w-32">Patient Name:</span>
                  <span className="text-gray-800">{patientName}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-gray-600 w-32">CPT Code:</span>
                  <span className="text-gray-800">{cptCode}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-gray-600 w-32">Diagnosis:</span>
                  <span className="text-gray-800">{diagnosis}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-gray-600 w-32">Provider NPI:</span>
                  <span className="text-gray-800">{providerNpi}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-gray-600 w-32">Submission Date:</span>
                  <span className="text-gray-800">{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-gray-600 w-32">Status:</span>
                  <span className="text-green-700 font-semibold">Pending Review</span>
                </div>
              </div>
            </div>

            {/* Submit Another Button */}
            <button
              type="button"
              onClick={handleReset}
              className="w-full bg-[#1e40af] hover:bg-[#1e3a8a] text-white font-semibold py-3.5 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2"
            >
              Submit Another
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

