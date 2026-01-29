import axios from "axios"

// Base URL for all employee API endpoints
// Uses environment variable if set, otherwise defaults to production URL
// For local development, create a .env.local file with: VITE_API_BASE_URL=http://localhost:8000/employees
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://employeesystembackend.onrender.com/employees"

// Get all employees
export const getAllEmployees = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/get-employees`)
        return response.data
    } catch (error) {
        throw error.response?.data || error.message
    }
}

// Get a single employee by ID
export const getEmployeeById = async (id) => {
    try {
        const response = await axios.get(`${BASE_URL}/get-employee/${id}`)
        return response.data
    } catch (error) {
        throw error.response?.data || error.message
    }
}

// Add a new employee
export const addEmployee = async (employeeData) => {
    try {
        const response = await axios.post(`${BASE_URL}/add-employees`, employeeData)
        return response.data
    } catch (error) {
        throw error.response?.data || error.message
    }
}

// Add a lifecycle event to an employee
export const addLifecycleEvent = async (id, eventData) => {
    try {
        const response = await axios.post(`${BASE_URL}/employee/${id}/lifecycle`, eventData)
        return response.data
    } catch (error) {
        throw error.response?.data || error.message
    }
}

// Update employee status
export const updateEmployeeStatus = async (id, status) => {
    try {
        const response = await axios.patch(`${BASE_URL}/employee/${id}/status`, { status })
        return response.data
    } catch (error) {
        throw error.response?.data || error.message
    }
}

// Update employee information (name, email, department, role)
export const updateEmployeeInfo = async (id, employeeData) => {
    try {
        const response = await axios.patch(`${BASE_URL}/employee/${id}`, employeeData)
        return response.data
    } catch (error) {
        throw error.response?.data || error.message
    }
}