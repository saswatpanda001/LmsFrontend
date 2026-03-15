import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api';
import { Combobox } from '@headlessui/react';
import { FaChevronDown, FaCheck } from 'react-icons/fa';
import ManagementSidebar from '../Navigation/ManagementSidebar';
import ManagementNavigation from '../Navigation/ManagementNavigation';
const CourseForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    description: '',
    department: null,
    department_id: '',
    credit_hours: '',
    is_active: true,
    course_type: 'core'
  });
  const [departments, setDepartments] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await api.get('/departments/');
        setDepartments(response.data);
      } catch (err) {
        setError('Failed to load departments');
      }
    };
    fetchDepartments();

    if (id) {
      const fetchCourse = async () => {
        try {
          const response = await api.get(`/academics/api/management/courses/${id}/`);
          setFormData({
            ...response.data,
            department_id: response.data.department?.id || ''
          });
        } catch (err) {
          setError(err.message);
        }
      };
      fetchCourse();
    }
  }, [id]);

  const filteredDepartments = query === ''
    ? departments
    : departments.filter((dept) =>
        dept.name.toLowerCase().includes(query.toLowerCase())
      );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const dataToSend = {
        ...formData,
        department_id: formData.department_id
      };

      if (id) {
        await api.put(`/academics/api/management/courses/courses/${id}/`, dataToSend);
      } else {
        await api.post('/academics/api/management/courses/courses/', dataToSend);
      }
      navigate('/courses');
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


    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">
        {id ? 'Edit' : 'Create'} Course
      </h1>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6">
          {typeof error === 'object' ? JSON.stringify(error) : error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
              Course Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="code">
              Course Code *
            </label>
            <input
              type="text"
              id="code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
              pattern="[A-Za-z0-9]+"
              title="Alphanumeric characters only"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Department *
            </label>
            <Combobox 
              as="div" 
              value={departments.find(d => d.id === formData.department_id) || null}
              onChange={(dept) => setFormData(prev => ({
                ...prev,
                department_id: dept?.id || '',
                department: dept || null
              }))}
            >
              <div className="relative">
                <Combobox.Input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  displayValue={(dept) => dept?.name || ''}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Select department"
                  required
                />
                <Combobox.Button className="absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none">
                  <FaChevronDown className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </Combobox.Button>

                {filteredDepartments.length > 0 && (
                  <Combobox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                    {filteredDepartments.map((dept) => (
                      <Combobox.Option
                        key={dept.id}
                        value={dept}
                        className={({ active }) =>
                          `relative cursor-default select-none py-2 pl-3 pr-9 ${
                            active ? 'bg-blue-600 text-white' : 'text-gray-900'
                          }`
                        }
                      >
                        {({ active, selected }) => (
                          <>
                            <span className={`block truncate ${selected ? 'font-semibold' : ''}`}>
                              {dept.name}
                            </span>

                            {selected && (
                              <span
                                className={`absolute inset-y-0 right-0 flex items-center pr-4 ${
                                  active ? 'text-white' : 'text-blue-600'
                                }`}
                              >
                                <FaCheck className="h-5 w-5" aria-hidden="true" />
                              </span>
                            )}
                          </>
                        )}
                      </Combobox.Option>
                    ))}
                  </Combobox.Options>
                )}
              </div>
            </Combobox>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="credit_hours">
              Credit Hours *
            </label>
            <input
              type="number"
              id="credit_hours"
              name="credit_hours"
              min="1"
              max="10"
              value={formData.credit_hours}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="course_type">
              Course Type *
            </label>
            <select
              id="course_type"
              name="course_type"
              value={formData.course_type}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
              <option value="core">Core</option>
              <option value="elective">Elective</option>
              <option value="lab">Lab</option>
              <option value="honors">Honors</option>
            </select>
          </div>

          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="is_active"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
              Active Course
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            type="submit"
            disabled={loading}
            className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Cancel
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

export default CourseForm;