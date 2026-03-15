
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './home/Home'
import Login from './authentication/Login'
import Signup from './authentication/Signup'

import Analytics from './teacher/Analytics/Analytics'
import TeacherDashboard from './teacher/Dashboard/TeacherDashboard'
import TeacherCourses from './teacher/Course/TeacherCourses'

import TeacherProfile from './teacher/Profile/TeacherProfile'
import Dashboard from './student/dashboard/Dashboard'
import Assignment from './student/assignment/Assignment'
import Courses from './student/courses/Courses'
import Grades from './student/grades/Grades'
import Schedule from './student/schedule/Schedule'
import StudentProfile from './student/profile/StudentProfile'
import StudentAttendance from './student/attendance/StudentAttendance'
import StudentExaminationDashboard from './student/examinations/StudentExaminationDashboard'

import ProtectedRoute from './ProtectedRoute'
import { AuthProvider } from './context/AuthContext'

import TeacherAssessmentPanel from './teacher/Assessments/TeacherAssesmentPanel/TeacherAssessmentPanel'
import Attendance from './teacher/Attendance/Attendance'
import PaymentDashboard from './student/payments/PaymentDashboard'
import TeacherSchedule from './teacher/Schedule/TeacherSchedule'
import AttendanceTable from './teacher/Attendance/AttendanceTable'
import AttendanceMarking from './teacher/Attendance/AttendanceMarking'
import TeacherExaminationDashboard from './teacher/Examinations/TeacherExaminationDashboard'

import PeriodSlotForm from './admin/Periods/PeriodSlotForm'
import PeriodSlotList from './admin/Periods/PeriodSlotList'
import AcademicTermList from './admin/AcademicTerm/AcademicTermList'
import AcademicTermForm from './admin/AcademicTerm/AcademicTermForm'
import DepartmentList from './admin/Departments/DepartmentList'
import DepartmentForm from './admin/Departments/DepartmentForm'
import ManagementProfile from './admin/Profile/ManagementProfile'
import FullDayLeaveRequest from './student/attendance/leaves/FullDayLeaveRequest'
import ManageSchedule from './admin/Schedule/ManageSchedule'
import ShowClassGroups from './admin/Schedule/ShowClassGroups'
import Test from './admin/Test/Test'
import StudentExamDetailsView from './student/examinations/StudentExamDetailsView'

const App = () => {
  return (
    <Router>
      <AuthProvider>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
   
        

        
        
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student/dashboard" element={<Dashboard />} />
          <Route path="/student/assignment" element={<Assignment />} />
          <Route path="/student/courses" element={<Courses />} />
          <Route path="/student/grades" element={<Grades />} />
          <Route path="/student/schedule" element={<Schedule />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path='/student/attendance' element={<StudentAttendance/>}/>
          <Route path='/student/attendance/1' element={<FullDayLeaveRequest/>}/>
          <Route path='/student/payments' element={<PaymentDashboard/>}/>
          <Route path='/student/examinations' element={<StudentExaminationDashboard/>}/>
          <Route path='/student/examinations/details' element={<StudentExamDetailsView/>}/>
        </Route>
        

        <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
          <Route path='/teacher/analytics' element={<Analytics/>} />
          <Route path='/teacher/assignments' element={<TeacherAssessmentPanel/>} />
         
          <Route path='/teacher/attendance' element={<Attendance/>} />
          <Route path='/teacher/attendance/mark' element={<AttendanceMarking/>} />  
          <Route path='/teacher/dashboard' element={<TeacherDashboard/>} />
          <Route path='/teacher/courses' element={<TeacherCourses/>} />
          <Route path='/teacher/profile' element={<TeacherProfile/>} />
          <Route path='/teacher/schedule' element={<TeacherSchedule/>} />
          <Route path='/teacher/examinations' element={<TeacherExaminationDashboard/>}/>
        </Route>


        <Route element={<ProtectedRoute allowedRoles={['management']} />}>
          <Route path='/management/dashboard' element={<ManagementProfile/>} />

          <Route path="/management/period-slots" element={<PeriodSlotList />} />
          <Route path="/management/period-slots/create" element={<PeriodSlotForm />} />
          <Route path="/management/period-slots/:id/update" element={<PeriodSlotForm />} />

          <Route path="/management/academic-terms" element={<AcademicTermList />} />
          <Route path="/management/academic-terms/create" element={<AcademicTermForm />} />
          <Route path="/management/academic-terms/:id/edit" element={<AcademicTermForm />} />

          <Route path="/management/departments" element={<DepartmentList/>} />
          <Route path="/management/departments/create" element={<DepartmentForm />} />
          <Route path="/management/departments/:id/edit" element={<DepartmentForm />} />

          <Route path="/management/schedule/class-groups" element={<ShowClassGroups />} />
          <Route path="/management/schedule/class-groups/:id" element={<ManageSchedule />} />

          <Route path="/management/test" element={<Test />} />

        
          
          
        </Route>



        




       
         

      </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App



