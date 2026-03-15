import { FaChalkboardTeacher, FaEnvelope, FaPhone, FaCalendarAlt, FaBook, FaChartLine, FaUniversity, FaIdCard, FaUsers, FaGraduationCap, FaClipboardList, FaComments } from 'react-icons/fa';
import { FiEdit, FiSettings, FiMail } from 'react-icons/fi';
import ManagementNavigation from '../Navigation/ManagementNavigation';
import ManagementSidebar from '../Navigation/ManagementSidebar';

const ManagementProfile = () => {
  // Sample teacher data
  const teacher = {
    name: "Dr. Sarah Williams",
    title: "Associate Professor",
    email: "s.williams@university.edu",
    phone: "+1 (555) 987-6543",
    department: "Computer Science",
    faculty: "School of Engineering",
    office: "Building 4, Room 205",
    officeHours: "Mon-Wed 10:00 AM - 12:00 PM",
    joinDate: "August 2015",
    bio: "Specialized in Artificial Intelligence and Machine Learning with 10+ years of teaching experience. Passionate about student success and innovative teaching methods.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    coursesTaught: 42,
    studentsSupervised: 128,
    researchPapers: 18
  };

  const currentCourses = [
    { code: "CS401", name: "Advanced Algorithms", students: 45, rating: 4.7 },
    { code: "CS402", name: "Machine Learning", students: 38, rating: 4.9 },
    { code: "CS405", name: "Research Methods", students: 22, rating: 4.5 }
  ];

  const upcomingTasks = [
    { date: "Today", task: "Grade CS401 Assignment 3", priority: "High" },
    { date: "Tomorrow", task: "Prepare Lecture Slides for CS402", priority: "Medium" },
    { date: "May 20", task: "Faculty Meeting", priority: "Medium" },
    { date: "May 22", task: "Thesis Committee Review", priority: "High" }
  ];

  const recentAnnouncements = [
    { date: "Today", title: "CS402 Project Submission Guidelines", course: "CS402" },
    { date: "Yesterday", title: "Office Hours Cancelled - May 15", course: "All" },
    { date: "May 12", title: "Important: Midterm Grading Rubric", course: "CS401" }
  ];

  return (

     <div className="bg-gray-50 font-sans">
  <div className="flex h-screen overflow-auto">
    <ManagementSidebar />

    <div className=" flex-1 flex flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
  
       <ManagementNavigation />
            <div className="bg-white shadow-lg pt-5 px-4 sm:px-5 my-3 mx-2 sm:mx-5">
            <div className="flex flex-col justify-between space-y-4 md:space-y-0 md:flex-row md:items-center mb-6 md:mb-8">
                <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Faculty Profile</h1>
                <p className="text-sm sm:text-base text-gray-600">Manage your teaching profile and academic activities</p>
                </div>
                <div className="flex flex-col xs:flex-row space-y-2 xs:space-y-0 xs:space-x-3 sm:space-x-3">
                <button className="flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition w-full xs:w-auto">
                    <FiEdit className="mr-1 sm:mr-2 text-sm sm:text-base" />
                    <span className="text-sm sm:text-base">Edit Profile</span>
                </button>
                <button className="flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition w-full xs:w-auto">
                    <FiSettings className="mr-1 sm:mr-2 text-sm sm:text-base" />
                    <span className="text-sm sm:text-base">Settings</span>
                </button>
                </div>
            </div>
            </div>
    
      <div className="flex items-center justify-center py-6 sm:px-6 lg:px-8 ">


      

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-400 h-24"></div>
              <div className="px-6 pb-6 relative">
                <div className="flex justify-center -mt-12">
                  <img 
                    src={teacher.avatar} 
                    alt="Profile" 
                    className="h-24 w-24 rounded-full border-4 border-white object-cover"
                  />
                </div>
                <div className="text-center mt-4">
                  <h2 className="text-xl font-bold text-gray-800">{teacher.name}</h2>
                  <p className="text-purple-600">{teacher.title}</p>
                  <p className="text-gray-500 text-sm">{teacher.department}, {teacher.faculty}</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start">
                    <FaUniversity className="text-gray-400 mr-3 mt-1" />
                    <div>
                      <p className="text-gray-700">{teacher.office}</p>
                      <p className="text-sm text-gray-500">Office Hours: {teacher.officeHours}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FaEnvelope className="text-gray-400 mr-3" />
                    <span className="text-gray-700">{teacher.email}</span>
                  </div>
                  <div className="flex items-center">
                    <FaPhone className="text-gray-400 mr-3" />
                    <span className="text-gray-700">{teacher.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-gray-400 mr-3" />
                    <span className="text-gray-700">Faculty since {teacher.joinDate}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <h4 className="text-sm font-semibold text-gray-500 mb-2">BIO</h4>
                  <p className="text-gray-700 text-sm">{teacher.bio}</p>
                </div>
              </div>
            </div>

            {/* Teaching Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <FaChalkboardTeacher className="mr-2 text-purple-500" />
                Teaching Statistics
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3">
                  <div className="text-2xl font-bold text-purple-600">{teacher.coursesTaught}</div>
                  <div className="text-xs text-gray-500">Courses Taught</div>
                </div>
                <div className="p-3">
                  <div className="text-2xl font-bold text-blue-600">{teacher.studentsSupervised}+</div>
                  <div className="text-xs text-gray-500">Students</div>
                </div>
                <div className="p-3">
                  <div className="text-2xl font-bold text-green-600">{teacher.researchPapers}</div>
                  <div className="text-xs text-gray-500">Publications</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Courses */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <FaBook className="mr-2 text-purple-500" />
                Current Courses
              </h3>
              <div className="space-y-4">
                {currentCourses.map((course, index) => (
                  <div key={index} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 border rounded-lg hover:shadow-md transition">
                    <div className="mb-3 md:mb-0">
                      <h4 className="font-medium text-gray-800">{course.code} - {course.name}</h4>
                      <div className="flex items-center mt-1">
                        <FaUsers className="text-gray-400 mr-1 text-sm" />
                        <span className="text-xs text-gray-500">{course.students} students</span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium mr-3">
                        Rating: {course.rating}/5.0
                      </div>
                      <button className="text-sm text-purple-600 hover:text-purple-800 font-medium">
                        View Class
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <FaClipboardList className="mr-2 text-purple-500" />
                Upcoming Tasks
              </h3>
              <div className="space-y-3">
                {upcomingTasks.map((task, index) => (
                  <div key={index} className="flex items-start p-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 rounded transition">
                    <div className={`p-1 rounded-full mr-3 mt-1 ${
                      task.priority === "High" ? "bg-red-100 text-red-600" : 
                      task.priority === "Medium" ? "bg-yellow-100 text-yellow-600" : 
                      "bg-blue-100 text-blue-600"
                    }`}>
                      <FaClipboardList className="text-xs" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{task.task}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-500">{task.date}</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          task.priority === "High" ? "bg-red-50 text-red-600" : 
                          task.priority === "Medium" ? "bg-yellow-50 text-yellow-600" : 
                          "bg-blue-50 text-blue-600"
                        }`}>
                          {task.priority} Priority
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Announcements & Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Recent Announcements */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <FaComments className="mr-2 text-purple-500" />
                  Recent Announcements
                </h3>
                <div className="space-y-4">
                  {recentAnnouncements.map((announcement, index) => (
                    <div key={index} className="flex items-start pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="bg-purple-100 p-2 rounded-full mr-3">
                        <FiMail className="text-purple-600 text-sm" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{announcement.title}</p>
                        <div className="flex items-center mt-1">
                          <span className="text-xs text-gray-500 mr-2">{announcement.date}</span>
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                            {announcement.course}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex flex-col items-center justify-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                    <FaGraduationCap className="text-purple-600 mb-1" />
                    <span className="text-xs text-gray-700 text-center">Create New Course</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                    <FaClipboardList className="text-blue-600 mb-1" />
                    <span className="text-xs text-gray-700 text-center">Grade Assignments</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition">
                    <FaUsers className="text-green-600 mb-1" />
                    <span className="text-xs text-gray-700 text-center">Manage Students</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition">
                    <FaChartLine className="text-orange-600 mb-1" />
                    <span className="text-xs text-gray-700 text-center">View Analytics</span>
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

export default ManagementProfile;
