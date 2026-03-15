// src/components/courses/CourseNavigation.js
import React from 'react';

const CourseNavigation = ({ activeSection, onSectionChange }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: 'fas fa-home' },
    { id: 'syllabus', label: 'Syllabus', icon: 'fas fa-book' },
    { id: 'materials', label: 'Materials', icon: 'fas fa-folder' },
    { id: 'lectures', label: 'Lectures', icon: 'fas fa-video' },
    { id: 'assignments', label: 'Assignments', icon: 'fas fa-tasks' },
    { id: 'grades', label: 'Grades', icon: 'fas fa-chart-bar' },
  ];

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-8 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeSection === item.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className={`${item.icon} mr-2`}></i>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default CourseNavigation;