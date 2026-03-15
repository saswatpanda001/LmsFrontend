import React, { useState, useEffect } from 'react';
import { FaClipboardList, FaExclamationTriangle, FaSpinner, FaPlus } from 'react-icons/fa';
import AssessmentGrading from './AssessmentGrading';
import Sidebar from '../../Navigation/Sidebar';
import TeacherNavigation from '../../Navigation/TeacherNavigation';
import CourseSelector from './Components/CourseSelector';
import StatsOverview from './Components/StatsOverview';
import FiltersSection from './Components/FiltersSection';
import api from '../../../api';
import AssessmentsList from './Components/AssessmentsList';
import CreateAssessmentModal from './Components/CreateAssessmentModal';


const TeacherAssessmentPanel = () => {
  const [courseOfferings, setCourseOfferings] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total_assessments: 0,
    graded_assessments: 0,
    pending_assessments: 0,
    late_assessments: 0,
    course_count: 0
  });
  const [error, setError] = useState(null);


  const [showCreateModal, setShowCreateModal] = useState(false);

  // Add this function to handle newly created assessments
  const handleAssessmentCreated = (newAssessment) => {
    // Refresh the assessments list
    if (selectedCourse) {
      fetchAssessments(selectedCourse.id);
      fetchDashboardStats(selectedCourse.id);
    }
    // Refresh dashboard stats
    
  };


  // Fetch course offerings on component mount
  useEffect(() => {
    fetchCourseOfferings();
    
  }, []);

  // Fetch assessments when selected course changes
  useEffect(() => {
    if (selectedCourse) {
      fetchDashboardStats(selectedCourse.id);
      fetchAssessments(selectedCourse.id);

    }
  }, [selectedCourse]);

  const fetchCourseOfferings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/assessments/api/teacher/course-offerings/');
      setCourseOfferings(response.data);
      if (response.data.length > 0) {
        setSelectedCourse(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching course offerings:', error);
      setError('Failed to load course offerings');
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardStats = async (course_offering_id) => {
    try {
      const response = await api.get(`/assessments/api/teacher/dashboard/stats/?course_offering_id=${course_offering_id}`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const fetchAssessments = async (courseOfferingId) => {
    try {
      setLoading(true);
      const params = { course_offering_id: courseOfferingId };
      
      if (statusFilter !== 'all') {
        params.status = statusFilter;
      }
      if (searchTerm) {
        params.search = searchTerm;
      }

      const response = await api.get('/assessments/api/teacher/assessments/', { params });
      console.log(response.data.results)
      setAssessments(response.data.results);
    } catch (error) {
      console.error('Error fetching assessments:', error);
      setError('Failed to load assessments');
    } finally {
      setLoading(false);
    }
  };

  const fetchAssessmentStudents = async (assessmentId) => {
    try {
      setLoading(true);
      const response = await api.get(`/assessments/api/teacher/assessments/${assessmentId}/students/`);
      setStudents(response.data.students);
      setSelectedAssessment(response.data.assessment);
      setViewMode('grading');
    } catch (error) {
      console.error('Error fetching assessment students:', error);
      setError('Failed to load student data');
    } finally {
      setLoading(false);
    }
  };

  const handleGradeSubmit = async (assessmentID, studentId, marks, feedback = '') => {
    try {
      const studentRecord = students.find(s => s.id === studentId);
      if (!studentRecord) return;
      console.log(studentRecord)
      await api.patch(`/assessments/api/teacher/assessment-records/${assessmentID}/grade/${studentId}`, {
        marks,
        feedback
      });

      setStudents(prev => prev.map(student => 
        student.id === studentId 
          ? { 
              ...student, 
              marks, 
              feedback,
              status: 'graded',
              graded_at: new Date().toISOString()
            }
          : student
      ));

      if (selectedCourse) {
        fetchAssessments(selectedCourse.id);
      }
    } catch (error) {
      console.error('Error submitting grade:', error);
      setError('Failed to submit grade');
    }
  };

  const handleBulkGradeSubmit = async (gradeData) => {
    try {
      await api.post('/assessments/api/teacher/bulk-grade/', {
        records: gradeData
      });

      if (selectedAssessment) {
        fetchAssessmentStudents(selectedAssessment.id);
      }
      if (selectedCourse) {
        fetchAssessments(selectedCourse.id);
      }
    } catch (error) {
      console.error('Error in bulk grading:', error);
      setError('Failed to submit grades');
    }
  };

  const handleAssessmentSelect = (assessment) => {
    fetchAssessmentStudents(assessment.id);
  };

  const handleBackToOverview = () => {
    setViewMode('overview');
    setSelectedAssessment(null);
    setStudents([]);
    setError(null);
  };

  const handleFilterChange = (newStatusFilter) => {
    setStatusFilter(newStatusFilter);
    if (selectedCourse) {
      fetchAssessments(selectedCourse.id);
    }
  };

  const handleSearch = () => {
    if (selectedCourse) {
      fetchAssessments(selectedCourse.id);
    }
  };

  const handleCourseChange = (courseId) => {
    const course = courseOfferings.find(c => c.id === parseInt(courseId));
    setSelectedCourse(course);
  };

  if (viewMode === 'grading') {
    return (
      <AssessmentGrading
        assessment={selectedAssessment}
        students={students}
        onBack={handleBackToOverview}
        onGradeSubmit={handleGradeSubmit}
        onBulkGradeSubmit={handleBulkGradeSubmit}
      />
    );
  }

  if (loading && courseOfferings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading assessment data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 font-sans">
      <div className="flex h-screen overflow-auto">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
          <TeacherNavigation />

          <div className="min-h-screen bg-gray-50 p-6">
            {/* Header */}
            

            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    <FaClipboardList className="text-blue-600" />
                    Teacher Assessment Panel
                  </h1>
                  <p className="text-gray-600 mt-2">Manage and grade student assessments</p>
                </div>
                
                {/* Create Assessment Button */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm hover:shadow-md"
                  >
                    <FaPlus className="text-sm" />
                    Create Assessment
                  </button>
                </div>
              </div>
            </div>


            {/* Error Display */}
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

            {/* Course Selection */}
            <CourseSelector
              courseOfferings={courseOfferings}
              selectedCourse={selectedCourse}
              onCourseChange={handleCourseChange}
              loading={loading}
            />

            {/* Stats Overview */}
            <StatsOverview stats={stats} />

            {/* Filters and Search */}
            <FiltersSection
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onSearch={handleSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={handleFilterChange}
              loading={loading}
            />

            {/* Assessments List */}
            <AssessmentsList
              assessments={assessments}
              selectedCourse={selectedCourse}
              loading={loading}
              onAssessmentSelect={handleAssessmentSelect}
            />



            {showCreateModal && (
              <CreateAssessmentModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                courseOfferings={courseOfferings}
                selectedCourse={selectedCourse}
                onAssessmentCreated={handleAssessmentCreated}
              />
            )}


          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherAssessmentPanel;