import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const TeacherNavigation = () => {
  const navigation = useNavigate()
  const {user} = useContext(AuthContext)
  return (
    <div>


      <nav class="bg-white shadow-sm">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 flex items-center">
                                <i class="fas fa-graduation-cap text-primary text-2xl mr-2"></i>
                                <span class="text-xl font-bold text-dark">EduConnect</span>
                            </div>
                        </div>
                        <div class="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                            {
                                /*

                                <Link to="/teacher/dashboard" className="text-primary border-b-2 hover:text-primary px-3 py-2 font-medium">Dashboard</Link>
                                <Link to="/teacher/courses" className="text-primary border-b-2 hover:text-primary px-3 py-2 font-medium">Courses</Link>
                                <Link to="/teacher/assignments" className="text-primary border-b-2 hover:text-primary px-3 py-2 font-medium">Assignments</Link>
                                <Link to="/teacher/analytics" className="text-primary border-b-2 border-primary px-3 py-2 font-medium">Analytics</Link>
                                <Link to="/teacher/attendance" className="text-primary border-b-2 border-primary px-3 py-2 font-medium">Attendance</Link>


                                */
                            }
                            <div class="flex items-center ml-4" onClick={() => {navigation("/teacher/profile")}}>
                                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Profile" class="w-8 h-8 rounded-full mr-2"/>
                                <span class="text-sm font-medium">{user.username}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>


    </div>
  )
}

export default TeacherNavigation