import React from 'react'

const Filters = React.memo(({ filters, onFilterChange, departments = [] }) => {
    const { name, status, department } = filters

    const statusOptions = ['All', 'Active', 'On Leave', 'Resigned']
    const departmentOptions = ['All', ...departments]

    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Filter Employees</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Name Search */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Search by Name
                    </label>
                    <input
                        type="text"
                        placeholder="Enter employee name..."
                        value={name}
                        onChange={(e) => onFilterChange('name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
                    />
                </div>

                {/* Status Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                    </label>
                    <select
                        value={status}
                        onChange={(e) => onFilterChange('status', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                    >
                        {statusOptions.map((option) => (
                            <option key={option} value={option === 'All' ? '' : option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Department Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department
                    </label>
                    <select
                        value={department}
                        onChange={(e) => onFilterChange('department', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                    >
                        {departmentOptions.map((option) => (
                            <option key={option} value={option === 'All' ? '' : option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    )
})

Filters.displayName = 'Filters'

export default Filters
