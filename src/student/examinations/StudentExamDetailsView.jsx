import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  BookOpen,
  Hash,
  Building,
  Users,
  AlertCircle,
  Download,
  Printer,
  Share2,
  FileText,
  CheckCircle,
  XCircle,
  Clock4,
  Percent,
  BarChart3,
  Award,
  ChevronRight,
  Bell,
  MapPin,
  Shield,
  Bookmark,
  Edit,
  Eye,
  EyeOff,
  Calculator
} from 'lucide-react';

import StudentSidebar from "../navigation/StudentSidebar";
import Navigation from "../navigation/Navigation";

// Demo data for a single exam
const examDetails = {
  id: 'exam-001',
  title: 'Final Mathematics Examination',
  course: {
    id: 'course-001',
    title: 'Advanced Calculus',
    code: 'MATH-301',
    credits: 3,
    instructor: 'Dr. Sarah Johnson',
    department: 'Mathematics Department'
  },
  exam_type: {
    id: 'type-001',
    name: 'Final Examination',
    description: 'End of semester comprehensive examination'
  },
  duration: 180,
  exam_start: '2024-05-15T09:00:00',
  exam_end: '2024-05-15T12:00:00',
  total_marks: 100.0,
  passing_marks: 40.0,
  institute: {
    name: 'University of Technology',
    address: '123 University Avenue, Tech City',
    phone: '+1 (555) 123-4567'
  },
  academic_term: {
    name: 'Spring 2024',
    start_date: '2024-01-15',
    end_date: '2024-05-30'
  },
  created_by: {
    name: 'Prof. Robert Chen',
    email: 'r.chen@university.edu',
    department: 'Mathematics'
  },
  created_at: '2024-03-01T10:30:00',
  updated_at: '2024-05-10T14:20:00',
  
  // Additional details
  venue: 'Main Campus - Building A, Room 301',
  seating_arrangement: 'Alphabetical by last name',
  allowed_materials: ['Scientific Calculator', 'Ruler', 'Pencils'],
  prohibited_items: ['Mobile Phones', 'Smart Watches', 'Notes'],
  instructions: [
    'Arrive 30 minutes before exam start time',
    'Bring your student ID card',
    'No leaving the examination hall during first 60 minutes',
    'All answers must be written in blue or black ink',
    'Show all working for partial credit'
  ],
  syllabus_coverage: ['Chapters 1-8', 'All assigned problems', 'All lecture notes'],
  result_publish_date: '2024-05-25T09:00:00',
  
  // Student-specific data
  student_data: {
    seat_number: 'A-15',
    registration_status: 'Confirmed',
    hall_ticket_issued: true,
    attendance_required: true,
    special_instructions: 'Extra time granted: 30 minutes'
  },
  
  // Related resources
  resources: [
    {
      id: 'res-001',
      name: 'Past Papers Collection',
      type: 'PDF',
      size: '2.4 MB',
      url: '#'
    },
    {
      id: 'res-002',
      name: 'Formula Sheet',
      type: 'PDF',
      size: '1.1 MB',
      url: '#'
    },
    {
      id: 'res-003',
      name: 'Sample Questions',
      type: 'DOC',
      size: '890 KB',
      url: '#'
    }
  ],
  
  // If exam is completed, show result
  result: {
    marks_obtained: 85.5,
    percentage: 85.5,
    status: 'present',
    grade: 'A',
    remarks: 'Excellent performance. Strong understanding of advanced concepts.',
    is_passed: true,
    rank: 5,
    total_students: 150,
    percentile: 96.7,
    section_breakdown: [
      { section: 'Calculus', marks: 38, total: 40 },
      { section: 'Algebra', marks: 29.5, total: 35 },
      { section: 'Statistics', marks: 18, total: 25 }
    ]
  }
};

