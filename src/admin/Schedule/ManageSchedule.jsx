import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import ManagementNavigation from '../Navigation/ManagementNavigation';
import ManagementSidebar from '../Navigation/ManagementSidebar';

const ManageSchedule = () => {
    const {id} = useParams();
    const [courseSchedule, setCourseSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [periodList, setPeriodList] = useState([]);
    const [renderWithId, setRenderWithId] = useState(false);
    const [courseOfferingList, setCourseOfferingList] = useState([]);
    const [teacherList, setTeacherList] = useState([]);
    const [roomList, setRoomList] = useState([]);
    const [selectedClassGroup, setSelectedClassGroup] = useState(null);
    const [timetable, setTimetable] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [newSubject, setNewSubject] = useState({ 
        name: '', 
        teacher: '', 
        room: '', 
        code:'', 
        courseoff_id: ""
    });
    const [saveStatus, setSaveStatus] = useState({ message: '', type: '' });

    // Define days
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    const fetchClassGroup = async () => {
        try {
            const response = await api.get(`academics/api/management/class-groups/${id}`);
            setSelectedClassGroup(response.data);
        } catch (error) {
            console.error("Error fetching class group:", error);
        }
    };

    const fetchCourseOfferings = async () => {
        try {
            const response = await api.get(`academics/api/management/course-offerings/?classgroup_id=${id}`);
            setCourseOfferingList(response.data);
        } catch (error) {
            console.error("Error fetching course offerings:", error);
        }
    };

    const fetchRooms = async () => {
        try {
            const response = await api.get("institute/api/list-rooms");
            setRoomList(response.data);
        } catch (error) {
            console.error("Error fetching rooms:", error);
        }
    };

    const getClassSchedules = async () => {
        try {
            const response = await api.get(`academics/api/management/class-group/${id}/scheduled-courses`);
            setCourseSchedule(response.data);
        } catch (error) {
            console.error("Error fetching enrolled courses:", error);
            setCourseSchedule([]);
        }
    };

    const getPeriodSlots = async() => {
        try {
            const response = await api.get(`academics/api/management/period-slots/`);
            setPeriodList(response.data);
        } catch (error) {
            console.error("Error fetching period slots:", error);
        }
    };

    const fetchTeachers = async () => {
        try {
            const response = await api.get("users/api/teacher/profile/all");
            setTeacherList(response.data);
        } catch (error) {
            console.error("Error fetching teachers:", error);
        }
    };

    const initializeTimetable = () => {
        if (periodList.length === 0) return;
        
        const colors = [
            'bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-emerald-500',
            'bg-amber-500', 'bg-pink-500', 'bg-indigo-500', 'bg-red-500',
            'bg-cyan-500', 'bg-lime-500', 'bg-fuchsia-500', 'bg-rose-500'
        ];
        
        // Create empty timetable structure
        const cells = [];
        DAYS.forEach(day => {
            periodList.forEach(period => {
                // Check if there's an active schedule for this day and period
                const schedule = courseSchedule.find(s => 
                    s.day_of_week === day && 
                    s.period.start_time === period.start_time &&
                    s.is_active === true
                );
                
                if (schedule) {
                    // Get a consistent color based on course offering ID
                    const colorIndex = schedule.course_offering.id % colors.length;
                    
                    cells.push({ 
                        day, 
                        time: period.start_time, 
                        subject: {
                            id: schedule.id,
                            name: schedule.course_offering.name,
                            teacher: schedule.course_offering.teacher.name,
                            room: schedule.room?.name || 'Not assigned',
                            color: colors[colorIndex],
                            code: schedule.course_offering.course.code,
                            courseoff_id: schedule.course_offering.id,
                            version: schedule.version
                        } 
                    });
                } else {
                    cells.push({ day, time: period.start_time, subject: null });
                }
            });
        });
        
        setTimetable(cells);
    };

    const fetchData = async () => {
        try {
            setLoading(true);
            await fetchClassGroup();
            await fetchRooms();
            await fetchCourseOfferings();
            await getPeriodSlots();
            await getClassSchedules();
            await fetchTeachers();
            setRenderWithId(true);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
            
        }
    };

    useEffect(() => {
        if (!id) return;
        fetchData();
    }, [id]);

    // Initialize timetable when all data is loaded
    useEffect(() => {
        if (periodList.length > 0) {
            initializeTimetable();
            setLoading(false);
        }
    }, [periodList, courseSchedule]);

    // Subject component that can be dragged
    const SubjectItem = ({ subject }) => {
        const [{ isDragging }, drag] = useDrag(() => ({
            type: 'SUBJECT',
            item: { subject },
            collect: (monitor) => ({
                isDragging: !!monitor.isDragging(),
            }),
        }));

        return (
            <div
                ref={drag}
                className={`
                    ${subject.color} 
                    text-white p-3 rounded-lg shadow-md cursor-move 
                    flex flex-col justify-center 
                    transition-all duration-200 
                    ${isDragging ? 'opacity-50 scale-95' : 'opacity-100 hover:scale-105'}
                `}
            >
                <span className="text-xl font-bold">{subject.name}</span>
                <span className="text-lg font-semibold">{subject.teacher}</span>
                <span className="text-sm">Room: {subject.room}</span>
                {subject.version && (
                    <span className="text-xs opacity-75">v{subject.version}</span>
                )}
            </div>
        );
    };

    // Timetable cell component that can receive dropped subjects
    const TimetableCell = ({ cell, onDrop, onClick }) => {
        const [{ isOver }, drop] = useDrop(() => ({
            accept: 'SUBJECT',
            drop: (item) => onDrop(item.subject, cell.day, cell.time),
            collect: (monitor) => ({
                isOver: !!monitor.isOver(),
            }),
        }));

        return (
            <div
                ref={drop}
                onClick={() => onClick(cell.day, cell.time)}
                className={`h-20 border border-gray-200 flex items-center justify-center transition-colors duration-200 ${
                    isOver ? 'bg-gray-100' : cell.subject ? `${cell.subject.color} text-white` : 'bg-white hover:bg-gray-50'
                } ${cell.subject ? 'cursor-pointer' : 'cursor-cell'}`}
            >
                {cell.subject ? (
                    <div className="text-center p-1">
                        <div className="font-bold text-sm">{cell.subject.name.slice(0,10)}</div>
                        <div className="text-xs">{cell.subject.teacher}</div>
                        <div className="text-xs">Room: {cell.subject.room}</div>
                        {cell.subject.version && (
                            <div className="text-xs opacity-75">v{cell.subject.version}</div>
                        )}
                    </div>
                ) : (
                    <span className="text-gray-300 text-xs">Empty</span>
                )}
            </div>
        );
    };

    // Handle dropping a subject into a cell
    const handleDrop = (subject, day, time) => {
        setTimetable(prev =>
            prev.map(cell =>
                cell.day === day && cell.time === time ? { ...cell, subject } : cell
            )
        );
    };

    // Remove subject from a cell
    const removeSubject = (day, time) => {
        setTimetable(prev =>
            prev.map(cell =>
                cell.day === day && cell.time === time ? { ...cell, subject: null } : cell
            )
        );
    };

    // Add new subject
    const addSubject = () => {
        if (!newSubject.name.trim() || !newSubject.room.trim() || !newSubject.code.trim()) return;

        const colors = [
            'bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-emerald-500',
            'bg-amber-500', 'bg-pink-500', 'bg-indigo-500', 'bg-red-500',
            'bg-cyan-500', 'bg-lime-500', 'bg-fuchsia-500', 'bg-rose-500'
        ];

        const subject = {
            id: Date.now().toString(),
            name: newSubject.name.trim(),
            teacher: newSubject.teacher.trim(),
            room: newSubject.room.trim(),
            color: colors[Math.floor(Math.random() * colors.length)],
            code: newSubject.code.trim(),
            courseoff_id: newSubject.courseoff_id
        };

        const newSubjectCheckCode = newSubject.name + newSubject.teacher + newSubject.room + newSubject.code;

        // Check if it already exists
        const exists = subjects.some((each) => {
            return each.name + each.teacher + each.room + each.code === newSubjectCheckCode;
        });

        if (!exists) {
            // Add to subjects
            setSubjects([...subjects, subject]);
        } else {
            alert("Duplicate course offerings with same room can't be added");
        }

        // Reset newSubject
        setNewSubject({ name: "", teacher: "", room: "", code: "", courseoff_id: "" });
    };

    const saveTimetable = async () => {
        try {
            setSaveStatus({ message: 'Saving timetable...', type: 'info' });
            
            // Prepare data for API
            const scheduleData = timetable
                .filter(cell => cell.subject !== null)
                .map(cell => {
                    const period = periodList.find(p => p.start_time === cell.time);
                    const room = roomList.find(r => r.name === cell.subject.room);
                    
                    return {
                        day_of_week: cell.day,
                        period_slot: period ? period.id : null,
                        course_offering: cell.subject.courseoff_id,
                        room: room ? room.id : null,
                        class_group: parseInt(id),
                    };
                });
            
            // Send to API
            const response = await api.post(
                `academics/api/management/class-group/${id}/save-schedule/`,
                scheduleData
            );
            
            // Handle response with versioning information
            if (response.data.errors && response.data.errors.length > 0) {
                setSaveStatus({ 
                    message: `Saved with ${response.data.errors.length} errors. Created: ${response.data.created}, Updated: ${response.data.updated}, Deleted: ${response.data.deleted}`, 
                    type: 'warning' 
                });
                
                // Show detailed errors in console
                console.error('Schedule save errors:', response.data.errors);
            } else {
                setSaveStatus({ 
                    message: `Timetable saved successfully! Created: ${response.data.created}, Updated: ${response.data.updated}, Deleted: ${response.data.deleted}`, 
                    type: 'success' 
                });
            }
            
            // Refresh the data to get updated versions
            await getClassSchedules();
            
            // Clear status after 5 seconds
            setTimeout(() => {
                setSaveStatus({ message: '', type: '' });
            }, 5000);
            
        } catch (error) {
            console.error('Error saving timetable:', error);
            setSaveStatus({ 
                message: 'Error saving timetable. Please try again.', 
                type: 'error' 
            });
            
            // Clear error after 5 seconds
            setTimeout(() => {
                setSaveStatus({ message: '', type: '' });
            }, 5000);
        }
    };

    const clearTimetable = () => {
        if (window.confirm("Are you sure you want to clear the entire timetable? This will remove all scheduled classes.")) {
            setTimetable(prev => prev.map(cell => ({ ...cell, subject: null })));
            setSubjects([]);
        }
    };

    if (loading) {
        return (
            <div className="bg-gray-50 font-sans">  
                <div className="flex h-screen overflow-hidden">
                    <ManagementSidebar/>
                    <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                        <ManagementNavigation/>
                        <main className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
                            <div className="text-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                                <p className="mt-4 text-gray-600">Loading timetable...</p>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        );
    }

    if (!renderWithId) {
        return (
            <div className="bg-gray-50 font-sans">  
                <div className="flex h-screen overflow-hidden">
                    <ManagementSidebar/>
                    <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                        <ManagementNavigation/>
                        <main className="flex-1 overflow-y-auto p-6">
                            <div className="flex flex-col items-center justify-center p-6">
                                <div className="text-4xl mb-2">⚠️</div>
                                <h2 className="text-xl font-semibold text-gray-700">Data unavailable.</h2>
                                <p className="text-gray-500 text-sm mt-1">
                                    Please check the information and try again.
                                </p>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 font-sans">  
            <div className="flex h-screen overflow-hidden">
                <ManagementSidebar/>
                <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                    <ManagementNavigation/>
                    <main className="flex-1 overflow-y-auto p-6">
                        <DndProvider backend={HTML5Backend}>
                            <div className="min-h-screen bg-gray-50 p-6">
                                <div className="max-w-7xl mx-auto">
                                    <header className="mb-8">
                                        <h3 className="text-3xl font-bold text-gray-800">Class: {selectedClassGroup?.name}</h3>
                                        <p className="text-gray-600">Drag and drop subjects to create your perfect schedule</p>
                                        
                                        {/* Save status indicator */}
                                        {saveStatus.message && (
                                            <div className={`mt-4 p-3 rounded-md ${
                                                saveStatus.type === 'success' ? 'bg-green-100 text-green-800' :
                                                saveStatus.type === 'error' ? 'bg-red-100 text-red-800' :
                                                saveStatus.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-blue-100 text-blue-800'
                                            }`}>
                                                {saveStatus.message}
                                            </div>
                                        )}
                                    </header>

                                    <div className="flex flex-col lg:flex-row gap-6">
                                        {/* Subjects Panel */}
                                        <div className="w-full lg:w-64 bg-white rounded-xl shadow-md p-4 h-fit">
                                            <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                                                Available Subjects
                                            </h2>
                                            
                                            <div className="grid grid-cols-2 gap-3 mb-4">
                                                {subjects.map(subject => (
                                                    <SubjectItem key={subject.id} subject={subject} />
                                                ))}
                                            </div>

                                            <div className="mt-6 border-t border-gray-200 pt-4">
                                                <h3 className="text-sm font-medium text-gray-700 mb-2">Add New Subject</h3>
                                                <div className="space-y-2">
                                                    <select
                                                        value={newSubject.name}
                                                        onChange={(e) => {
                                                            const selectedName = e.target.value;
                                                            const selectedCourse = courseOfferingList.find(
                                                                (inst) => inst.name === selectedName
                                                            );

                                                            if (selectedCourse) {
                                                                setNewSubject({
                                                                    ...newSubject,
                                                                    name: selectedCourse.name,
                                                                    teacher: selectedCourse.teacher.name,
                                                                    code: selectedCourse.course.code,
                                                                    courseoff_id: selectedCourse.id
                                                                });
                                                            }                                   
                                                        }}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    >
                                                        <option value="">Select CourseOffering</option>
                                                        {courseOfferingList.map((course) => (
                                                            <option key={course.id} value={course.name}>
                                                                {course.name}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    {/* Room Dropdown */}
                                                    <select
                                                        value={newSubject.room}
                                                        onChange={(e) => {
                                                            setNewSubject({ ...newSubject, room: e.target.value });
                                                        }}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    >
                                                        <option value="">Select Room</option>
                                                        {roomList.map((room) => (
                                                            <option key={room.id} value={room.name}>
                                                                {room.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    
                                                    <button
                                                        onClick={addSubject}
                                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200"
                                                    >
                                                        Add Subject
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Timetable */}
                                        <div className="flex-1 bg-white rounded-xl shadow-md p-4 overflow-x-auto">
                                            <h2 className="text-xl font-semibold text-gray-700 mb-4">Class Timetable</h2>
                                            
                                            {periodList.length > 0 ? (
                                                <div className="min-w-max">
                                                    {/* Header row with days */}
                                                    <div className="grid grid-cols-8 gap-1 mb-1">
                                                        <div className="h-10"></div> {/* Empty cell for time column */}
                                                        {DAYS.map(day => (
                                                            <div key={day} className="h-10 bg-gray-100 rounded-lg flex items-center justify-center font-medium text-gray-700">
                                                                {day}
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {/* Time slots */}
                                                    {periodList.map(period => (
                                                        <div key={period.id} className="grid grid-cols-8 gap-1 mb-1">
                                                            {/* Time label */}
                                                            <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600">
                                                                {period.start_time.slice(0,5)}--{period.end_time.slice(0,5)}
                                                            </div>
                                                            
                                                            {/* Cells for each day */}
                                                            {DAYS.map(day => {
                                                                const cell = timetable.find(c => c.day === day && c.time === period.start_time);
                                                                return (
                                                                    <TimetableCell
                                                                        key={`${day}-${period.start_time}`}
                                                                        cell={cell || { day, time: period.start_time, subject: null }}
                                                                        onDrop={handleDrop}
                                                                        onClick={removeSubject}
                                                                    />
                                                                );
                                                            })}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-center py-8 text-gray-500">
                                                    No period slots available
                                                </div>
                                            )}

                                            {/* Timetable controls */}
                                            <div className="mt-4 flex justify-end space-x-2">
                                                <button 
                                                    onClick={clearTimetable}
                                                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-sm font-medium transition-colors duration-200"
                                                >
                                                    Clear All
                                                </button>
                                                <button 
                                                    onClick={saveTimetable}
                                                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium transition-colors duration-200"
                                                >
                                                    Save Timetable
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </DndProvider>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ManageSchedule;