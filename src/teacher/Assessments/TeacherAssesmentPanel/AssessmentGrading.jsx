import React from "react";
import { useState, useEffect } from "react";
import TeacherNavigation from "../../Navigation/TeacherNavigation";
import Sidebar from "../../Navigation/Sidebar";
import api from '../../../api';

import { 
  FaClipboardList, 
  FaGraduationCap, 
  FaCheckCircle, 
  FaClock, 
  FaUserGraduate,
  FaSearch,
  FaFilter,
  FaChartBar,
  FaEdit,
  FaEye,
  FaSpinner,
  FaExclamationTriangle,
  FaSave
} from 'react-icons/fa';

// Assessment Grading View Component
const AssessmentGrading = ({ assessment, students, onBack, onGradeSubmit, onBulkGradeSubmit }) => {
  const [editingStudent, setEditingStudent] = useState(null);
  const [tempMarks, setTempMarks] = useState('');
  const [tempFeedback, setTempFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bulkEditing, setBulkEditing] = useState(false);
  const [bulkGrades, setBulkGrades] = useState({});

  useEffect(() => {
    // Initialize bulk grades when students change
    const initialBulkGrades = {};
    students.forEach(student => {
      initialBulkGrades[student.id] = {
        marks: student.marks || '',
        feedback: student.feedback || ''
      };
    });
    setBulkGrades(initialBulkGrades);
  }, [students]);

  const handleEditClick = (student) => {
    setEditingStudent(student.id);
    setTempMarks(student.marks || '');
    setTempFeedback(student.feedback || '');
  };

  const handleSaveClick = async (studentId, assessmentId) => {
    if (tempMarks && !isNaN(tempMarks)) {
      setLoading(true);
      try {
        await onGradeSubmit(assessmentId, studentId, parseFloat(tempMarks), tempFeedback);
        setEditingStudent(null);
        setTempMarks('');
        setTempFeedback('');
        setError(null);
      } catch (err) {
        setError('Failed to save grade');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancelClick = () => {
    setEditingStudent(null);
    setTempMarks('');
    setTempFeedback('');
  };

  const handleBulkGradeChange = (studentId, field, value) => {
    setBulkGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value
      }
    }));
  };

  const handleBulkSave = async () => {
    setLoading(true);
    try {
      const gradeData = Object.entries(bulkGrades)
        .filter(([studentId, data]) => {
          const student = students.find(s => s.id === parseInt(studentId));
          const marksChanged = data.marks !== (student.marks || '');
          const feedbackChanged = data.feedback !== (student.feedback || '');
          return data.marks && !isNaN(data.marks) && (marksChanged || feedbackChanged);
        })
        .map(([studentId, data]) => {
          const student = students.find(s => s.id === parseInt(studentId));
          return {
            record_id: student.record_id,
            marks: parseFloat(data.marks),
            feedback: data.feedback || ''
          };
        });

      if (gradeData.length > 0) {
        await onBulkGradeSubmit(gradeData);
        setBulkEditing(false);
        setError(null);
      } else {
        setError('No changes to save');
      }
    } catch (err) {
      setError('Failed to save bulk grades');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAllGraded = async () => {
    setLoading(true);
    try {
      const pendingStudents = students.filter(s => s.status === 'pending' || s.status === 'absent');
      const gradeData = pendingStudents.map(student => ({
        record_id: student.record_id,
        marks: 0,
        feedback: 'Marked as graded'
      }));

      if (gradeData.length > 0) {
        await onBulkGradeSubmit(gradeData);
        setError(null);
      }
    } catch (err) {
      setError('Failed to mark all as graded');
    } finally {
      setLoading(false);
    }
  };

  const gradedCount = students.filter(s => s.status === 'graded').length;
  const pendingCount = students.filter(s => s.status === 'pending').length;
  const absentCount = students.filter(s => s.status === 'absent').length;

  const getStatusDisplay = (student) => {
    if (student.status === 'graded') return { label: 'Graded', color: 'bg-green-100 text-green-800' };
    if (student.status === 'pending') return { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' };
    if (student.status === 'absent') return { label: 'Absent', color: 'bg-red-100 text-red-800' };
    if (student.status === 'late') return { label: 'Late', color: 'bg-orange-100 text-orange-800' };
    return { label: 'Unknown', color: 'bg-gray-100 text-gray-800' };
  };

  return (
    <div className="bg-gray-50 font-sans">
      <div className="flex h-screen overflow-auto">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
          <TeacherNavigation />

          <div className="min-h-screen bg-gray-50 p-6">
            {/* Header */}
            <div className="mb-6">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
              >
                ← Back to Assessments
              </button>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{assessment?.title}</h1>
                  <p className="text-gray-600 mt-1">
                    {assessment?.course_title} • {assessment?.type_name} • {assessment?.id}  
                    {assessment?.due_date ? ` Due: ${new Date(assessment.due_date).toLocaleDateString()}` : ' No due date'}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Total Marks: {assessment?.total_marks}
                  </p>
                </div>
                
                <div className="flex gap-4 mt-4 md:mt-0">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{gradedCount}</div>
                    <div className="text-sm text-gray-600">Graded</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
                    <div className="text-sm text-gray-600">Pending</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{absentCount}</div>
                    <div className="text-sm text-gray-600">Absent</div>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <FaExclamationTriangle className="text-red-500" />
                <p className="text-red-700">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="ml-auto text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            )}

            {/* Bulk Actions */}
            <div className="mb-6 flex flex-wrap gap-4">
              {!bulkEditing ? (
                <>
                  <button 
                    onClick={() => setBulkEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <FaEdit />
                    Bulk Edit
                  </button>
                  <button 
                    onClick={handleMarkAllGraded}
                    disabled={loading || pendingCount === 0}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    <FaCheckCircle />
                    Mark All as Graded
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handleBulkSave}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    <FaSave />
                    {loading ? 'Saving...' : 'Save All Changes'}
                  </button>
                  <button 
                    onClick={() => setBulkEditing(false)}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
                  >
                    Cancel Bulk Edit
                  </button>
                </div>
              )}
            </div>

            {/* Students List */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  Student Submissions ({students.length} students)
                </h2>
              </div>

              {loading && !bulkEditing ? (
                <div className="text-center py-12">
                  <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-500">Loading student data...</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Username
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Marks
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Feedback
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {students.map(student => {
                        const status = getStatusDisplay(student);
                        return (
                          <tr key={student.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                  <FaUserGraduate className="text-blue-600" />
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">
                                    {student.student_name || student.name}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.student_username || student.username}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${status.color}`}>
                                {status.label}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {bulkEditing ? (
                                <input
                                  type="number"
                                  value={bulkGrades[student.id]?.marks || ''}
                                  onChange={(e) => handleBulkGradeChange(student.id, 'marks', e.target.value)}
                                  className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                  min="0"
                                  max={assessment?.total_marks}
                                  step="0.01"
                                />
                              ) : editingStudent === student.id ? (
                                <input
                                  type="number"
                                  value={tempMarks}
                                  onChange={(e) => setTempMarks(e.target.value)}
                                  className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                  min="0"
                                  max={assessment?.total_marks}
                                  step="0.01"
                                />
                              ) : (
                                student.marks ? `${student.marks}/${assessment?.total_marks}` : '-'
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {bulkEditing ? (
                                <input
                                  type="text"
                                  value={bulkGrades[student.id]?.feedback || ''}
                                  onChange={(e) => handleBulkGradeChange(student.id, 'feedback', e.target.value)}
                                  className="w-32 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                  placeholder="Feedback"
                                />
                              ) : editingStudent === student.id ? (
                                <input
                                  type="text"
                                  value={tempFeedback}
                                  onChange={(e) => setTempFeedback(e.target.value)}
                                  className="w-32 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                  placeholder="Feedback"
                                />
                              ) : (
                                student.feedback || '-'
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              {!bulkEditing && (
                                editingStudent === student.id ? (
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleSaveClick(student.id, assessment.id)}
                                      disabled={loading}
                                      className="text-green-600 hover:text-green-900 disabled:opacity-50"
                                    >
                                      Save
                                    </button>
                                    <button
                                      onClick={handleCancelClick}
                                      disabled={loading}
                                      className="text-gray-600 hover:text-gray-900 disabled:opacity-50"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => handleEditClick(student)}
                                    className="text-blue-600 hover:text-blue-900"
                                  >
                                    {student.marks ? 'Edit' : 'Grade'}
                                  </button>
                                )
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {students.length === 0 && !loading && (
                <div className="text-center py-12">
                  <FaUserGraduate className="mx-auto text-gray-400 text-4xl mb-4" />
                  <p className="text-gray-500 text-lg">No students found</p>
                  <p className="text-gray-400">There are no students enrolled in this course offering</p>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm text-blue-600 font-medium">Average Score</div>
                <div className="text-2xl font-bold text-blue-900">
                  {gradedCount > 0 
                    ? (students
                        .filter(s => s.marks)
                        .reduce((sum, student) => sum + parseFloat(student.marks), 0) / gradedCount
                      ).toFixed(1)
                    : '0'}
                  /{assessment?.total_marks}
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-sm text-green-600 font-medium">Submission Rate</div>
                <div className="text-2xl font-bold text-green-900">
                  {Math.round(((students.length - absentCount) / students.length) * 100)}%
                </div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-sm text-purple-600 font-medium">Grading Progress</div>
                <div className="text-2xl font-bold text-purple-900">
                  {Math.round((gradedCount / students.length) * 100)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentGrading;