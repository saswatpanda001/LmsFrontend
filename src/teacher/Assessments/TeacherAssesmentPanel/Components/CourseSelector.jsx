import React from 'react';

const CourseSelector = ({ courseOfferings, selectedCourse, onCourseChange, loading }) => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Select Course
      </label>
      <select
        value={selectedCourse?.id || ''}
        onChange={(e) => onCourseChange(e.target.value)}
        className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        disabled={loading}
      >
        {courseOfferings.map(course => (
          <option key={course.id} value={course.id}>
            {course.course_title} ({course.course_code})
          </option>
        ))}
      </select>
    </div>
  );
};

export default CourseSelector;