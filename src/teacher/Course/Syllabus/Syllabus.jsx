// src/components/courses/sections/Syllabus.js
import React, { useContext, useEffect, useState } from 'react';
import { CourseContext } from '../TeacherCourses';
import api from '../../../api';

const Syllabus = () => {
  const { selectedCourseOffering, setSelectedCourseOffering } = useContext(CourseContext);
  const [syllabusData, setSyllabusData] = useState(null);
  const [modulesData, setModulesData] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedModule, setExpandedModule] = useState(null);


  const fetchSyllabus = async () => {
      try {
        if (!selectedCourseOffering) return;

        const get_course_id = selectedCourseOffering.course.id

        const response = await api.get(`/courses/api/teacher/${get_course_id}/syllabus/`);
        if (response.status === 200 && response.data.success) {
          setSyllabusData(response.data.data.syllabus);
          setModulesData(response.data.data.course);
          
          
        } else {
          throw new Error('Failed to load syllabus');
        }
      } catch (err) {
        console.error('Error fetching syllabus:', err);
        setError('Could not load syllabus. Please try again later.');
      } finally {
        setLoading(false);
      }
    };


  // Fetch syllabus data from API
  useEffect(() => {
    

    fetchSyllabus();
  }, [selectedCourseOffering]);

  const toggleModule = (moduleId) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId);
  };

  const getLessonIcon = (lessonType) => {
    const icons = {
      lecture: '📚',
      reading: '📖',
      video: '🎥',
      quiz: '📝',
      assignment: '📋',
      discussion: '💬',
    };
    return icons[lessonType] || '📄';
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getTotalLessons = (data) => {
    let totalLessons = 0;

    if (modulesData && modulesData.modules) {
      for (let i = 0; i < modulesData.modules.length; i++) {
        totalLessons += modulesData.modules[i].lessons?.length || 0;
    }
    console.log(totalLessons);
    return totalLessons;
    

}



  }

    // Calculate total course duration and lessons count from modules
  const calculateTotals = () => {
    if (!modulesData?.modules) return { totalDuration: 0, totalLessons: 0 };
    
    const totalDuration = modulesData.modules.reduce((sum, module) => 
      sum + (module.total_duration || 0), 0
    );
    
    const totalLessons = modulesData.modules.reduce((sum, module) => 
      sum + (module.lessons_count || 0), 0
    );
    
    return { totalDuration, totalLessons };
  };

  const { totalDuration, totalLessons } = calculateTotals();

  

  // --- Render states ---
  if (loading)
    return (
      <div className="text-center py-10 text-gray-600">Loading syllabus...</div>
    );
  if (error)
    return (
      <div className="text-center py-10 text-red-600">{error}</div>
    );
  if (!syllabusData)
    return (
      <div className="text-center py-10 text-gray-600">
        No syllabus data available.
      </div>
    );

  // --- Actual syllabus rendering ---
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        {/* Course Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {syllabusData.course_name} Syllabus
          </h1>
          <p className="text-gray-600 text-lg">
            Course ID: {syllabusData.course}
          </p>
        </div>

        {/* Quick Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">Credit Hours</h3>
            <p className="text-blue-700 text-2xl font-bold">3</p>
          </div>
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h3 className="font-semibold text-green-900 mb-2">Modules</h3>
            <p className="text-green-700 text-2xl font-bold">
              {modulesData.modules?.length || 0}
            </p>
          </div>
          <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
            <h3 className="font-semibold text-purple-900 mb-2">Total Duration</h3>
            <p className="text-purple-700 text-2xl font-bold">  {modulesData.length} </p>
          </div>
          <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
            <h3 className="font-semibold text-orange-900 mb-2">Lessons</h3>
            <p className="text-orange-700 text-2xl font-bold"> {getTotalLessons(modulesData)} </p>
          </div>
        </div>

        {/* Learning Objectives */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Learning Objectives
          </h2>
          <div className="bg-gray-50 rounded-xl p-6">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {syllabusData.learning_objectives.map((objective, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Course Modules & Lessons Section */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Course Content
            </h2>
            <div className="text-sm text-gray-500">
              {modulesData?.modules?.length || 0} modules • {totalLessons} lessons • {formatDuration(totalDuration)}
            </div>
          </div>

          <div className="space-y-4">
            {modulesData?.modules?.map((module) => (
              <div key={module.id} className="border border-gray-200 rounded-xl overflow-hidden">
                {/* Module Header */}
                <div 
                  className="bg-gray-50 p-6 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => toggleModule(module.id)}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-semibold">
                          {module.order} 
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {module.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">
                          {module.lessons_count || module.lessons?.length || 0} lessons • 
                   
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        module.is_published 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {module.is_published ? 'Published' : 'Draft'}
                      </span>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transform transition-transform ${
                          expandedModule === module.id ? 'rotate-180' : ''
                        }`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Lessons List (Collapsible) */}
                {expandedModule === module.id && (
                  <div className="bg-white border-t border-gray-200">
                    <div className="p-6">
                      {module.description && (
                        <p className="text-gray-600 mb-4">{module.description}</p>
                      )}
                      
                      <div className="space-y-3">
                        {module.lessons?.map((lesson) => (
                          <div 
                            key={lesson.id} 
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center space-x-4">
                              <span className="text-2xl">
                                📖
                              </span>
                              <div>
                                <h4 className="font-medium text-gray-900">
                                  {lesson.title}
                                </h4>
                              
                                {lesson.description && (
                                  <p className="text-sm text-gray-500 mt-1">
                                    {lesson.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                lesson.is_published 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {lesson.is_published ? 'Published' : 'Draft'}
                              </span>
                              <span className="text-sm text-gray-500">
                                #{lesson.order}
                              </span>
                            </div>
                          </div>
                        ))}
                        
                        {(!module.lessons || module.lessons.length === 0) && (
                          <div className="text-center py-8 text-gray-500">
                            No lessons in this module yet.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {(!modulesData?.modules || modulesData.modules.length === 0) && (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-xl">
                <div className="text-gray-500 mb-2">No modules created yet</div>
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  + Create First Module
                </button>
              </div>
            )}
          </div>
        </section>



        {/* Prerequisites & Materials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Prerequisites
            </h3>
            <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <ul className="space-y-2">
                {syllabusData.prerequisites.map((prereq, index) => (
                  <li
                    key={index}
                    className="flex items-center text-yellow-800"
                  >
                    <i className="fas fa-exclamation-circle mr-3"></i>
                    {prereq}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Required Materials
            </h3>
            <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
              <ul className="space-y-2">
                {syllabusData.required_materials.map((material, index) => (
                  <li
                    key={index}
                    className="flex items-center text-indigo-800"
                  >
                    <i className="fas fa-book mr-3"></i>
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Grading Policy */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Grading Policy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">
                Grade Distribution
              </h3>
              <div className="space-y-3">
                {Object.entries(syllabusData.grading_policy).map(
                  ([category, weight]) => (
                    <div
                      key={category}
                      className="flex justify-between items-center py-2 border-b border-gray-100"
                    >
                      <span className="text-gray-700 capitalize">
                        {category.replace('_', ' ')}
                      </span>
                      <span className="font-semibold text-blue-600">
                        {weight}%
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Course Policies */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Course Policies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-semibold text-red-900 mb-3">
                Attendance Policy
              </h3>
              <p className="text-red-700 text-sm whitespace-pre-line">
                {syllabusData.attendance_policy}
              </p>
            </div>
            <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
              <h3 className="font-semibold text-orange-900 mb-3">
                Late Submission
              </h3>
              <p className="text-orange-700 text-sm whitespace-pre-line">
                {syllabusData.late_submission_policy}
              </p>
            </div>
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
              <h3 className="font-semibold text-purple-900 mb-3">
                Academic Integrity
              </h3>
              <p className="text-purple-700 text-sm whitespace-pre-line">
                {syllabusData.academic_integrity_policy}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Syllabus;
