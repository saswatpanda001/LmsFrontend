// src/components/courses/sections/Overview.js
import React, { useContext } from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseContext } from '../TeacherCourses';
import api from '../../../api';


const Grades = () => {
  const [activeView, setActiveView] = useState('overview');

  const {selectedCourseOfferingID, setSelectedCourseOfferingID} = useContext(CourseContext);
  
  const [courseOfferingData,setCourseOfferingData] = useState([])
  const [loading,setLoading] = useState(true);


 









  const gradeData = {
    overview: {
      currentGrade: 85.4,
      letterGrade: 'B+',
      pointsEarned: 854,
      totalPoints: 1000,
      assignmentsCompleted: 8,
      totalAssignments: 12,
      rank: '15th',
      totalStudents: 24
    },
    breakdown: [
      {
        category: 'Assignments',
        weight: '30%',
        currentGrade: 83,
        pointsEarned: 249,
        totalPoints: 300,
        color: 'blue'
      },
      {
        category: 'Quizzes',
        weight: '20%',
        currentGrade: 88,
        pointsEarned: 88,
        totalPoints: 100,
        color: 'green'
      },
      {
        category: 'Midterm Exam',
        weight: '20%',
        currentGrade: 82,
        pointsEarned: 164,
        totalPoints: 200,
        color: 'purple'
      },
      {
        category: 'Final Exam',
        weight: '25%',
        currentGrade: null,
        pointsEarned: 0,
        totalPoints: 250,
        color: 'yellow'
      },
      {
        category: 'Participation',
        weight: '5%',
        currentGrade: 90,
        pointsEarned: 45,
        totalPoints: 50,
        color: 'red'
      }
    ],
    assignments: [
      {
        id: 1,
        title: 'Problem Set 1',
        category: 'Assignments',
        dueDate: '2023-10-15',
        status: 'graded',
        pointsEarned: 92,
        totalPoints: 100,
        weight: '3%',
        classAverage: 85.6
      },
      {
        id: 2,
        title: 'Chapter 2 Quiz',
        category: 'Quizzes',
        dueDate: '2023-10-22',
        status: 'graded',
        pointsEarned: 88,
        totalPoints: 100,
        weight: '4%',
        classAverage: 82.3
      },
      {
        id: 3,
        title: 'Problem Set 2',
        category: 'Assignments',
        dueDate: '2023-10-29',
        status: 'graded',
        pointsEarned: 85,
        totalPoints: 100,
        weight: '3%',
        classAverage: 78.9
      },
      {
        id: 4,
        title: 'Midterm Exam',
        category: 'Midterm Exam',
        dueDate: '2023-11-05',
        status: 'graded',
        pointsEarned: 164,
        totalPoints: 200,
        weight: '20%',
        classAverage: 158.4
      }
    ]
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGradeProgressColor = (grade) => {
    if (grade >= 90) return 'bg-green-500';
    if (grade >= 80) return 'bg-blue-500';
    if (grade >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Grades & Performance</h1>
            <p className="text-gray-600">Track your academic progress and performance</p>
          </div>
          
          <div className="mt-4 lg:mt-0">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'breakdown', label: 'Breakdown' },
                { id: 'assignments', label: 'Assignments' }
              ].map((view) => (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  className={`px-4 py-2 rounded-md font-semibold text-sm transition-colors duration-200 ${
                    activeView === view.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Overview View */}
        {activeView === 'overview' && (
          <div className="space-y-8">
            {/* Current Grade Card */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Current Grade</h2>
                  <div className="flex items-end space-x-4">
                    <div className="text-5xl font-bold">{gradeData.overview.currentGrade}%</div>
                    <div className="text-2xl font-semibold mb-1">{gradeData.overview.letterGrade}</div>
                  </div>
                  <p className="mt-4 text-blue-100">
                    {gradeData.overview.pointsEarned} points earned of {gradeData.overview.totalPoints} total
                  </p>
                </div>
                <div className="mt-6 lg:mt-0">
                  <div className="bg-blue-400 bg-opacity-50 rounded-xl p-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{gradeData.overview.rank}</div>
                      <div className="text-blue-100">in class of {gradeData.overview.totalStudents}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Progress */}
              <div className="mt-6">
                <div className="flex justify-between text-sm text-blue-100 mb-2">
                  <span>Course Progress</span>
                  <span>{gradeData.overview.assignmentsCompleted}/{gradeData.overview.totalAssignments} assignments</span>
                </div>
                <div className="w-full bg-blue-400 bg-opacity-50 rounded-full h-3">
                  <div 
                    className="bg-white h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${(gradeData.overview.assignmentsCompleted / gradeData.overview.totalAssignments) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Grade Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Grade Trend</h3>
                <div className="text-center py-4">
                  <i className="fas fa-chart-line text-3xl text-blue-500 mb-2"></i>
                  <p className="text-gray-600">Consistent performance</p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Missing Work</h3>
                <div className="text-center py-4">
                  <div className="text-2xl font-bold text-red-500 mb-2">1</div>
                  <p className="text-gray-600">Assignment missing</p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Upcoming</h3>
                <div className="text-center py-4">
                  <div className="text-2xl font-bold text-yellow-500 mb-2">3</div>
                  <p className="text-gray-600">Assignments due</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Breakdown View */}
        {activeView === 'breakdown' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Grade Breakdown</h2>
            
            {gradeData.breakdown.map((category, index) => (
              <div key={index} className="border-2 border-gray-100 rounded-xl p-6 hover:border-blue-200 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{category.category}</h3>
                    <p className="text-gray-600">Weight: {category.weight}</p>
                  </div>
                  {category.currentGrade ? (
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getGradeColor(category.currentGrade)}`}>
                        {category.currentGrade}%
                      </div>
                      <div className="text-gray-500 text-sm">
                        {category.pointsEarned}/{category.totalPoints} points
                      </div>
                    </div>
                  ) : (
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-400">--</div>
                      <div className="text-gray-500 text-sm">Not graded</div>
                    </div>
                  )}
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3">
                  {category.currentGrade && (
                    <div 
                      className={`h-3 rounded-full ${getGradeProgressColor(category.currentGrade)} transition-all duration-1000`}
                      style={{ width: `${category.currentGrade}%` }}
                    ></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Assignments View */}
        {activeView === 'assignments' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Assignment Grades</h2>
            
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Assignment</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Your Grade</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Class Average</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Weight</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {gradeData.assignments.map((assignment) => (
                    <tr key={assignment.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{assignment.title}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                          {assignment.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(assignment.dueDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className={`font-semibold ${getGradeColor(assignment.pointsEarned)}`}>
                            {assignment.pointsEarned}/{assignment.totalPoints}
                          </span>
                          <span className={`text-sm ${getGradeColor((assignment.pointsEarned / assignment.totalPoints) * 100)}`}>
                            ({((assignment.pointsEarned / assignment.totalPoints) * 100).toFixed(1)}%)
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {assignment.classAverage}/{assignment.totalPoints}
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {assignment.weight}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Grades;