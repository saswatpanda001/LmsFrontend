import React from 'react';
import { FaClipboardList, FaGraduationCap, FaEdit, FaEye, FaSpinner } from 'react-icons/fa';
import AssessmentCard from './AssessmentCard';

const AssessmentsList = ({ assessments, selectedCourse, loading, onAssessmentSelect }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">
          {selectedCourse ? `Assessments for ${selectedCourse.course_title}` : 'Select a course'}
        </h2>
      </div>
      
      {loading ? (
        <div className="text-center py-12">
          <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
          <p className="text-gray-500">Loading assessments...</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {assessments.map(assessment => (
            <AssessmentCard
              key={assessment.id}
              assessment={assessment}
              onSelect={onAssessmentSelect}
            />
          ))}
        </div>
      )}

      {!loading && assessments.length === 0 && (
        <div className="text-center py-12">
          <FaClipboardList className="mx-auto text-gray-400 text-4xl mb-4" />
          <p className="text-gray-500 text-lg">No assessments found</p>
          <p className="text-gray-400">Try changing your filters or search terms</p>
        </div>
      )}
    </div>
  );
};

export default AssessmentsList;