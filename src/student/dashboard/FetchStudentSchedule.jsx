import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const FetchStudentSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday","Saturday","Sunday"];

  const getScheduleData = async () => {
    try {
      const response = await api.get("/academics/api/student/class-schedule");
      if (response.data) {
        setSchedule(response.data);
      }
    } catch (error) {
      console.error("Error fetching schedule:", error);
    } finally {
      setLoading(false);
    }
  };

  const ScheduleTable = ({ scheduleData }) => {
    console.log(scheduleData);
    if (!scheduleData || scheduleData.length === 0) {
      return <div className="text-center py-8 text-gray-500">No schedule data available</div>;
    }

    // Get unique periods while preserving order
    const periods = [];
    const periodIds = new Set();
    
    scheduleData.forEach(item => {
      if (!periodIds.has(item.period.id)) {
        periodIds.add(item.period.id);
        periods.push(item.period);
      }
    });

    // Sort periods by start time
    periods.sort((a, b) => a.start_time.localeCompare(b.start_time));

    return (
     <table className="w-full rounded-xl overflow-hidden shadow-lg">
  <thead>
    <tr className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <th className="pb-4 pt-5 px-6 font-semibold text-left rounded-tl-xl">Time</th>
      {days.map(day => (
        <th key={day} className="pb-4 pt-5 px-6 font-semibold">
          <div className="flex flex-col items-center">
            <span className="text-sm font-light opacity-80">{day.slice(0, 3).toUpperCase()}</span>
            <span className="text-xs mt-1 bg-white/20 rounded-full px-2 py-0.5">
              {new Date().getDate() + days.indexOf(day)}
            </span>
          </div>
        </th>
      ))}
    </tr>
  </thead>
  <tbody className="divide-y divide-gray-100">
    {periods.map((period, index) => (
      <tr 
        key={period.id} 
        className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-50/80 transition-colors`}
      >
        <td className="py-5 px-6 text-gray-600 font-medium whitespace-nowrap">
          <div className="flex items-center">
            <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 mr-2"></span>
            {formatTime(period.start_time)} - {formatTime(period.end_time)}
          </div>
        </td>
        
        {days.map(day => {
          const classEntry = scheduleData.find(
            item => item.period.id === period.id && item.day_of_week === day
          );

          return (
            <td key={`${period.id}-${day}`} className="py-3 px-4">
              {classEntry ? (
                <div className="group relative">
                  <div className="absolute inset-1 bg-indigo-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-white border border-gray-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-all hover:border-indigo-300 hover:translate-y-[-2px]">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                          {classEntry.course_offering.course.title}
                        </p>
                        <div className="flex items-center mt-1">
                          <svg className="w-3 h-3 text-gray-400 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <span className="text-xs text-gray-500">Room {classEntry.room.name}</span>
                        </div>
                        <div className="flex items-center mt-1">
                          <svg className="w-3 h-3 text-gray-400 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span className="text-xs text-gray-500">{classEntry.teacher.username}</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800">
                        {classEntry.course_offering.course.code}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between items-center">
                      <span className="text-xs text-gray-400">{period.id}</span>
                      <button className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                        Details →
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-20 border-2 border-dashed border-gray-200 rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
              )}
            </td>
          );
        })}
      </tr>
    ))}
  </tbody>
</table>
    );
  };

  // Helper function to format time (HH:MM:SS -> HH:MM)
  const formatTime = (timeString) => {
    return timeString.slice(0, 5);
  };

  useEffect(() => {
    getScheduleData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Weekly Schedule</h3>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Today
          </button>
          <button className="px-3 py-1 border rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Week
          </button>
          <button className="px-3 py-1 border rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Month
          </button>
        </div>
      </div>
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <ScheduleTable scheduleData={schedule} />
      </div>
    </div>
  );
};

export default FetchStudentSchedule;