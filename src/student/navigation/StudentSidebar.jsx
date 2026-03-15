import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useState } from 'react'



const StudentSidebar = () => {
 
  const [openDropdown, setOpenDropdown] = useState({
    dashboard: false,
    courses: false,
    assignments: false,
    grades: false,
    schedule: false,
    attendance: false,
    profile: false,
    payments: false,
    examinations: false
    

  });

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const navigation = useNavigate();

  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const handleLogout = async () => {
      try {
          await api.post('/auth/api/logout/');
          sessionStorage.clear();
          window.location.href = '/login';
          setIsAuthenticated(false);
          setUser(null);
      } 
      catch (error) {
          console.error("Logout failed:", error);
          sessionStorage.clear();
          window.location.href = '/login';
    }
  }



  return (
    <div className={`sidebar bg-blue-800 text-white shadow-md ${collapsed ? 'w-16' : 'w-64'} flex flex-col transition-all duration-500 ease-in-out overflow-hidden`} id="sidebar">
      <div className="flex items-center justify-between p-4 border-b">
        <div className={`flex items-center ${collapsed ? 'justify-center w-full' : ''}`}>
          <i className="fas fa-graduation-cap text-2xl mr-3" />
          {!collapsed && <span className="logo-text text-xl font-bold text-dark">EduConnect</span>}
        </div>
        {!collapsed && (
          <button onClick={toggleSidebar} className="text-white hover:text-primary">
            <i className="fas fa-bars" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2 text-white">

           
            <div>
              <div
                className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
                
              >
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/dashboard")}} className="fas fa-tachometer-alt FaTachometerAlt mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/dashboard")}} className="nav-text">Dashboard</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('dashboard')} className="text-xl text-white">
                    {openDropdown.dashboard ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.dashboard && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Overview</div>
                </div>
              )}
            </div>


            <div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                  <div className="flex items-center">
                    <i onClick={() => {navigation("/student/courses")}} className="fas fa-book mr-3" />
                    {!collapsed && <span onClick={() => {navigation("/student/courses")}} className="nav-text">My Courses</span>}
                  </div>
                  {!collapsed && (
                    <button onClick={() => toggleDropdown('courses')} className="text-xl text-white">
                      {openDropdown.courses ? '−' : '+'}
                    </button>
                  )}
                </div>
                {!collapsed && openDropdown.courses && (
                  <div className="ml-8 mt-1 space-y-1 text-sm">
                    <div className="hover:text-blue-200 cursor-pointer">All Courses</div>
                  </div>
                )}
            </div>


            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/assignment")}} className="fas fa-tasks mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/assignment")}} className="nav-text">Assignments</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('assignments')} className="text-xl text-white">
                    {openDropdown.assignments ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.assignments && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">New</div>
                </div>
              )}
            </div>


           

            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/attendance")}} className="fas fa-user-check mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/attendance")}} className="nav-text">Attendance</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('attendance')} className="text-xl text-white">
                    {openDropdown.attendance ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.attendance && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div onClick={() => {navigation("/student/attendance/1")}} className="hover:text-blue-200 cursor-pointer">Leave Requests</div>
                  <div onClick={() => {navigation("/student/attendance/2")}} className="hover:text-blue-200 cursor-pointer">Leave Requests</div>
                </div>
              )}
            </div>


            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/schedule")}} className="fas fa-calendar mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/schedule")}} className="nav-text">Schedule</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('schedule')} className="text-xl text-white">
                    {openDropdown.schedule ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.schedule && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Today</div>
                </div>
              )}
            </div>


            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/grades")}} className="fas fa-calendar mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/grades")}} className="nav-text">Grades</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('grades')} className="text-xl text-white">
                    {openDropdown.grades ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.grades && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Today</div>
                </div>
              )}
            </div>


            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/payments")}} className="fas fa-calendar mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/payments")}} className="nav-text">Payments</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('payments')} className="text-xl text-white">
                    {openDropdown.payments ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.payments && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Today</div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/examinations")}} className="fas fa-user-circle mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/examinations")}} className="nav-text">Examinations</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('examinations')} className="text-xl text-white">
                    {openDropdown.examinations ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.examinations && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">View</div>
                </div>
              )}
            </div>




            <div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i onClick={() => {navigation("/student/profile")}} className="fas fa-user-circle mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/student/profile")}} className="nav-text">Profile</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('profile')} className="text-xl text-white">
                    {openDropdown.profile ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.profile && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">View</div>
                </div>
              )}
            </div>






     
           
            <div
              className="flex items-center p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
              onClick={handleLogout}
            >
              <i className="fas fa-sign-out-alt mr-3" />
              {!collapsed && <span className="nav-text">Logout</span>}
            </div>

          </div>

        
      </nav>

      <div className="p-4 border-t">
        <button onClick={toggleSidebar} className="w-full flex items-center justify-center p-2 rounded-lg text-white hover:bg-blue-700">
          <i className={`fas ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`} />
          {!collapsed && <span className="nav-text ml-2">Collapse</span>}
        </button>
      </div>
    </div>
  );
};

export default StudentSidebar;

