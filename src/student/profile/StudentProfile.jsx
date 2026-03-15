import { FaUser, FaEnvelope, FaPhone, FaCalendarAlt, FaBook, FaChartLine, FaGraduationCap, FaUniversity, FaIdCard, FaMapMarkerAlt, FaSadCry } from 'react-icons/fa';
import { FiEdit } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from '../navigation/StudentSidebar';
import Navigation from '../navigation/Navigation';
import api from '../../api';





const StudentProfile = () => {

  const [studentProfileData, setStudentProfileData] = useState();
  const [loading,setLoading] = useState(true)


  const getStudentData = async() => {
   
    try {
          const response = await api.get("/users/api/profile/");
         
        
          if (response.data) {
            setStudentProfileData(response.data);
            console.log(response.data)
            console.log(response.data);
          }
    } 
    catch (error) {
          console.error("Error fetching profile data:", error);
    } 
    finally {
          setLoading(false);
    }


  }

  useEffect(() => {
   
   
  }, [])


  const StudentProfileCard = () => {
    if (loading==true){
    return(
      <div>
        <h1>loading</h1>
      </div>
    )
  }
  else{
    return(

      <div className="px-6 pb-6 relative">
                <div className="flex justify-center -mt-12">
                  <img 
                    src={student.avatar} 
                    alt="Profile" 
                    className="h-24 w-24 rounded-full border-4 border-white object-cover"
                  />
                </div>
                <div className="text-center mt-4">
                  <h2 className="text-xl font-bold text-gray-800">{studentProfileData.username}</h2>
                  <p className="text-blue-600">{student.department}</p>
                  <p className="text-gray-500 text-sm">{student.program} - {student.semester}</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center">
                    <FaIdCard className="text-gray-400 mr-3" />
                    <span className="text-gray-700">{student.studentId}</span>
                  </div>
                  <div className="flex items-center">
                    <FaEnvelope className="text-gray-400 mr-3" />
                    <span className="text-gray-700">{studentProfileData.email}</span>
                  </div>
                  <div className="flex items-center">
                    <FaPhone className="text-gray-400 mr-3" />
                    <span className="text-gray-700">{student.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-gray-400 mr-3" />
                    <span className="text-gray-700">Joined {student.joinDate}</span>
                  </div>
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="text-gray-400 mr-3" />
                    <span className="text-gray-700">{student.address}</span>
                  </div>
                </div>
              </div>

      



    );
  }
    

  }


  






  // Sample student data
  const student = {
    name: "Alex Johnson",
    email: "alex.johnson@university.edu",
    phone: "+1 (555) 123-4567",
    dob: "15 March 2000",
    studentId: "STU20230045",
    department: "Computer Science",
    program: "B.Sc. (Hons)",
    semester: "6th Semester",
    joinDate: "September 2021",
    address: "123 Campus Avenue, Boston, MA 02115",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    gpa: 3.8,
    creditsCompleted: 92,
    attendance: 94.5
  };

  const courses = [
    { code: "CS401", name: "Advanced Algorithms", progress: 85 },
    { code: "CS402", name: "Machine Learning", progress: 78 },
    { code: "CS403", name: "Cloud Computing", progress: 92 },
    { code: "MATH301", name: "Discrete Mathematics", progress: 88 }
  ];

  const recentActivity = [
    { date: "Today", action: "Submitted Assignment 3 for CS401", time: "2 hours ago" },
    { date: "Yesterday", action: "Attended CS402 Lecture", time: "1 day ago" },
    { date: "May 15", action: "Received grade A in CS403 Midterm", time: "3 days ago" },
    { date: "May 12", action: "Registered for Summer Electives", time: "6 days ago" }
  ];
  
  return (
    

  <div className="bg-gray-50 font-sans">
  <div className="flex h-screen overflow-auto">
    <StudentSidebar />

    <div className=" flex-1 flex flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
  
        <Navigation />
    
      <div className="flex items-center justify-center py-6 sm:px-6 lg:px-8 ">
        <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Student Profile</h1>
            <p className="text-gray-600">Manage your academic information and settings</p>
          </div>
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <FiEdit className="mr-2" />
            Edit Profile
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-24"></div>
              <StudentProfileCard/>
            </div>
            
            
            

            {/* Academic Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <FaGraduationCap className="mr-2 text-blue-500" />
                Academic Stats
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">GPA</span>
                    <span className="text-sm font-bold text-blue-600">{student.gpa}/4.0</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(student.gpa/4)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Credits Completed</span>
                    <span className="text-sm font-bold text-blue-600">{student.creditsCompleted}/128</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${(student.creditsCompleted/128)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Attendance</span>
                    <span className="text-sm font-bold text-blue-600">{student.attendance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full" 
                      style={{ width: `${student.attendance}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Courses */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <FaBook className="mr-2 text-blue-500" />
                Current Courses
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courses.map((course, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-800">{course.code}</h4>
                        <p className="text-sm text-gray-600">{course.name}</p>
                      </div>
                      <span className="text-sm font-bold text-blue-600">{course.progress}%</span>
                    </div>
                    <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <FaChartLine className="mr-2 text-blue-500" />
                Recent Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="bg-blue-100 p-2 rounded-full mr-4">
                      <FaUser className="text-blue-600 text-sm" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                      <div className="flex items-center mt-1">
                        <span className="text-xs text-gray-500 mr-2">{activity.date}</span>
                        <span className="text-xs text-gray-400">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button className="flex flex-col items-center justify-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                  <FaUniversity className="text-blue-600 mb-1" />
                  <span className="text-xs text-gray-700">Course Registration</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition">
                  <FaBook className="text-green-600 mb-1" />
                  <span className="text-xs text-gray-700">View Transcript</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                  <FaChartLine className="text-purple-600 mb-1" />
                  <span className="text-xs text-gray-700">Performance Report</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition">
                  <FaIdCard className="text-orange-600 mb-1" />
                  <span className="text-xs text-gray-700">ID Card</span>
                </button>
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

export default StudentProfile;