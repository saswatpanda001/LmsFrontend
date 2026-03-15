import React, { useState, useEffect } from 'react';
import Sidebar from '../Navigation/Sidebar';
import TeacherNavigation from '../Navigation/TeacherNavigation';
import api from '../../api';
import Modal from './Modal';

const AttendanceMarking = () => {

  const getISTDate = () => {
    const date = new Date();

    // Convert to IST by using toLocaleString with Asia/Kolkata timezone
    const istString = date.toLocaleString("en-CA", { 
      timeZone: "Asia/Kolkata"
    });

    // istString is like "2025-11-16, 19:20:10"
    return istString.split(",")[0];
  };

  
  const [currentDate] = useState(getISTDate());
  
  // State management
 
  const [selectedScheduleID, setSelectedScheduleId] = useState("");
  const [session, setSession] = useState("");
  const [assignedCoursesForDay, setAssignedCoursesForDay] = useState([]);
  const [enrolledStudents, setEnrolledStudents] = useState([]);
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const [markedStatus, setMarkedStatus] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [attendanceMarkResponseData, setAttendanceMarkResponseData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);


  






  // Data fetching
  const getCurrentDayScheduledCourses = async () => {
    try {
      const response = await api.get("academics/api/teacher/class-schedule/day");
      setAssignedCoursesForDay(response.data || []);
    } catch (err) {
      setError("Failed to fetch class schedule");
      console.error("Error:", err);
    }
  };

  const getEnrolledStudents = async () => {
    if (!selectedScheduleID || !currentDate || !session) {
      setError("Please select a course, session name and date");
      return;
    }

    try {
      setIsLoading(true);
      const response = await api.get(
        `academics/api/teacher/course-offerings/enrolled-students/${selectedScheduleID}`
      );
      console.log(response.data)

      
      const { enrollmentData, markingStatus } = response.data;
      setEnrolledStudents(enrollmentData || []);
      setMarkedStatus(markingStatus);
      console.log(markingStatus)
      
      // Initialize attendance status
      const initialStatus = {};
      
      enrollmentData?.forEach((each) => {
        initialStatus[each.student.registration_id] = 
          markingStatus ? each.student.state : "P";
      });
      setAttendanceStatus(initialStatus);
      console.log(attendanceStatus)
    } catch (err) {
      setError("Failed to fetch enrolled students");
      console.error("Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Attendance submission
  const postAttendanceStatus = async () => {
    try {
      setIsLoading(true);
      const studentAttendanceData = {
        attendanceStatus,
        schedule: selectedScheduleID,
        date: currentDate
      };

      const response = await api.post(
        "/attendance/api/teacher/attendance/mark/",
        studentAttendanceData
      );
      
      setAttendanceMarkResponseData(response.data);
      setMarkedStatus(true);
      setIsModalOpen(true);
      
    } catch (err) {
      setError("Failed to submit attendance");
      console.error("Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handlers
  const handleAttendanceStatus = (studentRegId, status) => {
    setAttendanceStatus(prev => ({ ...prev, [studentRegId]: status }));
  };

  const handleCourseOffering = (e) => {
    setSelectedScheduleId(e.target.value);
    setEnrolledStudents([]);
    setMarkedStatus(false);
  };

  // Effects
  useEffect(() => {
    getCurrentDayScheduledCourses();
  }, []);

  useEffect(() => {
    if (assignedCoursesForDay.length > 0) {
      setSelectedScheduleId(assignedCoursesForDay[0].id);
    }
  }, [assignedCoursesForDay]);

  return (
    <div className="bg-gray-50">
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
          <TeacherNavigation />
          <main className="flex-1 p-8 overflow-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Attendance Management</h2>
              <div className="flex space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                  <i className="fas fa-file-export"></i>
                  <span>Export</span>
                </button>
                <button 
                  onClick={() => window.location.reload()} 
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                >
                  <i className="fas fa-plus"></i>
                  <span>New Session</span>
                </button>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            {/* Attendance Form */}
            <div className="bg-white rounded-lg shadow mt-6 p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Quick Attendance Marking</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Course Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                  <select 
                    value={selectedScheduleID} 
                    onChange={handleCourseOffering}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {assignedCoursesForDay.map((each) => (
                      <option value={each.id} key={each.id}>
                        {each.course_offering.course.title}: {each.course_offering.course.code} {each.period.name}: {each.period.start_time}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Session Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Session</label>
                  <input 
                    type="text" 
                    onChange={(e) => setSession(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Enter session title"
                  />
                </div>

                {/* Date Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input 
                    type="date" 
                    readOnly
                    value={currentDate}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Fetch Button */}
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={getEnrolledStudents}
                  disabled={isLoading}
                  className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg ${
                    isLoading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? 'Fetching...' : 'Fetch Enrollments'}
                </button>
              </div>

              {/* Students List */}
              {enrolledStudents.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-md font-medium mb-3 text-gray-700">Students List</h4>
                  
                  {enrolledStudents.map((each) => (
                    <div key={each.id} className="mb-3"> 
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-800 font-medium">
                              {each.student.username.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-sm font-bold">{each.student.registration_id}</span>
                          <span className="text-md font-medium">{each.student.username}</span>
                        </div>
                        
                        <select
                          value={markedStatus ? each.student.status : attendanceStatus[each.student.registration_id]}
                          onChange={markedStatus ? undefined : (e) => handleAttendanceStatus(each.student.registration_id, e.target.value)}
                          className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          disabled={markedStatus || isLoading}
                        >
                          <option value="P">Present</option>
                          <option value="A">Absent</option>
                          <option value="L">Late</option>
                          <option value="E">Excused</option>
                        </select>
                      </div>
                    </div>
                  ))}
                  
                  {/* Submit Button */}
                  {!markedStatus && (
                    <div className="mt-6 flex justify-end">
                      <button 
                        onClick={postAttendanceStatus}
                        disabled={isLoading}
                        className={`bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg ${
                          isLoading ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        {isLoading ? 'Marking...' : 'Mark Attendance'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Success Modal */}
      {isModalOpen && attendanceMarkResponseData && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Attendance Successfully Recorded</h2>
            
            <div className="space-y-2 mb-4">
              <p><span className="font-semibold">Date:</span> {attendanceMarkResponseData.date}</p>
              <p><span className="font-semibold">Class Schedule ID:</span> {attendanceMarkResponseData.class_schedule}</p>
              <p><span className="font-semibold">Records Created:</span> {attendanceMarkResponseData.records_created}</p>
              <p><span className="font-semibold">Marked Status ID:</span> {attendanceMarkResponseData.marked_status_id}</p>
            </div>
            
            <p className="text-green-600 font-medium">{attendanceMarkResponseData.message}</p>
            
            <button
              onClick={() => {
                setIsModalOpen(false);
                window.location.reload();
              
              
              }}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AttendanceMarking;