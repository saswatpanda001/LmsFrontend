import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import ToggleActiveButton from './ToggleActiveButton';
import ManagementSidebar from '../Navigation/ManagementSidebar';
import ManagementNavigation from '../Navigation/ManagementNavigation';

const AcademicTermList = () => {
  const [terms, setTerms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTerms = async () => {
      try {
        const response = await api.get('/academics/api/management/academic-terms/');
        console.log(response)
        setTerms(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTerms();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this term?')) return;
    
    try {
      await api.delete(`/academics/api/management/academic-terms/${id}/`);
      setTerms(terms.filter(term => term.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleActive = async (termId) => {
    try {
      // First deactivate all other terms
      await api.patch('/academics/api/management/academic-terms/deactivate-all/');
      
      // Then activate the selected term
      const response = await api.patch(`/academics/api/management/academic-terms/${termId}/toggle-active/`);
      
      setTerms(terms.map(term => 
        term.id === termId 
          ? { ...term, is_active: response.data.is_active }
          : { ...term, is_active: false }
      ));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-red-500 p-4">Error: {error}</div>;

  return (
    
      <div class="bg-gray-50 font-sans ">  
        <div class="flex h-screen overflow-hidden">
            <ManagementSidebar/>
            <div class="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
              <ManagementNavigation/>
                <main class="flex-1 overflow-y-auto p-6">

                  <div className="container mx-auto px-4 py-8">
                    <div className="flex justify-between items-center mb-6">
                      <h1 className="text-2xl font-bold">Academic Terms</h1>
                      <Link 
                        to="/management/academic-terms/create" 
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                      >
                        Create New Term
                      </Link>
                    </div>

                    <div className="bg-white shadow rounded-lg overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {terms.map(term => (
                            <tr key={term.id}>
                              <td className="px-6 py-4 whitespace-nowrap">{term.name}</td>
                              <td className="px-6 py-4 whitespace-nowrap">{new Date(term.start_date).toLocaleDateString()}</td>
                              <td className="px-6 py-4 whitespace-nowrap">{new Date(term.end_date).toLocaleDateString()}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <ToggleActiveButton 
                                  isActive={term.is_active} 
                                  onToggle={() => handleToggleActive(term.id)}
                                />
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <Link
                                  to={`/management/academic-terms/${term.id}/edit`}
                                  className="text-indigo-600 hover:text-indigo-900 mr-4"
                                >
                                  Edit
                                </Link>
                                <button
                                  onClick={() => handleDelete(term.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>


      
                </main>
            </div>
        </div>
      </div>

    
  );
};

export default AcademicTermList;