// src/navigation/Navigation.js
import React, { useState } from 'react';

const Navigation1 = ({ enrolledCourses, selectedCourse, onCourseChange }) => {
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Course Selector */}
          <div className="relative">
            <button
              onClick={() => setShowCourseDropdown(!showCourseDropdown)}
              className="flex items-center space-x-3 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors duration-200"
            >
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-book text-white"></i>
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900 text-sm">
                  {selectedCourse.title}
                </div>
                <div className="text-xs text-gray-500">
                  Progress: {selectedCourse.progress}%
                </div>
              </div>
              <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-200 ${
                showCourseDropdown ? 'rotate-180' : ''
              }`}></i>
            </button>

            {/* Course Dropdown */}
            {showCourseDropdown && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">My Courses</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {enrolledCourses.map((course) => (
                      <button
                        key={course.id}
                        onClick={() => {
                          onCourseChange(course);
                          setShowCourseDropdown(false);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-200 ${
                          selectedCourse.id === course.id 
                            ? 'bg-blue-50 border border-blue-200' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                            <i className="fas fa-book text-white text-xs"></i>
                          </div>
                          <div className="text-left">
                            <div className="font-medium text-gray-900 text-sm">
                              {course.title}
                            </div>
                            <div className="text-xs text-gray-500">
                              {course.code}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-semibold text-blue-600">
                            {course.progress}%
                          </div>
                          <div className="w-16 bg-gray-200 rounded-full h-1.5 mt-1">
                            <div 
                              className="bg-blue-500 h-1.5 rounded-full"
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-500">
              <i className="fas fa-bell text-lg"></i>
            </button>
            <div className="flex items-center space-x-3">
              <img
                className="h-8 w-8 rounded-full"
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="User"
              />
              <span className="text-sm font-medium text-gray-700">John Doe</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation1;