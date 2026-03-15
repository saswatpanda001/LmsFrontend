import React from 'react';
import TeacherNavigation from '../Navigation/TeacherNavigation';
import Sidebar from '../Navigation/Sidebar';
import FetchTeacherSchedule from './FetchTeacherSchedule';

const TeacherSchedule = () => {
  return (
    <div className="bg-slate-50 font-sans antialiased">
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-auto bg-gradient-to-br from-slate-50 via-white to-slate-50">
          <TeacherNavigation />
          
          <main className="flex-1 w-full">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700">
              <div className="max-w-[1600px] mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">
                        My Schedule
                      </h1>
                    </div>
                    <p className="text-slate-400 flex items-center gap-2 ml-[52px]">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      View and manage your weekly class schedule
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl px-4 py-3">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                        This Week
                      </div>
                      <div className="text-2xl font-bold text-white">
                        {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                    
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl px-4 py-3">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                        Today
                      </div>
                      <div className="text-2xl font-bold text-amber-400">
                        {new Date().toLocaleDateString('en-US', { weekday: 'short' })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="max-w-[1600px] mx-auto px-6 py-6">
              <FetchTeacherSchedule />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TeacherSchedule;