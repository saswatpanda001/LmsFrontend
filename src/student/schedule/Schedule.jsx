import React from 'react'
import Navigation from '../navigation/Navigation';
import StudentSidebar from '../navigation/StudentSidebar';
import FetchStudentSchedule from '../dashboard/FetchStudentSchedule';

const Schedule = () => {
  return (
    <div class="bg-gray-50 font-sans">
      
    <div class="flex h-screen overflow-hidden">
        <StudentSidebar/>
        

    

        
        
        <div class="flex-1 flex flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation/>
    

    

    


    <main class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
       
        <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
                <h1 class="text-2xl font-bold text-dark">My Schedule</h1>
                <p class="text-gray-600 mt-1">View your classes, exams, and deadlines</p>
            </div>
            <div class="mt-4 md:mt-0 flex items-center space-x-3 hidden">
                <button class="px-4 py-2 bg-white border rounded-lg text-sm font-medium hover:bg-gray-50">
                    <i class="fas fa-calendar-alt mr-2"></i>Add to Calendar
                </button>
                <div class="relative">
                    <select class="block appearance-none w-full bg-white border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-1 focus:ring-primary">
                        <option>Week View</option>
                        <option>Day View</option>
                        <option>Month View</option>
                        <option>List View</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i class="fas fa-chevron-down"></i>
                    </div>
                </div>
            </div>
        </div>

      
        <div class="border-b border-gray-200 mb-6">
            <nav class="-mb-px flex space-x-8">
                <a href="#" class="border-primary text-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">Classes</a>
                <a href="#" class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">Exams</a>
                <a href="#" class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">Deadlines</a>
                <a href="#" class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">All Events</a>
            </nav>
        </div>

        <FetchStudentSchedule/>


        
        
        
    </main>
</div>
</div>
</div>

  )
}

export default Schedule;
