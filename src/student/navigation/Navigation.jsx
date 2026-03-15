import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useState } from 'react'
import { Link } from 'react-router-dom'


const Navigation = () => {
    const {user} = useContext(AuthContext);
    const navigation = useNavigate();
    const globalAuthData = useContext(AuthContext)
    const {setIsAuthenticated, setUser} = globalAuthData
    

    const pathname = window.location.pathname

    const navigate = useNavigate()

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
};

    return (
        <nav class="bg-white shadow-lg">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 flex items-center">
                                <i class="fas fa-graduation-cap text-primary text-2xl mr-2"></i>
                                <span class="text-xl font-bold text-dark">EduConnect</span>
                            </div>
                        </div>
                        
                       
                        <div class="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                           {/*  
                           <Link to="/student/dashboard" className="text-primary px-3 py-2 font-medium">Dashboard</Link>
                            <Link to="/student/courses" className="text-primary px-3 py-2 font-medium">Courses</Link>
                            <Link to="/student/assignment" className="text-primary px-3 py-2 font-medium">Assignments</Link>
                            <Link to="/student/grades" className="text-primary px-3 py-2 font-medium">Grades</Link>
                            <Link to="/student/schedule" className="text-primary px-3 py-2 font-medium">Schedule</Link>
                            <Link to="/student/attendance" className="text-primary px-3 py-2 font-medium">Attendance</Link>
                            <Link to="/student/payments" className="text-primary px-3 py-2 font-medium">Payments</Link>

                            */}

                            <div class="flex items-center ml-4" onClick={() => navigation("/student/profile")}>
                                
                                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" class="w-8 h-8 rounded-full mr-2"/>
                                <span class="text-primary px-3 py-2 font-mediums">{user.username}</span>
                            
                            </div>
                            <a onClick={() => handleLogout()} class="text-primary px-3 py-2 font-medium">Logout</a>
                        </div>
                    </div>
                </div>
            </nav>


    )
}

export default Navigation;
