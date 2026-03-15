import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api';
import { FiSave, FiX, FiUser } from 'react-icons/fi';
import Select from 'react-select';
import ManagementSidebar from '../Navigation/ManagementSidebar';
import ManagementNavigation from '../Navigation/ManagementNavigation';
const DepartmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    head: null
  });
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await api.get('/academics/api/management/departments/');
        setTeachers(response.data.map(teacher => ({
          value: teacher.id,
          label: `${teacher.user__first_name} ${teacher.user__last_name}`
        })));
      } catch (err) {
        setError('Failed to load teachers');
      }
    };
    fetchTeachers();

    if (id) {
      const fetchDepartment = async () => {
        try {
          const response = await api.get(`/academics/api/management/departments/${id}/`);
          setFormData({
            name: response.data.name,
            code: response.data.code,
            head: response.data.head ? {
              value: response.data.head,
              label: response.data.head_details 
                ? `${response.data.head_details.user__first_name} ${response.data.head_details.user__last_name}`
                : 'Loading...'
            } : null
          });
        } catch (err) {
          setError(err.message);
        }
      };
      fetchDepartment();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const dataToSend = {
        ...formData,
        head: formData.head?.value || null
      };

      if (id) {
        await api.put(`/academics/api/management/departments/${id}/`, dataToSend);
      } else {
        await api.post('/academics/api/management/departments/', dataToSend);
      }
      navigate('/management/departments');
    } catch (err) {
      setError(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (


  <div class="bg-gray-50 font-sans ">  
    <div class="flex h-screen overflow-hidden">
        <ManagementSidebar/>
        <div class="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
          <ManagementNavigation/>
            <main class="flex-1 overflow-y-auto p-6">

               <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          {id ? 'Edit' : 'Create'} Department
        </h1>
      </div>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          {typeof error === 'object' ? JSON.stringify(error) : error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6">
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Department Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="code">
            Department Code *
          </label>
          <input
            type="text"
            id="code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            maxLength="10"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="head">
            Department Head
          </label>
          <Select
            options={teachers}
            value={formData.head}
            onChange={(selected) => setFormData(prev => ({ ...prev, head: selected }))}
            isClearable
            placeholder="Select department head..."
            className="react-select-container"
            classNamePrefix="react-select"
            noOptionsMessage={() => "No teachers found"}
            components={{
              DropdownIndicator: () => <FiUser className="mr-2 text-gray-400" />,
              ClearIndicator: () => null
            }}
          />
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate('/management/departments')}
            className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            <FiX className="mr-2" />
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`flex items-center px-4 py-2 rounded-lg text-white ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            <FiSave className="mr-2" />
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>

  
            </main>
        </div>
    </div>
  </div>


   
  );
};

export default DepartmentForm;