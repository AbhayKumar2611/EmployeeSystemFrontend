import React, { createContext, useContext, useState, useCallback } from 'react'

const EmployeeContext = createContext()

export const useEmployeeContext = () => {
    const context = useContext(EmployeeContext)
    if (!context) {
        throw new Error('useEmployeeContext must be used within EmployeeProvider')
    }
    return context
}

export const EmployeeProvider = ({ children }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)

    const openAddModal = useCallback(() => {
        setIsAddModalOpen(true)
    }, [])

    const closeAddModal = useCallback(() => {
        setIsAddModalOpen(false)
    }, [])

    return (
        <EmployeeContext.Provider value={{
            isAddModalOpen,
            openAddModal,
            closeAddModal
        }}>
            {children}
        </EmployeeContext.Provider>
    )
}

