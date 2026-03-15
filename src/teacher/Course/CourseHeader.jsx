import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import { useContext } from "react";
import { CourseContext } from "./TeacherCourses";


const CourseHeader = () => {
  
  const {selectedCourseOffering, setSelectedCourseOffering} = useContext(CourseContext);



  const [loading, setLoading] = useState(true);
  const [assignedCourses, setAssignedCourses] = useState([]);

  
 
  const navigate = useNavigate();

  const getAssignedCourses = async () => {
    try {
      const response = await api.get("/academics/api/teacher/assigned-courses");

      const normalized = response.data.map(item =>  ({
        id: item.id,
        title: item.course?.title || "Untitled",
        code: item.course?.code || "Not Provided",
        status: item.is_active ? "InProgress" : "InActive" || 'N/A',
        instructor: item.teacher?.name || "Unknown",
        class: item.name || "Not Provided",
        students: item.students || 0, 
        progress: item.progress || 0,
        course: item.course,
        
      }));
      console.log(response)
      setAssignedCourses(normalized);

      
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAssignedCourses();
  }, []);

  // Auto-select the first course if none is selected
  useEffect(() => {
    if (!loading && assignedCourses.length > 0 && !selectedCourseOffering?.id) {
      setSelectedCourseOffering(assignedCourses[0]);

    }
    
  }, [loading, assignedCourses, selectedCourseOffering]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-white via-blue-50 to-blue-100 shadow-md border-b border-blue-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-6 sm:px-8 lg:px-10">

        {/* Course Selector */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div className="w-64">
            <label htmlFor="course-select" className="block text-sm font-semibold text-gray-700 mb-2">
              Select Course
            </label>

            <div className="relative">
              <select
                id="course-select"
                className="block w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2 pr-10 text-gray-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
                value={selectedCourseOffering?.id || ""}
                onChange={(e) => {
                  const selected = assignedCourses.find(c => c.id === parseInt(e.target.value));
                  if (selected){
                    setSelectedCourseOffering(selected);
              
                    console.log(selected)
                  }
                }}
              >
                {assignedCourses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} - {c.title}
                  </option>
                ))}
              </select>

              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                <ChevronDown size={18} className="text-gray-400" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-green-100 text-green-800 font-medium px-4 py-2 rounded-full text-sm border border-green-200 shadow-sm">
              {selectedCourseOffering?.status || "N/A"}
            </div>
            <div className="flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium border border-blue-200 shadow-sm">
              <Users size={16} className="mr-2" />
              {selectedCourseOffering?.students || 0} Students
            </div>
          </div>
        </div>

        {/* Course Title and Info */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{selectedCourseOffering?.title || ""}</h1>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
              {selectedCourseOffering?.instructor || ""} • {selectedCourseOffering?.class || ""}
            </p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-semibold text-blue-600">{selectedCourseOffering?.progress || 0}%</span>
          </div>
          <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${selectedCourseOffering?.progress || 0}%` }}
              transition={{ duration: 0.6 }}
              className="absolute top-0 left-0 h-3 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 rounded-full shadow-inner"
            ></motion.div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default CourseHeader;
