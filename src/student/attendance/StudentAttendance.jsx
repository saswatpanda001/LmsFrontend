import React, { useState, useEffect } from 'react';
import { FiCalendar, FiBook, FiCheckCircle, FiXCircle, FiPieChart } from 'react-icons/fi';
import Navigation from '../navigation/Navigation';
import api from '../../api';
import StudentSidebar from '../navigation/StudentSidebar';

const StudentAttendance = () => {
  
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courseDetails, setCourseDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [timeRange, setTimeRange] = useState('year');
  const [activeTab, setActiveTab] = useState('overview');

  // Fetch enrolled courses on component mount
  useEffect(() => {
    get_courses();
  }, []);

  // Fetch course details when selected course changes
  useEffect(() => {
    if (selectedCourse) {
      fetchCourseDetails(selectedCourse.id);
    }
  }, [selectedCourse]);

  const get_courses = async () => {
    try {
      setLoading(true);
      const response = await api.get("/attendance/api/student/enrolled-courses/");
      setEnrolledCourses(response.data);
      // Auto-select first course if available
      if (response.data && response.data.length > 0) {
        setSelectedCourse(response.data[0]);
      }
    } catch (error) {
      console.log("Error fetching enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourseDetails = async (courseId) => {
    try {
      setDetailsLoading(true);
      const response = await api.get(`/attendance/api/student/course-attendance/${courseId}/`);
      setCourseDetails(response.data);
    } catch (error) {
      console.log("Error fetching course details:", error);
    } finally {
      setDetailsLoading(false);
    }
  };

  const calculatePercentage = (attended, total) => {
    if (!total || total === 0) return 0;
    return Math.round((attended / total) * 100);
  };

  const getStatusColor = (percentage) => {
    if (percentage >= 90) return 'text-green-500';
    if (percentage >= 75) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Render loading state
  if (loading) {
    return (
      <div className="bg-gray-50 font-sans">
        <div className="flex h-screen overflow-y">
          <StudentSidebar />
          <div className="flex-1 flex-col overflow-y bg-gradient-to-br from-blue-50 to-blue-100">
            <Navigation />
            <div className="max-w-screen-xl pt-6 mx-auto px-4">
              <div className="flex justify-center items-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Loading attendance data...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 font-sans">
      <div className="flex h-screen overflow-y">
        <StudentSidebar />
        <div className="flex-1 flex-col overflow-y bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation />
          <div className="max-w-screen-xl pt-6 mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Attendance Dashboard</h1>
                <p className="text-gray-600 mt-1">Track your course attendance throughout the year</p>
              </div>
              <div className="flex space-x-2 mt-4 md:mt-0">
                <button
                  onClick={() => setTimeRange('semester')}
                  className={`px-4 py-2 rounded-lg ${timeRange === 'semester' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'}`}
                >
                  Semester
                </button>
                <button
                  onClick={() => setTimeRange('year')}
                  className={`px-4 py-2 rounded-lg ${timeRange === 'year' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'}`}
                >
                  Full Year
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Sidebar - Course List */}
              <div className="bg-white rounded-xl shadow-md p-6 lg:col-span-1">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <FiBook className="mr-2" /> Your Courses
                </h2>
                <div className="space-y-3">
                  {enrolledCourses.length > 0 ? (
                    enrolledCourses.map((course) => {
                      const percentage = calculatePercentage(course.attended, course.totalClasses);
                      return (
                        <div
                          key={course.id}
                          onClick={() => setSelectedCourse(course)}
                          className={`p-4 rounded-lg cursor-pointer transition-all ${selectedCourse?.id === course.id ? 'ring-2 ring-indigo-500 bg-indigo-50' : 'hover:bg-gray-50 border'}`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium">{course.name}</h3>
                              <p className="text-sm text-gray-500">{course.code}</p>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full ${course.color}`}>
                              {percentage}%
                            </span>
                          </div>
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${getProgressBarColor(percentage)}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                              <span>{course.attended} attended</span>
                              <span>{course.totalClasses} total</span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      No courses enrolled
                    </div>
                  )}
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Overview Card */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold flex items-center">
                      <FiPieChart className="mr-2" /> Attendance Overview
                    </h2>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setActiveTab('overview')}
                        className={`px-3 py-1 text-sm rounded-md ${activeTab === 'overview' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
                      >
                        Overview
                      </button>
                      <button
                        onClick={() => setActiveTab('details')}
                        className={`px-3 py-1 text-sm rounded-md ${activeTab === 'details' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
                      >
                        Detailed View
                      </button>
                    </div>
                  </div>

                  {detailsLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
                      <p className="mt-2 text-gray-600">Loading course details...</p>
                    </div>
                  ) : activeTab === 'overview' ? (
                    <div>
                      {courseDetails ? (
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <div>
                              <h3 className="text-2xl font-bold">{courseDetails.course.name}</h3>
                              <p className="text-gray-600">{courseDetails.course.code}</p>
                            </div>
                            <div className="text-right">
                              <span className={`text-3xl font-bold ${getStatusColor(courseDetails.course.percentage)}`}>
                                {courseDetails.course.percentage}%
                              </span>
                              <p className="text-sm text-gray-500">Attendance Rate</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-blue-50 p-4 rounded-lg">
                              <div className="flex items-center">
                                <FiCheckCircle className="text-blue-500 text-xl mr-2" />
                                <span className="text-gray-700">Present</span>
                              </div>
                              <p className="text-2xl font-bold mt-2">{courseDetails.stats.present}</p>
                            </div>
                            <div className="bg-red-50 p-4 rounded-lg">
                              <div className="flex items-center">
                                <FiXCircle className="text-red-500 text-xl mr-2" />
                                <span className="text-gray-700">Absent</span>
                              </div>
                              <p className="text-2xl font-bold mt-2">{courseDetails.stats.absent}</p>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg">
                              <div className="flex items-center">
                                <FiCalendar className="text-green-500 text-xl mr-2" />
                                <span className="text-gray-700">Total Classes</span>
                              </div>
                              <p className="text-2xl font-bold mt-2">{courseDetails.stats.total}</p>
                            </div>
                          </div>

                          <h4 className="font-medium mb-3">Monthly Attendance Trend</h4>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            {courseDetails.monthlyData && courseDetails.monthlyData.length > 0 ? (
                              <>
                                <div className="flex overflow-x-auto pb-2">
                                  {courseDetails.monthlyData.map((month) => {
                                    const maxHeight = Math.max(...courseDetails.monthlyData.map(m => m.present + m.absent)) || 25;
                                    const presentHeight = month.present > 0 ? (month.present / maxHeight) * 100 : 0;
                                    const absentHeight = month.absent > 0 ? (month.absent / maxHeight) * 100 : 0;
                                    
                                    return (
                                      <div key={`${month.month}-${month.year}`} className="flex flex-col items-center mx-2">
                                        <div className="h-32 w-8 flex flex-col justify-end">
                                          <div 
                                            className="bg-green-400 w-full rounded-t"
                                            style={{ height: `${presentHeight}%` }}
                                          ></div>
                                          <div 
                                            className="bg-red-400 w-full rounded-b"
                                            style={{ height: `${absentHeight}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-xs mt-1">{month.month}</span>
                                      </div>
                                    );
                                  })}
                                </div>
                                <div className="flex justify-center space-x-4 mt-3">
                                  <div className="flex items-center">
                                    <div className="w-3 h-3 bg-green-400 rounded-full mr-1"></div>
                                    <span className="text-xs">Present</span>
                                  </div>
                                  <div className="flex items-center">
                                    <div className="w-3 h-3 bg-red-400 rounded-full mr-1"></div>
                                    <span className="text-xs">Absent</span>
                                  </div>
                                </div>
                              </>
                            ) : (
                              <div className="text-center py-4 text-gray-500">
                                No attendance data available for this period
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          {selectedCourse ? 'Loading course details...' : 'Select a course to view attendance details'}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="py-4">
                      <h3 className="font-medium mb-3">Detailed Attendance Records</h3>
                      {courseDetails && courseDetails.detailedRecords && courseDetails.detailedRecords.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Period</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Topic</th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {courseDetails.detailedRecords.map((record, i) => (
                                <tr key={i}>
                                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                                    {new Date(record.date).toLocaleDateString()}
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                                    {record.period} {record.time && `(${record.time})`}
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap">
                                    <span className={`px-2 py-1 rounded-full text-xs ${
                                      record.status_code === 'P' 
                                        ? 'bg-green-100 text-green-800'
                                        : record.status_code === 'A'
                                        ? 'bg-red-100 text-red-800'
                                        : record.status_code === 'L'
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : 'bg-blue-100 text-blue-800'
                                    }`}>
                                      {record.status}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                                    {record.class_topic}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          No detailed records available
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Attendance Tips */}
                <div className="bg-indigo-50 rounded-xl shadow-md p-6">
                  <h2 className="text-xl font-semibold mb-3">Attendance Tips</h2>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-indigo-500 mr-2">•</span>
                      <span>Maintaining 90%+ attendance maximizes learning outcomes</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-500 mr-2">•</span>
                      <span>Absent more than 3 times? Check with classmates for missed material</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-500 mr-2">•</span>
                      <span>Regular attendance correlates with 25% higher exam scores</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;