import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function EditEmployee() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    designation: '',
    salary: '',
    date_joined: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/employees/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/employees/${id}`, form);
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-lg w-full mx-auto bg-white shadow-md rounded-lg p-6 sm:mt-6 mt-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Edit Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { label: 'Name', name: 'name', type: 'text', placeholder: 'Enter employee name', required: true },
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter email address', required: true },
          { label: 'Designation', name: 'designation', type: 'text', placeholder: 'Enter designation' },
          { label: 'Salary', name: 'salary', type: 'number', placeholder: 'Enter salary' },
          { label: 'Date Joined', name: 'date_joined', type: 'date' }
        ].map((field, idx) => (
          <div key={idx}>
            <label className="block text-gray-700 mb-1">{field.label}</label>
            <input
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={
                field.name === 'date_joined'
                  ? form.date_joined?.split('T')[0] || ''
                  : form[field.name]
              }
              onChange={handleChange}
              required={field.required || false}
              className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Update Employee
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;
