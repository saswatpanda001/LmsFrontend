import React from 'react';
import { FaGraduationCap, FaEdit, FaEye } from 'react-icons/fa';

const AssessmentCard = ({ assessment, onSelect }) => {
  const statusConfig = {
    graded: { color: 'bg-green-100 text-green-800', label: 'Graded' },
    pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
    late: { color: 'bg-red-100 text-red-800', label: 'Late' }
  };

  const status = assessment.is_overdue ? statusConfig.late : 
                assessment.graded_count > 0 ? statusConfig.graded : 
                statusConfig.pending;

  const progressPercentage = assessment.total_students > 0 ? 
    (assessment.graded_count / assessment.total_students) * 100 : 0;

  return (
    <div className="p-6 hover:bg-gray-50 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">
              {assessment.title}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.color}`}>
              {status.label}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <FaGraduationCap />
              {assessment.type_name}
            </span>
            <span>Due: {assessment.due_date ? new Date(assessment.due_date).toLocaleDateString() : 'No due date'}</span>
            <span>Total Marks: {assessment.total_marks}</span>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <span>
                {assessment.graded_count} of {assessment.total_students} graded
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onSelect(assessment)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FaEdit />
            Grade Students
          </button>
          <button 
            onClick={() => onSelect(assessment)} 
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FaEye />
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssessmentCard;