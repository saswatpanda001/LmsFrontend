// src/components/courses/sections/Lectures.js
import React, { useState } from 'react';

const Lectures = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const lecturesData = {
    upcoming: [
      {
        id: 1,
        title: "Trigonometric Functions",
        chapter: "Chapter 4.1",
        date: "2023-10-30",
        time: "10:00 - 11:30",
        location: "Room 302",
        instructor: "Dr. Sarah Smith",
        materials: ["slides", "problems"],
        status: "upcoming"
      },
      {
        id: 2,
        title: "Graphing Trigonometric Functions",
        chapter: "Chapter 4.2",
        date: "2023-11-01",
        time: "10:00 - 11:30",
        location: "Room 302",
        instructor: "Dr. Sarah Smith",
        materials: ["slides"],
        status: "upcoming"
      }
    ],
    completed: [
      {
        id: 3,
        title: "Quadratic Equations",
        chapter: "Chapter 3.4",
        date: "2023-10-25",
        time: "10:00 - 11:30",
        location: "Room 302",
        instructor: "Dr. Sarah Smith",
        materials: ["slides", "video", "problems"],
        status: "completed",
        recording: true,
        notes: true
      },
      {
        id: 4,
        title: "Polynomial Functions",
        chapter: "Chapter 3.3",
        date: "2023-10-23",
        time: "10:00 - 11:30",
        location: "Room 302",
        instructor: "Dr. Sarah Smith",
        materials: ["slides"],
        status: "completed",
        recording: true,
        notes: false
      }
    ]
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const isUpcoming = (dateString) => {
    return new Date(dateString) > new Date();
  };

  const getStatusBadge = (lecture) => {
    if (lecture.status === 'completed') {
      return (
        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
          Completed
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
        Upcoming
      </span>
    );
  };

  const getMaterialBadge = (material) => {
    const colors = {
      slides: { bg: 'bg-blue-100', text: 'text-blue-800' },
      video: { bg: 'bg-purple-100', text: 'text-purple-800' },
      problems: { bg: 'bg-green-100', text: 'text-green-800' }
    };
    const color = colors[material] || { bg: 'bg-gray-100', text: 'text-gray-800' };
    
    return (
      <span className={`px-2 py-1 ${color.bg} ${color.text} rounded text-xs font-medium`}>
        {material.charAt(0).toUpperCase() + material.slice(1)}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Lecture Schedule</h1>
            <p className="text-gray-600">View upcoming lectures and access completed lecture materials</p>
          </div>
          
          <div className="mt-4 lg:mt-0">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { id: 'upcoming', label: 'Upcoming', count: lecturesData.upcoming.length },
                { id: 'completed', label: 'Completed', count: lecturesData.completed.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-md font-semibold text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lectures List */}
        <div className="space-y-6">
          {lecturesData[activeTab]?.map((lecture) => (
            <div
              key={lecture.id}
              className="border-2 border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                {/* Lecture Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      {getStatusBadge(lecture)}
                      <h3 className="text-xl font-semibold text-gray-900 mt-2">
                        {lecture.title}
                      </h3>
                      <p className="text-gray-600 mt-1">{lecture.chapter}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatDate(lecture.date)}
                      </div>
                      <div className="text-gray-500 text-sm">{lecture.time}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <i className="fas fa-map-marker-alt mr-2"></i>
                      {lecture.location}
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-user-tie mr-2"></i>
                      {lecture.instructor}
                    </div>
                  </div>

                  {/* Materials */}
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-sm font-medium text-gray-700">Materials:</span>
                    <div className="flex space-x-2">
                      {lecture.materials.map((material, index) => (
                        <div key={index}>
                          {getMaterialBadge(material)}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3 lg:ml-6 mt-4 lg:mt-0">
                  {lecture.status === 'completed' && (
                    <>
                      {lecture.recording && (
                        <button className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors">
                          <i className="fas fa-play mr-2"></i>
                          Watch Recording
                        </button>
                      )}
                      <button className="flex items-center px-4 py-2 border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 rounded-lg font-semibold transition-colors">
                        <i className="fas fa-download mr-2"></i>
                        Download Materials
                      </button>
                    </>
                  )}
                  
                  {lecture.status === 'upcoming' && (
                    <>
                      <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors">
                        <i className="fas fa-calendar-plus mr-2"></i>
                        Add to Calendar
                      </button>
                      <button className="flex items-center px-4 py-2 border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 rounded-lg font-semibold transition-colors">
                        <i className="fas fa-info-circle mr-2"></i>
                        Details
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Additional Info for Completed Lectures */}
              {lecture.status === 'completed' && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-6 text-sm">
                    {lecture.recording && (
                      <div className="flex items-center text-green-600">
                        <i className="fas fa-check-circle mr-2"></i>
                        Recording Available
                      </div>
                    )}
                    {lecture.notes && (
                      <div className="flex items-center text-blue-600">
                        <i className="fas fa-sticky-note mr-2"></i>
                        Lecture Notes
                      </div>
                    )}
                    <div className="flex items-center text-gray-500">
                      <i className="fas fa-clock mr-2"></i>
                      Duration: 1h 30m
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {(!lecturesData[activeTab] || lecturesData[activeTab].length === 0) && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-calendar-times text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {activeTab === 'upcoming' ? 'No Upcoming Lectures' : 'No Completed Lectures'}
            </h3>
            <p className="text-gray-500">
              {activeTab === 'upcoming' 
                ? 'Check back later for upcoming lecture schedules.' 
                : 'Completed lectures will appear here after they occur.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lectures;