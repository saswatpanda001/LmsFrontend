import React, { useContext, useState } from 'react'
import Navigation from '../navigation/Navigation';
import { useRef } from 'react';
import EnrolledCourses from './EnrolledCourses';
import Announcements from './Announcements';
import Deadlines from './Deadlines';
import FetchStudentSchedule from './FetchStudentSchedule';
import { AuthContext } from '../../context/AuthContext';
import StudentSidebar from '../navigation/StudentSidebar';

const Dashboard = () => {
    const loggedInData = useContext(AuthContext)
    console.log(loggedInData)
  const [collapse,setCollapse] = useState(false);
  const sideBarRef = useRef(null);



  const handleToggle = () => {
    setCollapse(!collapse);
    console.log("toggle")
    if(sideBarRef.current){
      sideBarRef.current.classList.toggle("hidden")
    }

  }

  const handleCollapse = () => {
    setCollapse(true)
    console.log("collapse")
    if(sideBarRef.current){
      sideBarRef.current.classList.remove("hidden")
    }



  }
  
  return (

  <div class="bg-gray-50 font-sans ">
      
    <div class="flex h-screen overflow-hidden">
        <StudentSidebar/>


    

        
        
        <div class="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation/>


            <main class="flex-1 overflow-y-auto p-6">

                <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 class="text-2xl font-bold text-dark mb-2">Welcome back, John!</h2>
                            <p class="text-gray-600">You have 3 upcoming deadlines this week</p>
                        </div>
                        <button class="mt-4 md:mt-0 px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700 transition">
                            View Calendar
                        </button>
                    </div>
                </div>

              
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    <EnrolledCourses/>
                    <Deadlines/>
                    <Announcements/>
                </div>

                <div class="bg-white rounded-xl shadow-sm p-6">
                   <FetchStudentSchedule/>
                   
                </div>

             
                
            </main>
        </div>
    </div>

   
  </div>

    
  )
}

export default Dashboard;





