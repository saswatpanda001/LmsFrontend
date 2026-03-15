// src/components/courses/sections/Overview.js
import React from 'react';

const Overview = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column - 2/3 width */}
        <div className="lg:w-2/3 space-y-8">
          
          {/* Course Overview Card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Overview</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              This course covers fundamental concepts in algebra, geometry, and introductory calculus. 
              Students will develop problem-solving skills and mathematical reasoning abilities through 
              interactive lessons, practical exercises, and real-world applications.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center mr-4">
                    <i className="fas fa-user-tie text-white text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Instructor</h3>
                    <p className="text-gray-600">Dr. Sarah Smith</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center mr-4">
                    <i className="fas fa-calendar-alt text-white text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Schedule</h3>
                    <p className="text-gray-600">Mon & Wed, 10:00-11:30</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center mr-4">
                    <i className="fas fa-book text-white text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Textbook</h3>
                    <p className="text-gray-600">Advanced Mathematics 11</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-yellow-500 flex items-center justify-center mr-4">
                    <i className="fas fa-award text-white text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Credits</h3>
                    <p className="text-gray-600">5 Credit Hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Announcements */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Announcements</h2>
              <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  icon: 'fas fa-bullhorn',
                  color: 'blue',
                  title: 'Midterm Exam Schedule',
                  content: 'The midterm exam will be held on November 15th in Room 302. Please arrive 15 minutes early.',
                  time: '2 days ago'
                },
                {
                  icon: 'fas fa-book',
                  color: 'green',
                  title: 'Chapter 4 Materials Uploaded',
                  content: 'The lecture slides and practice problems for Chapter 4 are now available.',
                  time: '1 week ago'
                }
              ].map((announcement, index) => (
                <div key={index} className="p-6 border-2 border-gray-100 rounded-xl hover:border-blue-200 transition-all duration-300 hover:shadow-md">
                  <div className="flex items-start">
                    <div className={`w-12 h-12 rounded-xl bg-${announcement.color}-100 flex items-center justify-center mr-4 flex-shrink-0`}>
                      <i className={`${announcement.icon} text-${announcement.color}-500 text-lg`}></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">{announcement.title}</h3>
                      <p className="text-gray-600 mt-2">{announcement.content}</p>
                      <div className="flex items-center mt-3 text-gray-400">
                        <i className="far fa-clock mr-2"></i>
                        <span className="text-sm">Posted {announcement.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Lectures */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Lectures</h2>
            
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Topic</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Materials</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {[
                    {
                      date: 'Mon, Oct 30',
                      time: '10:00-11:30',
                      topic: 'Trigonometric Functions',
                      chapter: 'Chapter 4.1',
                      materials: ['Slides', 'Problems'],
                      status: 'Upcoming'
                    },
                    {
                      date: 'Wed, Oct 25',
                      time: '10:00-11:30',
                      topic: 'Quadratic Equations',
                      chapter: 'Chapter 3.4',
                      materials: ['Slides', 'Video'],
                      status: 'Completed'
                    }
                  ].map((lecture, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{lecture.date}</div>
                        <div className="text-gray-500 text-sm">{lecture.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{lecture.topic}</div>
                        <div className="text-gray-500 text-sm">{lecture.chapter}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {lecture.materials.map((material, matIndex) => (
                            <span key={matIndex} className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                              {material}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          lecture.status === 'Upcoming' 
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {lecture.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 text-right">
              <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View all lectures →
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - 1/3 width */}
        <div className="lg:w-1/3 space-y-8">
          
          {/* Progress Card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Progress</h2>
            
            <div className="space-y-6">
              {[
                { label: 'Lectures Completed', value: '8/20', percentage: 40, color: 'blue' },
                { label: 'Assignments Submitted', value: '5/12', percentage: 42, color: 'blue' },
                { label: 'Average Grade', value: 'B+ (85%)', percentage: 85, color: 'yellow' }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-700">{item.label}</span>
                    <span className="font-semibold text-blue-600">{item.value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-1000 ${
                        item.color === 'blue' 
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                          : 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Current Grade Breakdown</h3>
              <div className="space-y-3">
                {[
                  { category: 'Assignments', percentage: 83 },
                  { category: 'Quizzes', percentage: 88 },
                  { category: 'Participation', percentage: 90 }
                ].map((grade, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-600">{grade.category}</span>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-900 mr-2">{grade.percentage}%</span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${grade.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Resources */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Resources</h2>
            
            <div className="space-y-4">
              {[
                { icon: 'fas fa-file-pdf', color: 'red', title: 'Course Syllabus', desc: 'PDF • 250KB' },
                { icon: 'fas fa-book', color: 'purple', title: 'Textbook (Digital)', desc: 'Online Access' },
                { icon: 'fas fa-video', color: 'green', title: 'Lecture Recordings', desc: '8 Videos' },
                { icon: 'fas fa-question-circle', color: 'yellow', title: 'Practice Problems', desc: '12 Sets' }
              ].map((resource, index) => (
                <button
                  key={index}
                  className="w-full flex items-center p-4 border-2 border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-md transition-all duration-300 text-left"
                >
                  <div className={`w-12 h-12 rounded-xl bg-${resource.color}-100 flex items-center justify-center mr-4 flex-shrink-0`}>
                    <i className={`${resource.icon} text-${resource.color}-500 text-lg`}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{resource.title}</h3>
                    <p className="text-gray-500 text-sm">{resource.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Instructor Card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructor</h2>
            
            <div className="flex items-start">
              <img 
                src="https://randomuser.me/api/portraits/women/44.jpg" 
                alt="Dr. Sarah Smith" 
                className="w-20 h-20 rounded-2xl mr-4 border-2 border-gray-200"
              />
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Dr. Sarah Smith</h3>
                <p className="text-gray-600 mb-2">Mathematics Department</p>
                <p className="text-gray-500 text-sm mb-4">
                  PhD in Applied Mathematics, 10 years teaching experience
                </p>
                
                <div className="flex space-x-4">
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center">
                    <i className="far fa-envelope mr-2"></i> Message
                  </button>
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center">
                    <i className="far fa-calendar-alt mr-2"></i> Office Hours
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;