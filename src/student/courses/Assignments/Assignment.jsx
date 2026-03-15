// src/components/courses/sections/Assignments.js
import React, { useState } from 'react';

const Assignments = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const assignmentsData = [
    {
      id: 1,
      title: "Problem Set 1 - Algebra Fundamentals",
      description: "Practice problems covering basic algebraic operations and equations.",
      dueDate: "2023-10-15",
      points: 100,
      status: "submitted",
      submissionType: "file",
      grade: 92,
      feedback: "Excellent work! Good understanding of algebraic concepts."
    },
    {
      id: 2,
      title: "Chapter 2 Quiz - Quadratic Equations",
      description: "Online quiz covering solving quadratic equations and graphing parabolas.",
      dueDate: "2023-10-22",
      points: 50,
      status: "graded",
      submissionType: "quiz",
      grade: 88,
      feedback: "Good effort. Review the quadratic formula applications."
    },
    {
      id: 3,
      title: "Midterm Project - Function Analysis",
      description: "Comprehensive project analyzing various function types and their properties.",
      dueDate: "2023-11-05",
      points: 200,
      status: "pending",
      submissionType: "project",
      grade: null,
      feedback: null
    },
    {
      id: 4,
      title: "Problem Set 2 - Polynomial Functions",
      description: "Advanced problems on polynomial operations and graphing.",
      dueDate: "2023-10-29",
      points: 100,
      status: "missing",
      submissionType: "file",
      grade: null,
      feedback: null
    }
  ];

  const filters = [
    { id: 'all', label: 'All Assignments', count: assignmentsData.length },
    { id: 'pending', label: 'Pending', count: assignmentsData.filter(a => a.status === 'pending').length },
    { id: 'submitted', label: 'Submitted', count: assignmentsData.filter(a => a.status === 'submitted').length },
    { id: 'graded', label: 'Graded', count: assignmentsData.filter(a => a.status === 'graded').length },
    { id: 'missing', label: 'Missing', count: assignmentsData.filter(a => a.status === 'missing').length }
  ];

  const filteredAssignments = activeFilter === 'all' 
    ? assignmentsData 
    : assignmentsData.filter(assignment => assignment.status === activeFilter);

  const getStatusBadge = (assignment) => {
    const statusConfig = {
      submitted: { color: 'bg-blue-100 text-blue-800', label: 'Submitted' },
      graded: { color: 'bg-green-100 text-green-800', label: 'Graded' },
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      missing: { color: 'bg-red-100 text-red-800', label: 'Missing' }
    };
    
    const config = statusConfig[assignment.status];
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getSubmissionIcon = (type) => {
    const icons = {
      file: 'fas fa-file-upload',
      quiz: 'fas fa-question-circle',
      project: 'fas fa-project-diagram'
    };
    return icons[type] || 'fas fa-paper-plane';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Assignments</h1>
            <p className="text-gray-600">Track and submit your course assignments</p>
          </div>
          
          <div className="mt-4 lg:mt-0">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center">
              <i className="fas fa-plus mr-2"></i>
              New Submission
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex space-x-4 overflow-x-auto pb-2 mb-6">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors duration-200 ${
                activeFilter === filter.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{filter.label}</span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                activeFilter === filter.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-300 text-gray-700'
              }`}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>

        {/* Assignments List */}
        <div className="space-y-6">
          {filteredAssignments.map((assignment) => (
            <div
              key={assignment.id}
              className="border-2 border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                {/* Assignment Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      {getStatusBadge(assignment)}
                      <h3 className="text-xl font-semibold text-gray-900 mt-2">
                        {assignment.title}
                      </h3>
                      <p className="text-gray-600 mt-1">{assignment.description}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-semibold ${
                        isOverdue(assignment.dueDate) && assignment.status !== 'submitted' && assignment.status !== 'graded'
                          ? 'text-red-600'
                          : 'text-gray-900'
                      }`}>
                        Due: {formatDate(assignment.dueDate)}
                      </div>
                      <div className="text-gray-500 text-sm">{assignment.points} points</div>
                    </div>
                  </div>

                  {/* Grade and Feedback */}
                  {(assignment.status === 'graded' || assignment.status === 'submitted') && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-4">
                          <div className="text-lg font-semibold text-gray-900">
                            Grade: {assignment.grade}/{assignment.points}
                          </div>
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${(assignment.grade / assignment.points) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-lg font-semibold text-gray-900">
                          {((assignment.grade / assignment.points) * 100).toFixed(1)}%
                        </div>
                      </div>
                      {assignment.feedback && (
                        <div className="mt-2">
                          <span className="font-semibold text-gray-700">Feedback:</span>
                          <p className="text-gray-600 mt-1">{assignment.feedback}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex space-x-3 lg:ml-6 mt-4 lg:mt-0">
                  {assignment.status === 'pending' && (
                    <>
                      <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors">
                        <i className={getSubmissionIcon(assignment.submissionType) + " mr-2"}></i>
                        Submit
                      </button>
                      <button className="flex items-center px-4 py-2 border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 rounded-lg font-semibold transition-colors">
                        <i className="fas fa-info-circle mr-2"></i>
                        Details
                      </button>
                    </>
                  )}
                  
                  {assignment.status === 'missing' && (
                    <button className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors">
                      <i className="fas fa-exclamation-triangle mr-2"></i>
                      Submit Late
                    </button>
                  )}
                  
                  {(assignment.status === 'submitted' || assignment.status === 'graded') && (
                    <button className="flex items-center px-4 py-2 border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 rounded-lg font-semibold transition-colors">
                      <i className="fas fa-eye mr-2"></i>
                      View Submission
                    </button>
                  )}
                </div>
              </div>

              {/* Submission Info */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <i className="fas fa-clock mr-2"></i>
                    {assignment.status === 'pending' 
                      ? `Due in ${Math.ceil((new Date(assignment.dueDate) - new Date()) / (1000 * 60 * 60 * 24))} days`
                      : 'Submitted on time'
                    }
                  </div>
                  <div className="flex items-center">
                    <i className={getSubmissionIcon(assignment.submissionType) + " mr-2"}></i>
                    {assignment.submissionType.charAt(0).toUpperCase() + assignment.submissionType.slice(1)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAssignments.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-tasks text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-500">
              {activeFilter === 'all' 
                ? 'No assignments have been posted yet.' 
                : `No ${activeFilter} assignments at this time.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;