const StudentExamDetailsView = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showSensitiveInfo, setShowSensitiveInfo] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  const getTimeRemaining = () => {
    const examStart = new Date(examDetails.exam_start);
    const now = new Date();
    const diffMs = examStart - now;
    
    if (diffMs <= 0) return { days: 0, hours: 0, minutes: 0, status: 'ongoing' };
    
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return { days, hours, minutes, status: 'upcoming' };
  };

  const timeRemaining = getTimeRemaining();

  const getStatusBadge = () => {
    if (examDetails.result) {
      return {
        text: 'Completed',
        color: 'bg-green-100 text-green-800',
        icon: CheckCircle
      };
    } else if (timeRemaining.status === 'ongoing') {
      return {
        text: 'In Progress',
        color: 'bg-yellow-100 text-yellow-800',
        icon: Clock4
      };
    } else {
      return {
        text: 'Upcoming',
        color: 'bg-blue-100 text-blue-800',
        icon: Clock
      };
    }
  };

  const statusBadge = getStatusBadge();
  const StatusIcon = statusBadge.icon;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'instructions', label: 'Instructions', icon: FileText },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
    { id: 'resources', label: 'Resources', icon: Download },
    { id: 'result', label: 'Result', icon: Award, disabled: !examDetails.result }
  ];

  return (
      <div class="bg-gray-50 font-sans">
      
    <div class="flex h-screen overflow-hidden">
        <StudentSidebar/>
        

    

        
        
        <div class=" flex-1 flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation/>
        

    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-white/90 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Exams
            </button>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Printer className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${statusBadge.color}`}>
                  <StatusIcon className="w-4 h-4 mr-1" />
                  {statusBadge.text}
                </span>
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white/20">
                  {examDetails.exam_type.name}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{examDetails.title}</h1>
              <div className="flex items-center text-white/90">
                <BookOpen className="w-5 h-5 mr-2" />
                <span className="font-semibold">{examDetails.course.title} ({examDetails.course.code})</span>
                <span className="mx-3">•</span>
                <Building className="w-5 h-5 mr-2" />
                <span>{examDetails.institute.name}</span>
              </div>
            </div>

            {!examDetails.result && (
              <div className="mt-4 lg:mt-0 bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">Exam Starts In</div>
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">{timeRemaining.days}</div>
                      <div className="text-sm opacity-90">Days</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">{timeRemaining.hours}</div>
                      <div className="text-sm opacity-90">Hours</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">{timeRemaining.minutes}</div>
                      <div className="text-sm opacity-90">Minutes</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => !tab.disabled && setActiveTab(tab.id)}
                disabled={tab.disabled}
                className={`flex items-center px-4 py-3 font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                } ${tab.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
                {tab.disabled && (
                  <span className="ml-2 text-xs text-gray-500">(Available after exam)</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Basic Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow p-6">
                    <div className="flex items-center mb-4">
                      <CalendarDays className="w-5 h-5 text-blue-600 mr-2" />
                      <h3 className="font-semibold text-lg">Exam Schedule</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-gray-500">Date</div>
                        <div className="font-semibold">{formatDate(examDetails.exam_start)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Time</div>
                        <div className="font-semibold">
                          {formatTime(examDetails.exam_start)} - {formatTime(examDetails.exam_end)}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Duration</div>
                        <div className="font-semibold">{examDetails.duration} minutes</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow p-6">
                    <div className="flex items-center mb-4">
                      <Hash className="w-5 h-5 text-green-600 mr-2" />
                      <h3 className="font-semibold text-lg">Marks Distribution</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-gray-500">Total Marks</div>
                        <div className="font-semibold text-2xl">{examDetails.total_marks}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Passing Marks</div>
                        <div className="font-semibold">{examDetails.passing_marks} ({examDetails.passing_marks/examDetails.total_marks*100}%)</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Question Type</div>
                        <div className="font-semibold">Mixed (MCQ + Descriptive)</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Venue & Logistics */}
                <div className="bg-white rounded-xl shadow p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-5 h-5 text-red-600 mr-2" />
                    <h3 className="font-semibold text-lg">Venue & Logistics</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="mb-4">
                        <div className="text-sm text-gray-500 mb-1">Examination Hall</div>
                        <div className="font-semibold">{examDetails.venue}</div>
                      </div>
                      <div className="mb-4">
                        <div className="text-sm text-gray-500 mb-1">Seating Arrangement</div>
                        <div className="font-semibold">{examDetails.seating_arrangement}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Your Seat Number</div>
                        <div className="font-semibold text-lg text-blue-600">{examDetails.student_data.seat_number}</div>
                      </div>
                    </div>
                    <div>
                      <div className="mb-4">
                        <div className="text-sm text-gray-500 mb-1">Registration Status</div>
                        <div className="flex items-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            examDetails.student_data.registration_status === 'Confirmed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {examDetails.student_data.registration_status}
                          </span>
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="text-sm text-gray-500 mb-1">Hall Ticket</div>
                        <div className="flex items-center">
                          {examDetails.student_data.hall_ticket_issued ? (
                            <span className="flex items-center text-green-600">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Issued
                            </span>
                          ) : (
                            <span className="flex items-center text-yellow-600">
                              <AlertCircle className="w-4 h-4 mr-1" />
                              Pending
                            </span>
                          )}
                          <button className="ml-4 text-blue-600 hover:text-blue-800 text-sm font-medium">
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button className="bg-white rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
                      <Download className="w-6 h-6 text-blue-600 mb-2" />
                      <span className="font-medium">Hall Ticket</span>
                    </button>
                    <button className="bg-white rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
                      <FileText className="w-6 h-6 text-green-600 mb-2" />
                      <span className="font-medium">Syllabus</span>
                    </button>
                    <button className="bg-white rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
                      <Printer className="w-6 h-6 text-purple-600 mb-2" />
                      <span className="font-medium">Print Details</span>
                    </button>
                    <button className="bg-white rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
                      <Bell className="w-6 h-6 text-orange-600 mb-2" />
                      <span className="font-medium">Set Reminder</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Instructions Tab */}
            {activeTab === 'instructions' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">General Instructions</h3>
                  <ul className="space-y-3">
                    {examDetails.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start">
                        <ChevronRight className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow p-6">
                    <div className="flex items-center mb-4">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <h3 className="font-semibold text-lg">Allowed Materials</h3>
                    </div>
                    <ul className="space-y-2">
                      {examDetails.allowed_materials.map((item, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-xl shadow p-6">
                    <div className="flex items-center mb-4">
                      <XCircle className="w-5 h-5 text-red-600 mr-2" />
                      <h3 className="font-semibold text-lg">Prohibited Items</h3>
                    </div>
                    <ul className="space-y-2">
                      {examDetails.prohibited_items.map((item, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {examDetails.student_data.special_instructions && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                    <div className="flex items-center mb-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
                      <h3 className="font-semibold text-lg">Special Instructions for You</h3>
                    </div>
                    <p>{examDetails.student_data.special_instructions}</p>
                  </div>
                )}
              </div>
            )}

            {/* Syllabus Tab */}
            {activeTab === 'syllabus' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">Syllabus Coverage</h3>
                  <ul className="space-y-3">
                    {examDetails.syllabus_coverage.map((topic, index) => (
                      <li key={index} className="flex items-start">
                        <BookOpen className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">Weightage Distribution</h3>
                  <div className="space-y-4">
                    {examDetails.result?.section_breakdown.map((section, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="font-medium">{section.section}</span>
                          <span className="text-gray-600">{section.marks}/{section.total}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(section.marks / section.total) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Resources Tab */}
            {activeTab === 'resources' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-6">Study Resources</h3>
                  <div className="space-y-4">
                    {examDetails.resources.map((resource) => (
                      <div key={resource.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex items-center">
                          <div className="p-3 bg-blue-100 rounded-lg mr-4">
                            <FileText className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium">{resource.name}</div>
                            <div className="text-sm text-gray-500">{resource.type} • {resource.size}</div>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800 font-medium">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">Recommended Study Plan</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Complete syllabus review</span>
                      <span className="text-sm text-gray-600">3 days before exam</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Practice past papers</span>
                      <span className="text-sm text-gray-600">2 days before exam</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Formula revision</span>
                      <span className="text-sm text-gray-600">1 day before exam</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Final review</span>
                      <span className="text-sm text-gray-600">Exam day morning</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Result Tab */}
            {activeTab === 'result' && examDetails.result && (
              <div className="space-y-6">
                {/* Result Summary */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Exam Result</h3>
                      <p className="text-gray-600">Published on {formatDate(examDetails.result_publish_date)}</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <span className={`px-4 py-2 rounded-full text-lg font-semibold ${
                        examDetails.result.is_passed
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {examDetails.result.is_passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{examDetails.result.marks_obtained}/{examDetails.total_marks}</div>
                    <div className="text-gray-600">Marks Obtained</div>
                  </div>
                  <div className="bg-white rounded-xl shadow p-6 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">{examDetails.result.percentage}%</div>
                    <div className="text-gray-600">Percentage</div>
                  </div>
                  <div className="bg-white rounded-xl shadow p-6 text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">{examDetails.result.grade}</div>
                    <div className="text-gray-600">Grade</div>
                  </div>
                  <div className="bg-white rounded-xl shadow p-6 text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-2">Rank {examDetails.result.rank}/{examDetails.result.total_students}</div>
                    <div className="text-gray-600">Class Rank</div>
                  </div>
                </div>

                {/* Section Breakdown */}
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">Section-wise Performance</h3>
                  <div className="space-y-4">
                    {examDetails.result.section_breakdown.map((section, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">{section.section}</span>
                          <span className="font-semibold">{section.marks}/{section.total} ({(section.marks/section.total*100).toFixed(1)}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                            style={{ width: `${(section.marks / section.total) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Remarks */}
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-semibold text-lg mb-4">Examiner's Remarks</h3>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-gray-700">{examDetails.result.remarks}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Exam Status Card */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold text-lg mb-4">Exam Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusBadge.color}`}>
                    {statusBadge.text}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Academic Term</span>
                  <span className="font-medium">{examDetails.academic_term.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Course Credits</span>
                  <span className="font-medium">{examDetails.course.credits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Attendance Required</span>
                  <span className="font-medium">
                    {examDetails.student_data.attendance_required ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            {/* Important Dates */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold text-lg mb-4">Important Dates</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Exam Date</div>
                  <div className="font-medium">{formatDate(examDetails.exam_start)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Result Publication</div>
                  <div className="font-medium">{formatDate(examDetails.result_publish_date)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Last Updated</div>
                  <div className="font-medium">{formatDateTime(examDetails.updated_at)}</div>
                </div>
              </div>
            </div>

            {/* Course & Instructor */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold text-lg mb-4">Course & Instructor</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Instructor</div>
                  <div className="font-medium">{examDetails.course.instructor}</div>
                  <div className="text-sm text-gray-600">{examDetails.created_by.email}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Department</div>
                  <div className="font-medium">{examDetails.course.department}</div>
                </div>
              </div>
            </div>

            {/* Support Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow p-6">
              <h3 className="font-semibold text-lg mb-4">Need Help?</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <div className="font-medium">Exam Coordinator</div>
                    <div className="text-sm text-gray-600">Dr. Michael Brown</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Shield className="w-5 h-5 text-green-600 mr-3" />
                  <div>
                    <div className="font-medium">Academic Support</div>
                    <div className="text-sm text-gray-600">academics@university.edu</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-orange-600 mr-3" />
                  <div>
                    <div className="font-medium">Technical Issues</div>
                    <div className="text-sm text-gray-600">support@university.edu</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
    </div>
    </div>

  );
};

export default StudentExamDetailsView;