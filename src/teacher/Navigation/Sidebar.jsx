import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useState } from 'react'



const Sidebar = () => {
 
  const [openDropdown, setOpenDropdown] = useState({
    dashboard: false,
    courses: false,
    assignments: false,
    analytics: false,
    attendance: false,
    schedule: false,
    profile: false,
    examination: false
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
                    onClick={() => navigation("/teacher/dashboard")}
                  >
                    <div className="flex items-center">
                      <i className="fas fa-tachometer-alt mr-3" />
                      {!collapsed && <span className="nav-text">Dashboard</span>}
                    </div>
                    {!collapsed && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // prevent triggering the parent click
                          toggleDropdown('dashboard');
                        }}
                        className="text-xl text-white"
                      >
                        {openDropdown.dashboard ? '−' : '+'}
                      </button>
                    )}
                  </div>

              {!collapsed && openDropdown.dashboard && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Overview</div>
                  <div className="hover:text-blue-200 cursor-pointer">Reports</div>
                  <div className="hover:text-blue-200 cursor-pointer">Notifications</div>
                </div>
              )}
            </div>


            <div>
                <div onClick={() => {navigation("/teacher/courses")}} className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                  <div className="flex items-center">
                    <i  className="fas fa-book mr-3" />
                    {!collapsed && <span onClick={() => {navigation("/teacher/courses")}} className="nav-text">My Courses</span>}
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
                    <div className="hover:text-blue-200 cursor-pointer">Create New</div>
                  </div>
                )}
            </div>


            <div>
              <div onClick={() => {navigation("/teacher/assignments")}} className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i  className="fas fa-tasks mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/teacher/assignments")}} className="nav-text">Assignments</span>}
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
                  <div className="hover:text-blue-200 cursor-pointer">Graded</div>
                </div>
              )}
            </div>


            <div>
              <div onClick={() => {navigation("/teacher/analytics")}} className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i  className="fas fa-chart-line mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/teacher/analytics")}} className="nav-text">Analytics</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('analytics')} className="text-xl text-white">
                    {openDropdown.analytics ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.analytics && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Performance</div>
                  <div className="hover:text-blue-200 cursor-pointer">Reports</div>
                </div>
              )}
            </div>


            <div>
              <div  onClick={() => {navigation("/teacher/attendance")}}  
              className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i className="fas fa-user-check mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/teacher/attendance")}} className="nav-text">Attendance</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('attendance')} className="text-xl text-white">
                    {openDropdown.attendance ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.attendance && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div onClick={() => {navigation("/teacher/attendance/mark")}} className="hover:text-blue-200 cursor-pointer">Mark</div>
                  <div className="hover:text-blue-200 cursor-pointer">History</div>
                </div>
              )}
            </div>


            <div>
              <div onClick={() => {navigation("/teacher/schedule")}}  
              className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i className="fas fa-calendar mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/teacher/schedule")}} className="nav-text">Schedule</span>}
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
                  <div className="hover:text-blue-200 cursor-pointer">Full Calendar</div>
                </div>
              )}
            </div>

            <div>
              <div  onClick={() => {navigation("/teacher/profile")}}  
              className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i className="fas fa-user-circle mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/teacher/profile")}} className="nav-text">Profile</span>}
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
                  <div className="hover:text-blue-200 cursor-pointer">Edit</div>
                </div>
              )}
            </div>

            <div>
              <div  onClick={() => {navigation("/teacher/examinations")}}  
              className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer">
                <div className="flex items-center">
                  <i className="fas fa-user-circle mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/teacher/examinations")}} className="nav-text">Examination</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('examination')} className="text-xl text-white">
                    {openDropdown.examination ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.examination && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">View</div>
                  <div className="hover:text-blue-200 cursor-pointer">Edit</div>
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

export default Sidebar;

