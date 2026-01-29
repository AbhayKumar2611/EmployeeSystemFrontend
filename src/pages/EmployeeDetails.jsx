import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { getEmployeeById, updateEmployeeInfo } from '../api/employee.api'
import LifecycleTimeline from '../components/LifecycleTimeline'
import AddLifecycleForm from '../components/AddLifecycleForm'
import UpdateStatus from '../components/UpdateStatus'

const EmployeeDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [employee, setEmployee] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editMode, setEditMode] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        role: ''
    })
    const [updating, setUpdating] = useState(false)

    const fetchEmployee = useCallback(async () => {
        try {
            setLoading(true)
            setError('')
            const response = await getEmployeeById(id)
            setEmployee(response.employeeById)
            setFormData({
                name: response.employeeById.name || '',
                email: response.employeeById.email || '',
                department: response.employeeById.department || '',
                role: response.employeeById.role || ''
            })
        } catch (err) {
            setError(err.message || 'Failed to fetch employee details')
            console.error('Error fetching employee:', err)
        } finally {
            setLoading(false)
        }
    }, [id])

    useEffect(() => {
        fetchEmployee()
    }, [fetchEmployee])

    const handleInputChange = useCallback((e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }, [])

    const handleUpdateInfo = useCallback(async (e) => {
        e.preventDefault()
        setUpdating(true)
        try {
            await updateEmployeeInfo(id, formData)
            setEditMode(false)
            fetchEmployee() // Refresh employee data
        } catch (err) {
            setError(err.message || 'Failed to update employee info')
        } finally {
            setUpdating(false)
        }
    }, [id, formData, fetchEmployee])

    const getStatusColor = useCallback((status) => {
        switch (status) {
            case 'Active':
                return 'bg-green-100 text-green-800'
            case 'On Leave':
                return 'bg-yellow-100 text-yellow-800'
            case 'Resigned':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }, [])

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-center items-center h-64">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading employee details...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (error && !employee) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    <p className="font-semibold">Error</p>
                    <p>{error}</p>
                    <div className="mt-4 space-x-2">
                        <button
                            onClick={() => navigate('/')}
                            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                        >
                            Back to List
                        </button>
                        <button
                            onClick={fetchEmployee}
                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                        >
                            Retry
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    if (!employee) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded">
                    <p>Employee not found</p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                    >
                        Back to List
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <button
                onClick={() => navigate('/')}
                className="mb-6 text-blue-600 hover:text-blue-700 flex items-center gap-2"
            >
                <FaArrowLeft /> Back to Employees List
            </button>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Employee Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Employee Basic Info Card */}
                    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                                    {employee.name}
                                </h1>
                                <p className="text-gray-600">{employee.email}</p>
                            </div>
                            <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(employee.status)}`}>
                                {employee.status}
                            </span>
                        </div>

                        {!editMode ? (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Department</label>
                                        <p className="text-lg text-gray-800">{employee.department}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Role</label>
                                        <p className="text-lg text-gray-800">{employee.role}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setEditMode(true)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Edit Information
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleUpdateInfo} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Department
                                        </label>
                                        <input
                                            type="text"
                                            name="department"
                                            value={formData.department}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Role
                                        </label>
                                        <input
                                            type="text"
                                            name="role"
                                            value={formData.role}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                                        />
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        type="submit"
                                        disabled={updating}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                                    >
                                        {updating ? 'Updating...' : 'Save Changes'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditMode(false)
                                            setFormData({
                                                name: employee.name || '',
                                                email: employee.email || '',
                                                department: employee.department || '',
                                                role: employee.role || ''
                                            })
                                        }}
                                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Lifecycle Timeline */}
                    <LifecycleTimeline lifecycle={employee.lifecycle} />
                </div>

                {/* Right Column - Actions */}
                <div className="space-y-6">
                    <UpdateStatus
                        employeeId={id}
                        currentStatus={employee.status}
                        onSuccess={fetchEmployee}
                    />
                    <AddLifecycleForm
                        employeeId={id}
                        onSuccess={fetchEmployee}
                    />
                </div>
            </div>
        </div>
    )
}

export default EmployeeDetails
