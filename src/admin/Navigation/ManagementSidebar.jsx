import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useState } from 'react'



const ManagementSidebar = () => {
 
  const [openDropdown, setOpenDropdown] = useState({
    dashboard: false,
    academicTerm: false,
    periodSlot: false,
    department: false,
    profile: false,
    schedule:false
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
                  <i onClick={() => {navigation("/management/dashboard")}} className="fas fa-tachometer-alt mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/management/dashboard")}} className="nav-text">Dashboard</span>}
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
              <div
                className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
                
              >
                <div className="flex items-center">
                  <i onClick={() => {navigation("/management/academic-terms")}} className="fas fa-tachometer-alt mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/management/academic-terms")}} className="nav-text">AcademicTerm</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('academicTerm')} className="text-xl text-white">
                    {openDropdown.academicTerm ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.academicTerm && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Overview</div>
                </div>
              )}
            </div>



            <div>
              <div
                className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
                
              >
                <div className="flex items-center">
                  <i onClick={() => {navigation("/management/period-slots")}} className="fas fa-tachometer-alt mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/management/period-slots")}} className="nav-text">PeriodSlots</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('periodSlot')} className="text-xl text-white">
                    {openDropdown.periodSlot ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.periodSlot && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Overview</div>
                </div>
              )}
            </div>



            <div>
              <div
                className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
                
              >
                <div className="flex items-center">
                  <i onClick={() => {navigation("/management/departments")}} className="fas fa-tachometer-alt mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/management/departments")}} className="nav-text">Departments</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('department')} className="text-xl text-white">
                    {openDropdown.department ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.department && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Overview</div>
                </div>
              )}
            </div>



            <div>
              <div
                className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
                
              >
                <div className="flex items-center">
                  <i onClick={() => {navigation("/management/schedule/class-groups")}} className="fas fa-tachometer-alt mr-3" />
                  {!collapsed && <span onClick={() => {navigation("/management/schedule/class-groups")}} className="nav-text">Schedule</span>}
                </div>
                {!collapsed && (
                  <button onClick={() => toggleDropdown('schedule')} className="text-xl text-white">
                    {openDropdown.schedule ? '−' : '+'}
                  </button>
                )}
              </div>
              {!collapsed && openDropdown.schedule && (
                <div className="ml-8 mt-1 space-y-1 text-sm">
                  <div className="hover:text-blue-200 cursor-pointer">Overview</div>
                </div>
              )}
            </div>


             <div
              className="flex items-center p-3 rounded-lg hover:bg-blue-700 cursor-pointer"
              onClick={() => {navigation("/management/test")}}
            >
              <i className="fas fa-sign-out-alt mr-3" />
              {!collapsed && <span className="nav-text">Test</span>}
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

export default ManagementSidebar;

