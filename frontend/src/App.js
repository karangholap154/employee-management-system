import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center text-xl font-bold text-blue-600">
                Employee Management
              </div>

              {/* Desktop Menu */}
              <div className="hidden sm:flex sm:items-center sm:space-x-6">
                <Link to="/" className="text-gray-700 hover:text-blue-500">Employee List</Link>
                <Link to="/add" className="text-gray-700 hover:text-blue-500">Add Employee</Link>
              </div>

              {/* Mobile Menu Button */}
              <div className="flex items-center sm:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  type="button"
                  className="text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="sm:hidden px-4 pb-3 space-y-2 bg-white shadow-md">
              <Link to="/" className="block text-gray-700 hover:text-blue-500">Employee List</Link>
              <Link to="/add" className="block text-gray-700 hover:text-blue-500">Add Employee</Link>
            </div>
          )}
        </nav>

        {/* Page Content */}
        <div className="max-w-7xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/add" element={<AddEmployee />} />
            <Route path="/edit/:id" element={<EditEmployee />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
