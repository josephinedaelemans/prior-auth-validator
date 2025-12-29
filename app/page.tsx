"use client"

import { useState } from 'react'
import { ValidationResult } from '@/types'

export default function Home() {
  const [payer, setPayer] = useState<string>("Aetna")
  const [cptCode, setCptCode] = useState<string>("70551")
  const [clinicalNote, setClinicalNote] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setValidationResult(null)
    setError(null)

    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ payer, cptCode, clinicalNote }),
      })

      if (!response.ok) {
        throw new Error('Validation failed')
      }

      const result = await response.json()
      setValidationResult(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Prior Authorization Request
        </h1>
        <p className="text-gray-600">
          Automated clinical documentation validation
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="payer" className="block text-sm font-medium text-gray-700 mb-2">
            Payer
          </label>
          <select
            id="payer"
            value={payer}
            onChange={(e) => setPayer(e.target.value)}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Aetna">Aetna</option>
          </select>
        </div>

        <div>
          <label htmlFor="cptCode" className="block text-sm font-medium text-gray-700 mb-2">
            CPT Code
          </label>
          <input
            type="text"
            id="cptCode"
            value={cptCode}
            onChange={(e) => setCptCode(e.target.value)}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="clinicalNote" className="block text-sm font-medium text-gray-700 mb-2">
            Clinical Note
          </label>
          <textarea
            id="clinicalNote"
            rows={10}
            value={clinicalNote}
            onChange={(e) => setClinicalNote(e.target.value)}
            placeholder="Enter clinical documentation..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !clinicalNote.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isSubmitting ? 'Validating...' : 'Validate Documentation'}
        </button>
      </form>

      {isSubmitting && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-blue-800">Validating...</p>
        </div>
      )}

      {validationResult && (
        <div className="mt-8 space-y-4">
          {validationResult.is_compliant ? (
            <div className="bg-green-50 border border-green-200 rounded-md p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    ✓ Documentation is compliant
                  </h3>
                  <p className="text-sm text-green-700 mb-4">
                    Confidence: {Math.round(validationResult.confidence * 100)}%
                  </p>
                  <div className="bg-white rounded-md p-4 border border-green-200">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {validationResult.reasoning}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    Submit to Payer
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="text-lg font-semibold text-yellow-800 mb-3">
                    ⚠ Missing Requirements:
                  </h3>
                  <ul className="list-disc list-inside space-y-2 mb-4 text-yellow-800">
                    {validationResult.missing_requirements.map((requirement, index) => (
                      <li key={index} className="text-sm">
                        {requirement}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-yellow-700 mb-4">
                    Confidence: {Math.round(validationResult.confidence * 100)}%
                  </p>
                  <div className="bg-white rounded-md p-4 border border-yellow-200">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {validationResult.reasoning}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
