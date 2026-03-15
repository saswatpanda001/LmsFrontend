import React, { useEffect } from 'react'
import { useState } from 'react';
import Sidebar from '../Navigation/Sidebar';
import api from '../../api';
import TeacherNavigation from '../Navigation/TeacherNavigation';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import AttendanceTable from './AttendanceTable';

const Attendance = () => {
    const [course, setCourse] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState("S");
    const [assignedCourses, setAssignedCourses] = useState([]);
    const [filterUrl, setFilterUrl] = useState("");
    const [currentDate] = useState(new Date().toISOString().split('T')[0]);

    const handleStartDate = (e) => {
        setStartDate(e.target.value);
    }

    const handleEndDate = (e) => {
        setEndDate(e.target.value);
    }

    const handleStatus = (e) => {
        setStatus(e.target.value);
    }

    const handleCourse = (e) => {
        setCourse(e.target.value);
    }

    const getAssignedCourses = async () => {
        try {
            const response = await api.get("academics/api/teacher/assigned-courses");
            const coursesOfferings = response.data;
            console.log(coursesOfferings)
            if (coursesOfferings && coursesOfferings.length > 0) {
                setAssignedCourses(coursesOfferings);
                setCourse(coursesOfferings[0].id);
            } else {
                setAssignedCourses([]);
                setCourse("");
            }
        } catch (error) {
            console.log("Failed to fetch courses");
        }
    }

    const handleUpdateFilter = (e) => {
        if (!startDate || !endDate) {
            alert('Start date and End date must be present');
        } else if (startDate && endDate) {
            if (startDate > endDate) {
                alert('Start date must be less than or equal to End date');
            } else {
                buildFilterUrl();
            }
        }
    }

    const buildFilterUrl = () => {
        let endpointUrl = "attendance/api/filter/?";
        const params = [];

        if (course) {
            params.push(`course=${course}`);
        }
        if (status && status !== "S") {
            params.push(`status=${status}`);
        }
        if (startDate) {
            params.push(`start_date=${startDate}`);
        }
        if (endDate) {
            params.push(`end_date=${endDate}`);
        }

        endpointUrl += params.join('&');
        setFilterUrl(endpointUrl);
        console.log(endpointUrl);
    }

    

    const getStatusText = (statusCode) => {
        switch (statusCode) {
            case 'P': return 'Present';
            case 'A': return 'Absent';
            case 'L': return 'Late';
            case 'E': return 'Excused';
            default: return 'Unknown';
        }
    }

    useEffect(() => {
        getAssignedCourses();
    }, []);

    return (
        <div className="bg-gray-50">
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                    <TeacherNavigation />
                    <main className="flex-1 p-8 overflow-auto">
                        <div className="mb-6 flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-gray-800">Attendance Management</h2>
                            <div className="flex space-x-4">
                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                                    <i className="fas fa-file-export"></i>
                                    <span>Export</span>
                                </button>
                                <button onClick={() => window.location.reload()} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                                    <i className="fas fa-plus"></i>
                                    <span>New Session</span>
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6 mb-6">
                            <h3 className="text-lg font-semibold mb-4 text-gray-700">Filter Attendance</h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                                    <select 
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                        value={course} 
                                        onChange={handleCourse}
                                    >
                                        {assignedCourses.map((each) => (
                                            <option key={each.id} value={each.id}>
                                                {each.course.title}: {each.course.code} 
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                                    <input
                                        type="date"
                                        value={startDate}
                                        onChange={handleStartDate}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                                    <input
                                        type="date"
                                        value={endDate}
                                        onChange={handleEndDate}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select 
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                        value={status} 
                                        onChange={handleStatus}
                                    >
                                        <option value="S">All Statuses</option>
                                        <option value="P">Present</option>
                                        <option value="A">Absent</option>
                                        <option value="L">Late</option>
                                        <option value="E">Excused</option>
                                    </select>
                                </div>
                                <div className="flex items-end">
                                    <button 
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md" 
                                        onClick={handleUpdateFilter}
                                    >
                                        Apply Filters
                                    </button>
                                </div>
                            </div>
                        </div>

                        <AttendanceTable urlWithFilter={filterUrl} />

                        
                    </main>
                </div>
            </div>
        </div>
    );
}

export default Attendance;