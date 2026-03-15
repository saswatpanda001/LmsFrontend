// src/components/courses/sections/Overview.js
import React, { useContext } from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseContext } from '../TeacherCourses';
import api from '../../../api';
import { Users, ClipboardList, BarChart2, Clock } from "lucide-react";

const Overview = () => {

  const {selectedCourseOffering, setSelectedCourseOffering} = useContext(CourseContext);
  const [loading,setLoading] = useState(true)
  

  
  useEffect(() => {
  
    if(selectedCourseOffering){
      setLoading(false)
      
    }
   
  }, [selectedCourseOffering]);

  if (!selectedCourseOffering) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Loading course data...</div>;
  }
  else{
    return (
  <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
    <div className="flex flex-col lg:flex-row gap-8">
      
      {/* Left Column - 2/3 width */}
      <div className="lg:w-2/3 space-y-8">
        
        {/* Teaching Overview Card */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Teaching Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
  <div className="flex items-center">
    <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center mr-4">
      <Users className="text-white w-6 h-6" />
    </div>
    <div>
      <h3 className="font-semibold text-gray-900">Total Students</h3>
      <p className="text-2xl font-bold text-gray-900">{selectedCourseOffering.students || 0}</p>
    </div>
  </div>
</div>


            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center mr-4">
                  <i className="fas fa-tasks text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Active Assignments</h3>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center mr-4">
                  <i className="fas fa-chart-line text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Avg. Grade</h3>
                  <p className="text-2xl font-bold text-gray-900">B+ (85%)</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center mr-4">
                  <i className="fas fa-clock text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Pending Grading</h3>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Course Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {selectedCourseOffering.course?.description || "No description available."}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <button className="flex items-center p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-all duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i className="fas fa-plus text-blue-500 text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Create Assignment</h3>
                <p className="text-gray-500 text-sm">New homework or quiz</p>
              </div>
            </button>
            
            <button className="flex items-center p-4 border-2 border-green-200 rounded-xl hover:bg-green-50 transition-all duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i className="fas fa-upload text-green-500 text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Upload Materials</h3>
                <p className="text-gray-500 text-sm">Lecture slides, notes</p>
              </div>
            </button>
            
            <button className="flex items-center p-4 border-2 border-purple-200 rounded-xl hover:bg-purple-50 transition-all duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i className="fas fa-bullhorn text-purple-500 text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Post Announcement</h3>
                <p className="text-gray-500 text-sm">Class updates</p>
              </div>
            </button>
            
            <button className="flex items-center p-4 border-2 border-yellow-200 rounded-xl hover:bg-yellow-50 transition-all duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i className="fas fa-chart-bar text-yellow-500 text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">View Analytics</h3>
                <p className="text-gray-500 text-sm">Student performance</p>
              </div>
            </button>
            
            <button className="flex items-center p-4 border-2 border-red-200 rounded-xl hover:bg-red-50 transition-all duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i className="fas fa-calendar-alt text-red-500 text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Schedule Class</h3>
                <p className="text-gray-500 text-sm">Live session</p>
              </div>
            </button>
            
            <button className="flex items-center p-4 border-2 border-indigo-200 rounded-xl hover:bg-indigo-50 transition-all duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mr-4 flex-shrink-0">
                <i className="fas fa-graduation-cap text-indigo-500 text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Grade Center</h3>
                <p className="text-gray-500 text-sm">Manage grades</p>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Student Activity */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Student Activity</h2>
            <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {[
              {
                student: "John Smith",
                action: "Submitted Assignment 3",
                time: "2 hours ago",
                status: "submitted",
                icon: "fas fa-file-upload"
              },
              {
                student: "Emma Wilson", 
                action: "Asked question in forum",
                time: "5 hours ago",
                status: "question",
                icon: "fas fa-question-circle"
              },
              {
                student: "Michael Brown",
                action: "Completed Quiz 2",
                time: "1 day ago", 
                status: "completed",
                icon: "fas fa-check-circle"
              }
            ].map((activity, index) => (
              <div key={index} className="p-4 border-2 border-gray-100 rounded-xl hover:border-blue-200 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                      <i className={`${activity.icon} text-blue-500`}></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{activity.student}</h3>
                      <p className="text-gray-600 text-sm">{activity.action}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400 text-sm">{activity.time}</span>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                      activity.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                      activity.status === 'question' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - 1/3 width */}
      <div className="lg:w-1/3 space-y-8">
        
        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Deadlines</h2>
          
          <div className="space-y-4">
            {[
              {
                title: "Grade Assignment 2",
                due: "Tomorrow, 11:59 PM",
                students: "12/45 submitted",
                priority: "high",
                type: "grading"
              },
              {
                title: "Create Midterm Exam",
                due: "3 days left", 
                students: "Not started",
                priority: "medium",
                type: "creation"
              },
              {
                title: "Post Week 8 Materials",
                due: "5 days left",
                students: "Ready to post",
                priority: "low", 
                type: "materials"
              }
            ].map((deadline, index) => (
              <div key={index} className="p-4 border-2 border-gray-100 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900">{deadline.title}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    deadline.priority === 'high' ? 'bg-red-100 text-red-800' :
                    deadline.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {deadline.priority}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{deadline.due}</p>
                <p className="text-gray-500 text-xs">{deadline.students}</p>
                <button className="w-full mt-3 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors">
                  {deadline.type === 'grading' ? 'Grade Now' : 
                   deadline.type === 'creation' ? 'Create Now' : 'Post Now'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Course Statistics */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Statistics</h2>
          
          <div className="space-y-6">
            {[
              { label: 'Attendance Rate', value: '92%', trend: '+2%' },
              { label: 'Assignment Completion', value: '78%', trend: '+5%' },
              { label: 'Average Quiz Score', value: '84%', trend: '+3%' },
              { label: 'Forum Participation', value: '65%', trend: '+8%' }
            ].map((stat, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-700">{stat.label}</span>
                  <div className="flex items-center">
                    <span className="font-semibold text-gray-900 mr-2">{stat.value}</span>
                    <span className="text-green-500 text-sm font-semibold">{stat.trend}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                    style={{ width: stat.value }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching Resources */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Teaching Resources</h2>
          
          <div className="space-y-4">
            {[
              { icon: 'fas fa-sliders-h', color: 'blue', title: 'Course Settings', desc: 'Manage course options' },
              { icon: 'fas fa-user-friends', color: 'green', title: 'Student Roster', desc: 'View all students' },
              { icon: 'fas fa-chart-pie', color: 'purple', title: 'Analytics Dashboard', desc: 'Detailed reports' },
              { icon: 'fas fa-cog', color: 'gray', title: 'Gradebook Setup', desc: 'Configure grading' }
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
      </div>
    </div>
  </div>
);

  



}
};

export default Overview;

