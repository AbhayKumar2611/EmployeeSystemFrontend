import React, { useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { FaUsers, FaHome, FaPlus } from 'react-icons/fa'
import { useEmployeeContext } from '../../context/EmployeeContext'

const Navbar = React.memo(() => {
    const navigate = useNavigate()
    const location = useLocation()
    const { openAddModal } = useEmployeeContext()

    const isActive = useCallback((path) => {
        return location.pathname === path
    }, [location.pathname])

    const handleNavigateHome = useCallback(() => {
        navigate('/')
    }, [navigate])

    const handleOpenAddModal = useCallback(() => {
        openAddModal()
    }, [openAddModal])

    return (
        <nav className="bg-white shadow-md border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo/Brand */}
                    <div 
                        onClick={handleNavigateHome}
                        className="flex items-center space-x-2 cursor-pointer hover:text-blue-600 transition-colors"
                    >
                        <FaUsers className="text-blue-600 text-2xl" />
                        <span className="text-xl font-bold text-gray-800">Employee Management</span>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={handleNavigateHome}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                                isActive('/')
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            <FaHome />
                            <span>Home</span>
                        </button>
                        <button
                            onClick={handleOpenAddModal}
                            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
                        >
                            <FaPlus />
                            <span>Add Employee</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
})

Navbar.displayName = 'Navbar'

export default Navbar

