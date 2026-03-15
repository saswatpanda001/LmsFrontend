// src/pages/Courses.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../navigation/Navigation';
import StudentSidebar from '../navigation/StudentSidebar';



import CourseNavigation from './CourseNavigation';
import CourseHeader from './CourseHeader';

import Overview from './Overview/Overview';
import Syllabus from './Syllabus/Syllabus';
import Assignments from './Assignments/Assignment';
import Grades from './Grades/Grades';
import Materials from './Materials/Material';
import Lectures from './Lectures/Lectures';



const Courses = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedCourse, setSelectedCourse] = useState({
    id: 1,
    title: "Mathematics - Grade 11",
    instructor: "Dr. Sarah Smith",
    class: "Class 1, 2023",
    students: 24,
    progress: 42,
    status: "In Progress"
  });

  // Demo enrolled courses
  const enrolledCourses = [
    { id: 1, title: "Mathematics - Grade 11", code: "MATH101", progress: 42 },
    { id: 2, title: "Physics - Grade 11", code: "PHYS101", progress: 65 },
    { id: 3, title: "Chemistry - Grade 11", code: "CHEM101", progress: 28 },
    { id: 4, title: "English Literature", code: "ENG201", progress: 85 },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      
      case 'materials':
        return <Materials />;
      case 'lectures':
        return <Lectures />;
      case 'assignments':
        return <Assignments />;
      case 'grades':
        return <Grades />;
      default:
        return <Overview />;
    }
  };

  return (

    <div className='bg-gray-50 font-sans'>
      <div className="flex h-screen overflow-hidden">
        <StudentSidebar/>
        <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation/>   
          
          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">

     
      <CourseHeader
        course={selectedCourse}
        enrolledCourses={enrolledCourses}
        onCourseChange={setSelectedCourse}
      />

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

export default Courses;

