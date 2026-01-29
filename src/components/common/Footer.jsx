import React, { useMemo } from 'react'
import { FaUsers, FaGithub, FaLinkedin } from 'react-icons/fa'

const Footer = React.memo(() => {
    const currentYear = useMemo(() => new Date().getFullYear(), [])

    return (
        <footer className="bg-gray-800 text-white mt-auto border-t border-gray-700">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand Section */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <FaUsers className="text-blue-400 text-2xl" />
                            <span className="text-xl font-bold">Employee Management</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Streamline your HR operations with our comprehensive employee management system.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Employees List
                                </a>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm">Employee Details</span>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm">Lifecycle Management</span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact/Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">About</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Manage employee information, track lifecycle events, and maintain organizational records efficiently.
                        </p>
                        <div className="flex space-x-4">
                            <a 
                                href="https://github.com/AbhayKumar2611/EmployeeManagementSystem" 
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="GitHub"
                                target='_blank'
                            >
                                <FaGithub size={20} />
                            </a>
                            <a 
                                href="https://www.linkedin.com/in/abhay-kumar-96663096/" 
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="LinkedIn"
                                target='_blank'
                            >
                                <FaLinkedin size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 mt-8 pt-6 text-center">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} Employee Management System. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
})

Footer.displayName = 'Footer'

export default Footer

