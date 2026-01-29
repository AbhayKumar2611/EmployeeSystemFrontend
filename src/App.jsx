import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { EmployeeProvider, useEmployeeContext } from './context/EmployeeContext'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import EmployeesList from './pages/EmployeesList'
import EmployeeDetails from './pages/EmployeeDetails'
import AddEmployeeForm from './components/AddEmployeeForm'
import './App.css'

const AppContent = () => {
  const { isAddModalOpen, closeAddModal } = useEmployeeContext()

  const handleAddSuccess = () => {
    // Dispatch custom event to refresh employees list
    window.dispatchEvent(new CustomEvent('refreshEmployees'))
    closeAddModal()
  }

  return (
    <>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<EmployeesList />} />
            <Route path="/employee/:id" element={<EmployeeDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <AddEmployeeForm
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
        onSuccess={handleAddSuccess}
      />
    </>
  )
}

const App = () => {
  return (
    <Router>
      <EmployeeProvider>
        <AppContent />
      </EmployeeProvider>
    </Router>
  )
}

export default App
