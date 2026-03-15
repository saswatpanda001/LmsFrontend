import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import {
  CalendarDays,
  Clock,
  Clock4,
  Hash,
  Building,
  BookOpen,
  ChevronRight,
  Percent,
  BarChart3,
  CheckCircle,
  XCircle,
} from 'lucide-react';

import Sidebar from '../Navigation/Sidebar';
import TeacherNavigation from '../Navigation/TeacherNavigation';


const TeacherExaminationDashboard = () => {
  const [examTypes, setExamTypes] = useState([]);
  const [selectedExamType, setSelectedExamType] = useState(null);
  const [exams, setExams] = useState([]);
  const [filteredExams, setFilteredExams] = useState([]);
  const [selectedTab, setSelectedTab] = useState('upcoming');
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const navigation = useNavigate();

  // Fetch exam types for student
  const fetchExamTypes = async () => {
    try {
      const response = await api.get("examinations/api/teacher/exam_type/");
      if (response.data) {
        setExamTypes(response.data);
        console.log(response)
        if (response.data.length > 0) {
          setSelectedExamType(response.data[0].id); // default to first exam type
        }
      }
    } catch (error) {
      console.error("Error fetching exam types:", error);
    }
  };

  // Fetch exams for selected exam type
  const fetchExams = async (examTypeId) => {
    if (!examTypeId) return;
    setLoading(true);
    try {
      const response = await api.get(`examinations/api/teacher/exam_type/${examTypeId}/exams/`);
      if (response.data) {
        setExams(response.data);
        console.log(response);
      }
    } catch (error) {
      console.error("Error fetching exams:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExamTypes();
  }, []);

  useEffect(() => {
    if (selectedExamType) {
      fetchExams(selectedExamType);
    }
  }, [selectedExamType]);

  useEffect(() => {
    calculateStats();
  }, [selectedTab, exams]);

  
  const calculateStats = () => {
    const completedExams = exams.filter(exam => exam.status === 'completed');
    const passedExams = completedExams.filter(exam => exam.result?.is_passed);
    
    setStats({
      totalExams: exams.length,
      completed: completedExams.length,
      upcoming: exams.filter(exam => exam.status === 'upcoming').length,
      averageScore: completedExams.length > 0
        ? (completedExams.reduce((sum, exam) => sum + (exam.result?.percentage || 0), 0) / completedExams.length).toFixed(2)
        : 0,
      passRate: completedExams.length > 0
        ? ((passedExams.length / completedExams.length) * 100).toFixed(1)
        : 0
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPassColor = (isPassed) => isPassed ? 'text-green-600' : 'text-red-600';
  const getGradeColor = (grade) => {
    if (!grade) return 'bg-gray-100 text-gray-800';
    switch(grade.charAt(0)) {
      case 'A': return 'bg-green-100 text-green-800';
      case 'B': return 'bg-blue-100 text-blue-800';
      case 'C': return 'bg-yellow-100 text-yellow-800';
      case 'D': return 'bg-orange-100 text-orange-800';
      case 'F': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const ExamCard = ({ exam }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-3">{exam.course?.title}</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <CalendarDays className="w-4 h-4 text-gray-500" />
          <div>
            <div className="text-sm text-gray-500">Date</div>
            <div className="font-semibold">{formatDate(exam.exam_start)}</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-500" />
          <div>
            <div className="text-sm text-gray-500">Time</div>
            <div className="font-semibold">{formatTime(exam.exam_start)} - {formatTime(exam.exam_end)}</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock4 className="w-4 h-4 text-gray-500" />
          <div>
            <div className="text-sm text-gray-500">Duration</div>
            <div className="font-semibold">{exam.duration} minutes</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Hash className="w-4 h-4 text-gray-500" />
          <div>
            <div className="text-sm text-gray-500">Subject</div>
            <div className="font-semibold">{exam.course_title}</div>
          </div>
        </div>
      </div>

      {exam.seats && (
        <div className="mb-4 flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Building className="w-4 h-4 text-gray-500" />
            <span>Building: {exam.seats.building}, Room No: {exam.seats.room}, Seat No: ({exam.seats.seat_no})</span>
          </div>
        </div>
      )}

      {exam.status === 'completed' && exam.result && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          {/* Exam result details here (same as previous) */}
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-bold text-lg mb-2">Exam Result</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Percent className="w-4 h-4 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Marks</div>
                    <div className={`font-bold ${getPassColor(exam.result.is_passed)}`}>
                      {exam.result.marks_obtained}/{exam.total_marks}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Percentage</div>
                    <div className="font-bold">{exam.result.percentage}%</div>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Grade</div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getGradeColor(exam.result.grade)}`}>
                    {exam.result.grade}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {exam.result.is_passed ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                  <div>
                    <div className="text-sm text-gray-500">Status</div>
                    <div className={`font-semibold ${getPassColor(exam.result.is_passed)}`}>
                      {exam.result.is_passed ? 'Passed' : 'Failed'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gray-50 font-sans">
      <div className="flex h-screen overflow-hidden">
        <Sidebar/>
        <div className="flex-1 flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
          <TeacherNavigation/>
          <div className="min-h-screen p-4 md:p-6">
            {/* Exam Type Tabs */}
            <div className="flex space-x-4 mb-6">
              {examTypes.map(type => (
                <button
                  key={type.id}
                  className={`px-4 py-2 rounded-lg font-medium ${selectedExamType === type.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                  onClick={() => setSelectedExamType(type.id)}
                >
                  {type.name}
                </button>
              ))}
            </div>

          

            {/* Exams List */}
            {loading ? (
              <div className="text-center py-12">Loading...</div>
            ) : exams.length > 0 ? (
               exams.map(exam => <ExamCard key={exam.id} exam={exam} />)
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No {selectedTab} exams found
                </h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherExaminationDashboard;
