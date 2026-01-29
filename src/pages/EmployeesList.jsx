import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { getAllEmployees } from '../api/employee.api'
import EmployeeCard from '../components/EmployeeCard'
import Filters from '../components/Filters'

const EmployeesList = () => {
    const [employees, setEmployees] = useState([])
    const [filteredEmployees, setFilteredEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [filters, setFilters] = useState({
        name: '',
        status: '',
        department: ''
    })

    const fetchEmployees = useCallback(async () => {
        try {
            setLoading(true)
            setError('')
            const response = await getAllEmployees()
            setEmployees(response.employees || [])
        } catch (err) {
            setError(err.message || 'Failed to fetch employees')
            console.error('Error fetching employees:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchEmployees()
    }, [fetchEmployees])

    // Listen for refresh event from AddEmployeeForm
    useEffect(() => {
        const handleRefresh = () => {
            fetchEmployees()
        }
        window.addEventListener('refreshEmployees', handleRefresh)
        return () => {
            window.removeEventListener('refreshEmployees', handleRefresh)
        }
    }, [fetchEmployees])

    // Memoize unique departments
    const uniqueDepartments = useMemo(() => {
        const departments = [...new Set(employees.map(emp => emp.department).filter(Boolean))]
        return departments.sort()
    }, [employees])

    // Memoize filtered employees
    const applyFilters = useCallback(() => {
        let filtered = [...employees]

        // Filter by name
        if (filters.name) {
            filtered = filtered.filter(emp =>
                emp.name.toLowerCase().includes(filters.name.toLowerCase())
            )
        }

        // Filter by status
        if (filters.status) {
            filtered = filtered.filter(emp => emp.status === filters.status)
        }

        // Filter by department
        if (filters.department) {
            filtered = filtered.filter(emp => emp.department === filters.department)
        }

        setFilteredEmployees(filtered)
    }, [employees, filters])

    useEffect(() => {
        applyFilters()
    }, [applyFilters])

    const handleFilterChange = useCallback((filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }))
    }, [])

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-center items-center h-64">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading employees...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    <p className="font-semibold">Error</p>
                    <p>{error}</p>
                    <button
                        onClick={fetchEmployees}
                        className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                        Retry
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2 leading-tight">
                    <span className="text-blue-600">Employee</span>{' '}
                    <span className="text-gray-800">Management</span>
                </h1>
                <p className="text-gray-600 text-lg">View and manage all employees</p>
            </div>

            <Filters
                filters={filters}
                onFilterChange={handleFilterChange}
                departments={uniqueDepartments}
            />

            <div className="mb-4 flex justify-between items-center">
                <p className="text-gray-600">
                    Showing <span className="font-semibold">{filteredEmployees.length}</span> of{' '}
                    <span className="font-semibold">{employees.length}</span> employees
                </p>
            </div>

            {filteredEmployees.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-8 text-center border border-gray-200">
                    <p className="text-gray-500 text-lg">No employees found matching your filters.</p>
                    {(filters.name || filters.status || filters.department) && (
                        <button
                            onClick={() => setFilters({ name: '', status: '', department: '' })}
                            className="mt-4 text-blue-600 hover:text-blue-700 underline"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredEmployees.map((employee) => (
                        <EmployeeCard key={employee._id} employee={employee} />
                    ))}
                </div>
            )}

        </div>
    )
}

export default EmployeesList
