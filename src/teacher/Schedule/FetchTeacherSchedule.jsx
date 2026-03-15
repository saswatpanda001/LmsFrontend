import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const FetchTeacherSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobile, setIsMobile] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const navigate = useNavigate();
  
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Set initial selected day to today on mobile
    if (isMobile) {
      const today = new Date();
      const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
      setSelectedDay(days[currentDayIndex]);
    }
  }, [isMobile]);

  const getScheduleData = async () => {
    try {
      setError(null);
      const response = await api.get("/academics/api/teacher/class-schedule");
      if (response.data) {
        setSchedule(response.data);
      }
    } catch (error) {
      console.error("Error fetching schedule:", error);
      setError("Unable to load schedule. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timeString) => {
    return timeString.slice(0, 5);
  };

  const isCurrentPeriod = (period, day) => {
    const now = currentTime;
    const currentDay = days[now.getDay() === 0 ? 6 : now.getDay() - 1];
    if (day !== currentDay) return false;

    const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    return currentTimeStr >= period.start_time && currentTimeStr <= period.end_time;
  };

  const getDayDate = (dayIndex) => {
    const today = new Date();
    const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
    const diff = dayIndex - currentDayIndex;
    const date = new Date(today);
    date.setDate(today.getDate() + diff);
    return date.getDate();
  };

  const isToday = (dayIndex) => {
    const today = new Date();
    const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
    return dayIndex === currentDayIndex;
  };

  const MobileScheduleView = ({ scheduleData }) => {
    if (!scheduleData || scheduleData.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-lg font-medium">No schedule data available</p>
        </div>
      );
    }

    const periods = [];
    const periodIds = new Set();
    
    scheduleData.forEach(item => {
      if (!periodIds.has(item.period.id)) {
        periodIds.add(item.period.id);
        periods.push(item.period);
      }
    });

    periods.sort((a, b) => a.start_time.localeCompare(b.start_time));

    // Filter schedule for selected day
    const daySchedule = scheduleData.filter(item => item.day_of_week === selectedDay);

    return (
      <div className="space-y-4">
        {/* Day Selector */}
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {days.map((day, idx) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`flex-shrink-0 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs font-bold">{day.slice(0, 3).toUpperCase()}</span>
                  <div className={`text-sm font-bold ${
                    isSelected ? 'text-white' : isToday(idx) ? 'text-amber-500' : 'text-slate-500'
                  }`}>
                    {getDayDate(idx)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Schedule for selected day */}
        <div className="space-y-3">
          {periods.map((period) => {
            const classEntry = daySchedule.find(item => item.period.id === period.id);
            const isCurrent = classEntry && isCurrentPeriod(period, selectedDay);

            return (
              <div key={period.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {/* Time header */}
                <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-4 py-3 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-6 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full"></div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {formatTime(period.start_time)} - {formatTime(period.end_time)}
                        </div>
                      </div>
                    </div>
                    {isCurrent && (
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full flex items-center gap-1">
                        <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                        NOW
                      </span>
                    )}
                  </div>
                </div>

                {/* Class details or empty slot */}
                <div className="p-4">
                  {classEntry ? (
                    <div className={`space-y-3 ${isCurrent ? 'animate-pulse-subtle' : ''}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-900 text-base mb-1">
                            {classEntry.course_offering.course.title}
                          </h4>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded">
                              {classEntry.course_offering.course.code}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="truncate">{classEntry.room.name}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span className="truncate">{classEntry.teacher.username}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center py-6 text-slate-400">
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" />
                      </svg>
                      <span className="text-sm font-medium">No class scheduled</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const DesktopScheduleTable = ({ scheduleData }) => {
    if (!scheduleData || scheduleData.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-lg font-medium">No schedule data available</p>
        </div>
      );
    }

    const periods = [];
    const periodIds = new Set();
    
    scheduleData.forEach(item => {
      if (!periodIds.has(item.period.id)) {
        periodIds.add(item.period.id);
        periods.push(item.period);
      }
    });

    periods.sort((a, b) => a.start_time.localeCompare(b.start_time));

    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
              <th className="sticky left-0 z-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-6 px-6 text-left">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold text-white tracking-wide">TIME SLOT</span>
                </div>
              </th>
              {days.map((day, idx) => (
                <th key={day} className="py-6 px-4 min-w-[180px]">
                  <div className="flex flex-col items-center gap-2">
                    <span className={`text-xs font-bold tracking-widest ${
                      isToday(idx) ? 'text-amber-400' : 'text-slate-400'
                    }`}>
                      {day.slice(0, 3).toUpperCase()}
                    </span>
                    <div className={`flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${
                      isToday(idx) 
                        ? 'bg-amber-400 text-slate-900' 
                        : 'bg-slate-700 text-slate-300'
                    }`}>
                      {getDayDate(idx)}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {periods.map((period, index) => (
              <tr 
                key={period.id}
                className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors duration-200"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="sticky left-0 z-10 bg-white py-4 px-6 border-r border-slate-100">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full"></div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {formatTime(period.start_time)}
                        </div>
                        <div className="text-xs text-slate-500">
                          {formatTime(period.end_time)}
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                
                {days.map((day, dayIdx) => {
                  const classEntry = scheduleData.find(
                    item => item.period.id === period.id && item.day_of_week === day
                  );
                  const isCurrent = classEntry && isCurrentPeriod(period, day);

                  return (
                    <td key={`${period.id}-${day}`} className="py-3 px-3">
                      {classEntry ? (
                        <div 
                          className={`group relative h-full cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                            isCurrent ? 'animate-pulse-subtle' : ''
                          }`}
                          onClick={() => {/* Handle class detail navigation */}}
                        >
                          {isCurrent && (
                            <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                          )}
                          <div className={`relative h-full rounded-xl p-4 shadow-sm transition-all duration-300 ${
                            isCurrent 
                              ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-400' 
                              : 'bg-white border border-slate-200 group-hover:border-slate-300 group-hover:shadow-lg'
                          }`}>
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <h4 className="text-sm font-bold text-slate-900 leading-tight line-clamp-2">
                                {classEntry.course_offering.course.title}
                              </h4>
                              <span className={`flex-shrink-0 px-2 py-1 text-xs font-bold rounded-md ${
                                isCurrent 
                                  ? 'bg-amber-400 text-slate-900' 
                                  : 'bg-slate-100 text-slate-700'
                              }`}>
                                {classEntry.course_offering.course.code}
                              </span>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-xs text-slate-600">
                                <svg className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="font-medium">{classEntry.room.name}</span>
                              </div>
                              
                              <div className="flex items-center gap-2 text-xs text-slate-600">
                                <svg className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span className="truncate">{classEntry.teacher.username}</span>
                              </div>
                            </div>

                            {isCurrent && (
                              <div className="mt-3 pt-3 border-t border-amber-200">
                                <div className="flex items-center gap-1 text-xs font-bold text-amber-700">
                                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                                  <span>In Progress</span>
                                </div>
                              </div>
                            )}
                            
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-slate-900/0 to-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                          </div>
                        </div>
                      ) : (
                        <div className="h-32 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center group hover:border-slate-300 transition-colors duration-200">
                          <svg className="w-6 h-6 text-slate-300 group-hover:text-slate-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" />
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
      </div>
    );
  };

  useEffect(() => {
    getScheduleData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[600px] flex flex-col items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-slate-200 border-t-amber-400 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <p className="mt-6 text-sm font-medium text-slate-600">Loading your schedule...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[600px] flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">Failed to Load Schedule</h3>
        <p className="text-sm text-slate-600 mb-6">{error}</p>
        <button
          onClick={getScheduleData}
          className="px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.95; }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        tbody tr {
          animation: slideIn 0.4s ease-out forwards;
          opacity: 0;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="w-full px-2 sm:px-4">
        {/* Header with current date */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-600">
            <svg className="w-5 h-5 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium truncate">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
          
          <button
            onClick={getScheduleData}
            className="group flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-700 hover:border-slate-300 hover:shadow-lg transition-all duration-200 text-sm w-full sm:w-auto"
          >
            <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Schedule
          </button>
        </div>

        {/* Schedule Display */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          {isMobile ? (
            <div className="p-4">
              <MobileScheduleView scheduleData={schedule} />
            </div>
          ) : (
            <DesktopScheduleTable scheduleData={schedule} />
          )}
        </div>

        {/* Legend - Hidden on mobile, visible on desktop */}
        <div className="mt-6 hidden md:flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-400 rounded-md shadow-sm"></div>
            <span className="text-slate-600 font-medium">Current Session</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-100 rounded-md"></div>
            <span className="text-slate-600 font-medium">Scheduled Class</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-dashed border-slate-300 rounded-md"></div>
            <span className="text-slate-600 font-medium">No Class</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default FetchTeacherSchedule;