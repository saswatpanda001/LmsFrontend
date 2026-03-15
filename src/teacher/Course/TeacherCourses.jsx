// src/pages/Courses.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../../student/navigation/Navigation';
import Sidebar from '../Navigation/Sidebar';



import CourseNavigation from './CourseNavigation';
import CourseHeader from './CourseHeader';

import Overview from './Overview/Overview';
import Syllabus from './Syllabus/Syllabus';
import Assignments from './Assignments/Assignment';
import Grades from './Grades/Grades';
import Materials from './Materials/Material';
import Lectures from './Lectures/Lectures';
import { useContext, createContext } from 'react';

export const CourseContext = createContext();

const TeacherCourses = () => {

  const [selectedCourseOffering, setSelectedCourseOffering] = useState(null);
  const [activeSection, setActiveSection] = useState('syllabus');

  const sections = {
   
    syllabus: <Syllabus />,
    materials: <Materials />,
    
  };

  const renderSection = () => {
  return (
    <CourseContext.Provider value={{ selectedCourseOffering, setSelectedCourseOffering }}>
      {sections[activeSection] || <Syllabus />}
    </CourseContext.Provider>
  );


  
};


  return (

    <div className='bg-gray-50 font-sans'>
      <div className="flex h-screen overflow-hidden">
        <Sidebar/>
        <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation/>
          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">

     
      <CourseContext.Provider value={{selectedCourseOffering, setSelectedCourseOffering}}>
        <CourseHeader/>
      </CourseContext.Provider>
      

        <CourseNavigation
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

      

      {renderSection()}
    </main>
  </div>
</div>
</div>

  );
};

export default TeacherCourses;

