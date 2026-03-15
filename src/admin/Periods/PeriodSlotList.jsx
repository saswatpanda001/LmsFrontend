import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import ManagementSidebar from '../Navigation/ManagementSidebar';
import ManagementNavigation from '../Navigation/ManagementNavigation';
const PeriodSlotList = () => {
  const [periodSlots, setPeriodSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPeriodSlots = async () => {
      try {
        const response = await api.get('/academics/api/management/period-slots/');
        setPeriodSlots(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPeriodSlots();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/academics/api/management/period-slots/${id}/`);
      setPeriodSlots(periodSlots.filter(slot => slot.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (

  <div class="bg-gray-50 font-sans ">  
    <div class="flex h-screen overflow-hidden">
        <ManagementSidebar/>
        <div class="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
          <ManagementNavigation/>
            <main class="flex-1 overflow-y-auto p-6">


    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Period Slots</h1>
      <Link to="/management/period-slots/create" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Create New Period Slot
      </Link>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Start Time</th>
              <th className="py-2 px-4 border">End Time</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {periodSlots.map(slot => (
              <tr key={slot.id}>
                <td className="py-2 px-4 border">{slot.name}</td>
                <td className="py-2 px-4 border">{slot.start_time}</td>
                <td className="py-2 px-4 border">{slot.end_time}</td>
                <td className="py-2 px-4 border">
                  <Link 
                    to={`/management/period-slots/${slot.id}/update`} 
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(slot.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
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

export default PeriodSlotList;