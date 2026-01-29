import React, { useState, useCallback, useEffect } from 'react'
import { updateEmployeeStatus } from '../api/employee.api'

const UpdateStatus = React.memo(({ employeeId, currentStatus, onSuccess }) => {
    const [status, setStatus] = useState(currentStatus || 'Active')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Update status when currentStatus prop changes
    useEffect(() => {
        setStatus(currentStatus || 'Active')
    }, [currentStatus])

    const statusOptions = ['Active', 'On Leave', 'Resigned']

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')
        setLoading(true)

        try {
            await updateEmployeeStatus(employeeId, status)
            setSuccess('Status updated successfully!')
            if (onSuccess) {
                onSuccess()
            }
        } catch (err) {
            setError(err.message || 'Failed to update status')
        } finally {
            setLoading(false)
        }
    }, [employeeId, status, onSuccess])

    return (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Update Status</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                        {success}
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Status: <span className="font-semibold">{currentStatus}</span>
                    </label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                    >
                        {statusOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={loading || status === currentStatus}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {loading ? 'Updating...' : 'Update Status'}
                </button>
            </form>
        </div>
    )
})

UpdateStatus.displayName = 'UpdateStatus'

export default UpdateStatus
