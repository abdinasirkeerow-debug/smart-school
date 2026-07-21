import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Teacher, SchoolClass, Activity, UpcomingEvent, SystemStats, ScreenType } from '../types';

interface DashboardPageProps {
  onNavigate: (screen: ScreenType) => void;
  userEmail: string;
}

export default function DashboardPage({ onNavigate, userEmail }: DashboardPageProps) {
  // Sidebar Navigation Tabs
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'teachers' | 'finance' | 'exams'>('dashboard');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Core State: Students List
  const [students, setStudents] = useState<Student[]>([
    { id: 'ST-101', name: 'Sarah Jenkins', email: 'sarah.j@gmail.com', schoolName: 'Smart Academy', phone: '+1 (555) 304-9210', grade: '11th Grade', status: 'Paid', feeAmount: 1200, paidAmount: 1200 },
    { id: 'ST-102', name: 'Michael Chen', email: 'm.chen@gmail.com', schoolName: 'Science Academy', phone: '+1 (555) 492-1102', grade: '12th Grade', status: 'Partial', feeAmount: 1200, paidAmount: 600 },
    { id: 'ST-103', name: 'Amira Patel', email: 'amira.patel@gmail.com', schoolName: 'Math Academy', phone: '+1 (555) 283-8843', grade: '10th Grade', status: 'Unpaid', feeAmount: 1200, paidAmount: 0 },
    { id: 'ST-104', name: 'James Peterson', email: 'j.peterson@gmail.com', schoolName: 'International School', phone: '+1 (555) 762-9901', grade: '9th Grade', status: 'Paid', feeAmount: 1200, paidAmount: 1200 },
    { id: 'ST-105', name: 'Elena Rostova', email: 'elena.r@gmail.com', schoolName: 'Language Institute', phone: '+1 (555) 103-7744', grade: '11th Grade', status: 'Partial', feeAmount: 1200, paidAmount: 800 }
  ]);

  // 2. Teachers List
  const [teachers, setTeachers] = useState<Teacher[]>([
    { id: 'TC-201', name: 'Prof. Liam Carter', subject: 'Physics', email: 'l.carter@school.edu', phone: '+1 (555) 912-4040', status: 'Active' },
    { id: 'TC-202', name: 'Dr. Evelyn Brooks', subject: 'Chemistry', email: 'e.brooks@school.edu', phone: '+1 (555) 830-5110', status: 'Active' },
    { id: 'TC-203', name: 'Ms. Sofia Alvarez', subject: 'Mathematics', email: 's.alvarez@school.edu', phone: '+1 (555) 201-9233', status: 'Active' },
    { id: 'TC-204', name: 'Mr. Kenji Sato', subject: 'Literature', email: 'k.sato@school.edu', phone: '+1 (555) 644-8891', status: 'On Leave' }
  ]);

  // 3. School Classes
  const [classes] = useState<SchoolClass[]>([
    { id: 'CL-301', name: 'AP Calculus', teacherName: 'Ms. Sofia Alvarez', room: 'Room 204-B', capacity: 30, studentsCount: 26 },
    { id: 'CL-302', name: 'Quantum Physics', teacherName: 'Prof. Liam Carter', room: 'Lab 1', capacity: 25, studentsCount: 18 },
    { id: 'CL-303', name: 'Organic Chemistry', teacherName: 'Dr. Evelyn Brooks', room: 'Lab 3', capacity: 25, studentsCount: 22 }
  ]);

  // 4. Activity Logs (Real-time dynamic feed)
  const [activities, setActivities] = useState<Activity[]>([
    { id: 'ACT-01', icon: 'payments', iconColor: 'text-green-600', bgColor: 'bg-green-100', title: 'Sarah Jenkins fully paid fees for Q3', time: '10 mins ago' },
    { id: 'ACT-02', icon: 'person_add', iconColor: 'text-blue-600', bgColor: 'bg-blue-100', title: 'New student Elena Rostova enrolled', time: '1 hour ago' },
    { id: 'ACT-03', icon: 'check_box', iconColor: 'text-purple-600', bgColor: 'bg-purple-100', title: 'Attendance logs compiled for Grade 12', time: '3 hours ago' },
    { id: 'ACT-04', icon: 'campaign', iconColor: 'text-orange-600', bgColor: 'bg-orange-100', title: 'Final exam schedule updated & sent to parents', time: '5 hours ago' }
  ]);

  // 5. Upcoming Events
  const [events, setEvents] = useState<UpcomingEvent[]>([
    { id: 'EV-01', title: 'AP Physics Midterm Exam', date: 'Jul 24, 2026', time: '09:00 AM', type: 'Examination', color: 'border-l-4 border-red-500' },
    { id: 'EV-02', title: 'Board of Governors Meeting', date: 'Jul 28, 2026', time: '02:00 PM', type: 'Meeting', color: 'border-l-4 border-blue-500' },
    { id: 'EV-03', title: 'Summer Academic Carnival', date: 'Aug 03, 2026', time: 'All Day', type: 'Academic', color: 'border-l-4 border-purple-500' }
  ]);

  // Modals & Panels State
  const [showAddStudentPanel, setShowAddStudentPanel] = useState(false);
  const [showCollectFeesModal, setShowCollectFeesModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showNewExamModal, setShowNewExamModal] = useState(false);

  // Form states for Add Student
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentSchool, setNewStudentSchool] = useState('Smart Academy');
  const [newStudentPhone, setNewStudentPhone] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState('11th Grade');
  const [newStudentFee, setNewStudentFee] = useState(1200);

  // Form states for Collect Fees
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');

  // Form states for Exam Scheduler
  const [examTitle, setExamTitle] = useState('');
  const [examDate, setExamDate] = useState('');
  const [examTime, setExamTime] = useState('');

  // Attendance checking state
  const [checkedAttendance, setCheckedAttendance] = useState<Record<string, boolean>>({
    'TC-201': true,
    'TC-202': true,
    'TC-203': true,
    'TC-204': false
  });

  // Calculate Real-time statistics from active React state!
  const totalStudentsCount = students.length;
  const totalTeachersCount = teachers.length;
  const totalOutstandingFees = students.reduce((sum, s) => sum + (s.feeAmount - s.paidAmount), 0);
  const totalCollectedFees = students.reduce((sum, s) => sum + s.paidAmount, 0);
  const totalFeesExpected = students.reduce((sum, s) => sum + s.feeAmount, 0);

  // Beautiful responsive SVG Donut Chart logic
  const paidPercent = totalFeesExpected > 0 ? Math.round((totalCollectedFees / totalFeesExpected) * 100) : 0;
  const donutRadius = 50;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const strokeDashoffset = donutCircumference - (paidPercent / 100) * donutCircumference;

  // Add Student Handler
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentEmail) return;

    const newStudent: Student = {
      id: `ST-${100 + students.length + 1}`,
      name: newStudentName,
      email: newStudentEmail,
      schoolName: newStudentSchool,
      phone: newStudentPhone || '+1 (555) 123-4567',
      grade: newStudentGrade,
      status: 'Unpaid',
      feeAmount: newStudentFee,
      paidAmount: 0
    };

    setStudents([newStudent, ...students]);
    
    // Append to dynamic Activity Feed
    const newAct: Activity = {
      id: `ACT-${Date.now()}`,
      icon: 'person_add',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100',
      title: `Student Enrolled: ${newStudentName}`,
      time: 'Just now'
    };
    setActivities([newAct, ...activities]);

    // Reset fields
    setNewStudentName('');
    setNewStudentEmail('');
    setNewStudentPhone('');
    setShowAddStudentPanel(false);
  };

  // Collect Fee Handler
  const handleCollectFeesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(paymentAmount);
    if (!selectedStudentId || isNaN(parsedAmount) || parsedAmount <= 0) return;

    const updatedStudents = students.map(s => {
      if (s.id === selectedStudentId) {
        const nextPaid = Math.min(s.feeAmount, s.paidAmount + parsedAmount);
        let nextStatus: 'Paid' | 'Partial' | 'Unpaid' = 'Unpaid';
        if (nextPaid >= s.feeAmount) {
          nextStatus = 'Paid';
        } else if (nextPaid > 0) {
          nextStatus = 'Partial';
        }
        
        // Append to dynamic Activity Feed
        const feeAct: Activity = {
          id: `ACT-${Date.now()}`,
          icon: 'payments',
          iconColor: 'text-green-600',
          bgColor: 'bg-green-100',
          title: `Collected $${parsedAmount} from ${s.name}`,
          time: 'Just now'
        };
        setActivities([feeAct, ...activities]);

        return { ...s, paidAmount: nextPaid, status: nextStatus };
      }
      return s;
    });

    setStudents(updatedStudents);
    setSelectedStudentId('');
    setPaymentAmount('');
    setShowCollectFeesModal(false);
  };

  // Schedule Exam Handler
  const handleScheduleExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examTitle || !examDate) return;

    const newEv: UpcomingEvent = {
      id: `EV-${Date.now()}`,
      title: examTitle,
      date: new Date(examDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: examTime || '09:00 AM',
      type: 'Examination',
      color: 'border-l-4 border-red-500'
    };

    setEvents([newEv, ...events]);

    const examAct: Activity = {
      id: `ACT-${Date.now()}`,
      icon: 'article',
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-100',
      title: `Exam Scheduled: ${examTitle}`,
      time: 'Just now'
    };
    setActivities([examAct, ...activities]);

    setExamTitle('');
    setExamDate('');
    setExamTime('');
    setShowNewExamModal(false);
  };

  // Attendance Toggle Handler
  const toggleAttendance = (teacherId: string) => {
    setCheckedAttendance(prev => {
      const updated = { ...prev, [teacherId]: !prev[teacherId] };
      
      const teacherName = teachers.find(t => t.id === teacherId)?.name || 'Faculty';
      const isPresent = updated[teacherId];

      const attAct: Activity = {
        id: `ACT-${Date.now()}`,
        icon: 'fact_check',
        iconColor: isPresent ? 'text-green-600' : 'text-red-600',
        bgColor: isPresent ? 'bg-green-100' : 'bg-red-100',
        title: `${teacherName} marked ${isPresent ? 'PRESENT' : 'ABSENT'}`,
        time: 'Just now'
      };
      setActivities([attAct, ...activities]);

      return updated;
    });
  };

  // Delete Student Handler
  const handleDeleteStudent = (studentId: string) => {
    const studentName = students.find(s => s.id === studentId)?.name || 'Student';
    setStudents(students.filter(s => s.id !== studentId));

    const delAct: Activity = {
      id: `ACT-${Date.now()}`,
      icon: 'delete',
      iconColor: 'text-red-600',
      bgColor: 'bg-red-100',
      title: `Student records archived: ${studentName}`,
      time: 'Just now'
    };
    setActivities([delAct, ...activities]);
  };

  // Search filter query logic
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.grade.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.schoolName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="font-sans text-on-surface bg-[#faf8ff] min-h-screen flex flex-col">
      
      {/* Upper Navigation Header Bar */}
      <header className="bg-primary text-white h-20 px-6 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-xl">
            <span className="material-symbols-outlined text-white text-3xl">school</span>
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight">Central SMS Cockpit</h1>
            <p className="text-[10px] text-white/70 uppercase font-bold tracking-widest">Administrative Control Hub</p>
          </div>
        </div>

        {/* Global Statistics and Clock */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-semibold">
          <div className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-xl flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span>Uptime: <strong className="text-white">99.98%</strong></span>
          </div>
          <div className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-xl flex items-center gap-2">
            <span className="material-symbols-outlined text-sm text-secondary-container">sms</span>
            <span>SMS Gateway Balance: <strong className="text-white">45,210 Credits</strong></span>
          </div>
        </div>

        {/* User Identity Profile Panel */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold">Principal Admin</p>
            <p className="text-[10px] text-white/60 font-mono truncate max-w-[150px]">{userEmail}</p>
          </div>
          <button 
            onClick={() => onNavigate('landing')}
            className="bg-white/10 hover:bg-white/20 p-2 rounded-full cursor-pointer flex items-center justify-center transition-all"
            title="Log out to portal"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
          </button>
        </div>
      </header>

      {/* Main Body Grid */}
      <div className="flex-grow flex flex-col md:flex-row">
        
        {/* Dynamic Sidebar Controls */}
        <aside className="w-full md:w-64 bg-[#101c2e] text-slate-300 flex flex-col border-r border-[#1e2e46] shrink-0">
          <div className="p-6 border-b border-[#1e2e46]">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Main Services</p>
          </div>
          <nav className="flex-grow p-4 space-y-1.5">
            <button 
              onClick={() => { setActiveTab('dashboard'); }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'dashboard' ? 'bg-primary text-white shadow-md' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <span className="material-symbols-outlined">dashboard</span>
              Dashboard Cockpit
            </button>

            <button 
              onClick={() => { setActiveTab('students'); }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'students' ? 'bg-primary text-white shadow-md' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <span className="material-symbols-outlined">groups</span>
              Students Directory
            </button>

            <button 
              onClick={() => { setActiveTab('teachers'); }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'teachers' ? 'bg-primary text-white shadow-md' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <span className="material-symbols-outlined">person_book</span>
              Faculty Directory
            </button>

            <button 
              onClick={() => { setActiveTab('finance'); }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'finance' ? 'bg-primary text-white shadow-md' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <span className="material-symbols-outlined">payments</span>
              Financial Ledger
            </button>

            <button 
              onClick={() => { setActiveTab('exams'); }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'exams' ? 'bg-primary text-white shadow-md' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <span className="material-symbols-outlined">article</span>
              Exams & Academic
            </button>
          </nav>

          {/* Quick System Diagnostics */}
          <div className="p-6 border-t border-[#1e2e46] space-y-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Operational Health</p>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Database</span>
                <span className="font-mono text-[10px] uppercase font-bold text-green-400">Connected</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> SMS Relay</span>
                <span className="font-mono text-[10px] uppercase font-bold text-green-400">Active</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Backups</span>
                <span className="font-mono text-[10px] uppercase font-bold text-blue-400">04:00 AM UTC</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Dashboard Content Stream */}
        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto max-w-[1600px] mx-auto w-full">
          
          {/* Header Action Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-extrabold text-on-surface">
                {activeTab === 'dashboard' && 'Dashboard Overview'}
                {activeTab === 'students' && 'Students Catalog'}
                {activeTab === 'teachers' && 'Faculty Registry'}
                {activeTab === 'finance' && 'Financial Ledger & Invoicing'}
                {activeTab === 'exams' && 'Examination Coordination'}
              </h2>
              <p className="text-sm text-on-surface-variant font-medium mt-1">
                {activeTab === 'dashboard' && 'Good morning, Principal! Here are the active operational metrics for today.'}
                {activeTab === 'students' && 'Manage student profiles, edit tuition records, or enroll new candidates.'}
                {activeTab === 'teachers' && 'View administrative details, assigned classrooms, and faculty attendance.'}
                {activeTab === 'finance' && 'Monitor ledger registrations, payment summaries, and invoicing statuses.'}
                {activeTab === 'exams' && 'Schedule exams, coordinate grading structures, and log exam events.'}
              </p>
            </div>

            {/* Quick-action buttons bar */}
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={() => { setShowAttendanceModal(true); }}
                className="bg-white border border-outline-variant hover:border-primary text-primary px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">fact_check</span>
                Attendance Log
              </button>

              <button 
                onClick={() => { setShowCollectFeesModal(true); }}
                className="bg-white border border-outline-variant hover:border-primary text-primary px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">payments</span>
                Collect Tuition
              </button>

              <button 
                onClick={() => { setShowNewExamModal(true); }}
                className="bg-white border border-outline-variant hover:border-primary text-primary px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">article</span>
                New Exam
              </button>

              <button 
                onClick={() => { setShowAddStudentPanel(true); }}
                className="bg-primary hover:bg-primary-container text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-lg">person_add</span>
                Enroll Student
              </button>
            </div>
          </div>

          {/* Core Stat Cards Block */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Stat Card 1: Teachers */}
            <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Total Teachers</p>
                <p className="text-3xl font-extrabold text-on-surface">{totalTeachersCount}</p>
                <p className="text-[10px] text-green-600 font-bold flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-xs">check</span>
                  All active on schedule
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-2xl">person_book</span>
              </div>
            </div>

            {/* Stat Card 2: Total Students */}
            <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Total Enrolled</p>
                <p className="text-3xl font-extrabold text-on-surface">{totalStudentsCount}</p>
                <p className="text-[10px] text-primary font-bold flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-xs">add</span>
                  Just updated in real-time
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-50 text-indigo-700 rounded-xl flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-2xl">groups</span>
              </div>
            </div>

            {/* Stat Card 3: Classes */}
            <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Total Classes</p>
                <p className="text-3xl font-extrabold text-on-surface">{classes.length}</p>
                <p className="text-[10px] text-on-surface-variant font-bold flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-xs">meeting_room</span>
                  Avg: 22 students per class
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-50 text-purple-700 rounded-xl flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-2xl">door_open</span>
              </div>
            </div>

            {/* Stat Card 4: Tuition Outstandings */}
            <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Tuition Outstanding</p>
                <p className="text-3xl font-extrabold text-red-600">${totalOutstandingFees}</p>
                <p className="text-[10px] text-red-500 font-bold flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-xs">info</span>
                  Needs collection follow-up
                </p>
              </div>
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-2xl">payments</span>
              </div>
            </div>

          </section>

          {/* Active Cockpit Section Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* LEFT COLUMN: Data charts and events */}
            <div className="lg:col-span-1 space-y-8">
              
              {/* Financial Donut Chart */}
              <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl shadow-sm text-center">
                <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider mb-6 text-left flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">pie_chart</span>
                  Tuition Collection Progress
                </h4>
                
                <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
                  {/* SVG Donut Chart */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                    {/* Background circle */}
                    <circle 
                      cx="60" 
                      cy="60" 
                      r={donutRadius} 
                      className="stroke-slate-100" 
                      strokeWidth="12" 
                      fill="transparent" 
                    />
                    {/* Foreground progress circle */}
                    <circle 
                      cx="60" 
                      cy="60" 
                      r={donutRadius} 
                      className="stroke-primary" 
                      strokeWidth="12" 
                      fill="transparent" 
                      strokeDasharray={donutCircumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* Center Text */}
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-extrabold text-primary">{paidPercent}%</span>
                    <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Collected</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-outline-variant/30 pt-6">
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">Tuition Collected</p>
                    <p className="text-lg font-bold text-green-600">${totalCollectedFees}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">Tuition Outstanding</p>
                    <p className="text-lg font-bold text-red-500">${totalOutstandingFees}</p>
                  </div>
                </div>
              </div>

              {/* Upcoming Events Module */}
              <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl shadow-sm space-y-6">
                <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
                  Upcoming Academic Events
                </h4>
                <div className="space-y-4">
                  {events.map((ev) => (
                    <div key={ev.id} className={`p-4 bg-[#faf8ff] rounded-xl flex gap-4 ${ev.color} hover:bg-slate-50 transition-colors`}>
                      <div className="bg-primary/5 text-primary rounded-lg p-2 h-10 w-10 flex flex-col items-center justify-center text-center">
                        <span className="material-symbols-outlined text-lg">event</span>
                      </div>
                      <div className="flex-grow">
                        <h5 className="text-xs font-bold text-on-surface">{ev.title}</h5>
                        <div className="flex items-center gap-4 text-[10px] text-on-surface-variant mt-1.5 font-semibold">
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">calendar_month</span> {ev.date}
                          </span>
                          {ev.time && (
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-xs">schedule</span> {ev.time}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Database and Activity feed */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Dynamic Database Table (Supports Search, Fee collection, deletion) */}
              <div className="bg-white border border-outline-variant/30 rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">folder_shared</span>
                    Active Students Database
                  </h4>
                  
                  {/* High precision search box */}
                  <div className="relative w-full sm:w-64">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                      search
                    </span>
                    <input 
                      type="text" 
                      placeholder="Search by ID, name, grade..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-[#faf8ff] border border-outline-variant rounded-xl text-xs outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#faf8ff] text-on-surface-variant font-bold border-b border-outline-variant/30">
                        <th className="p-4 uppercase tracking-wider text-[10px]">Student Info</th>
                        <th className="p-4 uppercase tracking-wider text-[10px]">Academic Details</th>
                        <th className="p-4 uppercase tracking-wider text-[10px]">Tuition Ledger</th>
                        <th className="p-4 uppercase tracking-wider text-[10px]">Payment Status</th>
                        <th className="p-4 uppercase tracking-wider text-[10px] text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/15 font-semibold">
                      {filteredStudents.length > 0 ? (
                        filteredStudents.map((s) => (
                          <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                            <td className="p-4">
                              <p className="font-bold text-on-surface">{s.name}</p>
                              <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">{s.id} • {s.email}</p>
                            </td>
                            <td className="p-4">
                              <p className="text-on-surface">{s.schoolName}</p>
                              <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{s.grade}</p>
                            </td>
                            <td className="p-4">
                              <p className="text-on-surface">Paid: <strong className="text-green-600">${s.paidAmount}</strong></p>
                              <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">Total: ${s.feeAmount}</p>
                            </td>
                            <td className="p-4">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                s.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                s.status === 'Partial' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  s.status === 'Paid' ? 'bg-green-600' :
                                  s.status === 'Partial' ? 'bg-amber-600' : 'bg-red-600'
                                }`}></span>
                                {s.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {s.status !== 'Paid' && (
                                  <button 
                                    onClick={() => {
                                      setSelectedStudentId(s.id);
                                      setPaymentAmount((s.feeAmount - s.paidAmount).toString());
                                      setShowCollectFeesModal(true);
                                    }}
                                    className="bg-primary/5 hover:bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-colors"
                                    title="Collect outstanding balance"
                                  >
                                    Pay
                                  </button>
                                )}
                                <button 
                                  onClick={() => handleDeleteStudent(s.id)}
                                  className="text-outline hover:text-red-600 p-1.5 rounded-lg transition-colors"
                                  title="Archive Student"
                                >
                                  <span className="material-symbols-outlined text-lg">delete</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-on-surface-variant font-medium">
                            No students match your query filters. Try typing another search criteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Dynamic Live Activity Logs Stream */}
              <div className="p-6 bg-white border border-outline-variant/30 rounded-2xl shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">hub</span>
                    Recent Activity Logs
                  </h4>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-bold tracking-wider uppercase animate-pulse">
                    Gateway Active
                  </span>
                </div>

                <div className="space-y-4">
                  {activities.map((act) => (
                    <div key={act.id} className="flex items-start justify-between gap-4 p-3 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-outline-variant/10">
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-xl flex items-center justify-center shadow-inner shrink-0 ${act.bgColor}`}>
                          <span className={`material-symbols-outlined ${act.iconColor}`}>
                            {act.icon}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-on-surface">{act.title}</p>
                          <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">Telemetry ID: {act.id}</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-on-surface-variant font-medium shrink-0 pt-0.5">{act.time}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </main>
      </div>

      {/* FLOATING ACTION BUTTON (FAB) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          id="fab-add-student"
          onClick={() => { setShowAddStudentPanel(true); }}
          className="bg-primary hover:bg-primary-container text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer group"
          title="Enroll student quickly"
        >
          <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform duration-300">add</span>
        </button>
      </div>

      {/* --- ALL INTERACTIVE MODALS AND SLIDEOUTS --- */}
      
      {/* A. Enroll Student - Slideover Panel */}
      <AnimatePresence>
        {showAddStudentPanel && (
          <>
            {/* Backdrop cover */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddStudentPanel(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Slide-over panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl border-l border-outline-variant/30 p-8 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
                      <span className="material-symbols-outlined">person_add</span>
                      Enroll Candidate
                    </h3>
                    <p className="text-xs text-on-surface-variant font-semibold">Enter details below to create a profile.</p>
                  </div>
                  <button 
                    onClick={() => setShowAddStudentPanel(false)}
                    className="text-outline hover:text-on-surface p-1 rounded-full cursor-pointer"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <form onSubmit={handleAddStudent} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface uppercase tracking-wider">Candidate Name</label>
                    <input 
                      type="text" 
                      required 
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      placeholder="e.g. David Hassel"
                      className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium bg-[#faf8ff]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface uppercase tracking-wider">Gmail Address</label>
                    <input 
                      type="email" 
                      required 
                      value={newStudentEmail}
                      onChange={(e) => setNewStudentEmail(e.target.value)}
                      placeholder="david.h@gmail.com"
                      className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium bg-[#faf8ff]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface uppercase tracking-wider">Campus Institution</label>
                    <select 
                      value={newStudentSchool}
                      onChange={(e) => setNewStudentSchool(e.target.value)}
                      className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium bg-[#faf8ff]"
                    >
                      <option value="Smart Academy">Smart Academy</option>
                      <option value="Science Academy">Science Academy</option>
                      <option value="Math Academy">Math Academy</option>
                      <option value="International School">International School</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface uppercase tracking-wider">Academic Grade</label>
                    <select 
                      value={newStudentGrade}
                      onChange={(e) => setNewStudentGrade(e.target.value)}
                      className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium bg-[#faf8ff]"
                    >
                      <option value="9th Grade">9th Grade</option>
                      <option value="10th Grade">10th Grade</option>
                      <option value="11th Grade">11th Grade</option>
                      <option value="12th Grade">12th Grade</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface uppercase tracking-wider">Contact Phone</label>
                    <input 
                      type="tel" 
                      value={newStudentPhone}
                      onChange={(e) => setNewStudentPhone(e.target.value)}
                      placeholder="+1 (555) 483-9912"
                      className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium bg-[#faf8ff]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface uppercase tracking-wider">Expected Term Tuition Fee ($)</label>
                    <input 
                      type="number" 
                      value={newStudentFee}
                      onChange={(e) => setNewStudentFee(parseInt(e.target.value) || 1200)}
                      className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-bold bg-[#faf8ff] text-primary"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-xl text-xs font-bold shadow-md transition-colors mt-6 cursor-pointer"
                  >
                    Submit Enrollment
                  </button>
                </form>
              </div>

              <div className="text-[10px] text-on-surface-variant font-medium text-center border-t border-outline-variant/30 pt-4">
                Enrolling immediately links profiles to financial modules.
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* B. Collect Fees - Dialogue Pop-up Modal */}
      <AnimatePresence>
        {showCollectFeesModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCollectFeesModal(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-2xl z-50 p-6 border border-outline-variant/30 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                <h4 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined">payments</span>
                  Collect Fee Ledger
                </h4>
                <button 
                  onClick={() => setShowCollectFeesModal(false)}
                  className="text-outline hover:text-on-surface p-1 rounded-full cursor-pointer"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleCollectFeesSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase">Select Student Ledger</label>
                  <select 
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-bold bg-[#faf8ff] text-on-surface"
                  >
                    <option value="">-- Click to choose student --</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} (Bal: ${s.feeAmount - s.paidAmount})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase">Enter Payment Amount ($)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 400"
                    required
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-sm font-bold text-primary outline-none focus:border-primary bg-[#faf8ff]"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer"
                >
                  Confirm Payment
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* C. Attendance Log - Interactive Faculty Checklist Modal */}
      <AnimatePresence>
        {showAttendanceModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAttendanceModal(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl z-50 p-6 border border-outline-variant/30 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                <h4 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined">fact_check</span>
                  Faculty Attendance Tracker
                </h4>
                <button 
                  onClick={() => setShowAttendanceModal(false)}
                  className="text-outline hover:text-on-surface p-1 rounded-full cursor-pointer"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {teachers.map(tc => (
                  <div key={tc.id} className="flex items-center justify-between p-3 bg-[#faf8ff] rounded-xl border border-outline-variant/20 hover:bg-slate-50 transition-colors">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-on-surface">{tc.name}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium">{tc.subject} • {tc.id}</p>
                    </div>
                    
                    {/* Toggle Slide check button */}
                    <button 
                      onClick={() => toggleAttendance(tc.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                        checkedAttendance[tc.id] ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      <span className="material-symbols-outlined text-xs">
                        {checkedAttendance[tc.id] ? 'check_circle' : 'cancel'}
                      </span>
                      {checkedAttendance[tc.id] ? 'Present' : 'Absent'}
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowAttendanceModal(false)}
                className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                Done Marking Attendance
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* D. Schedule New Exam Modal */}
      <AnimatePresence>
        {showNewExamModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewExamModal(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-2xl z-50 p-6 border border-outline-variant/30 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                <h4 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined">article</span>
                  Schedule New Exam
                </h4>
                <button 
                  onClick={() => setShowNewExamModal(false)}
                  className="text-outline hover:text-on-surface p-1 rounded-full cursor-pointer"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleScheduleExam} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase">Exam / Assessment Title</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Chemistry AP Finals"
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium bg-[#faf8ff]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase">Date</label>
                    <input 
                      type="date" 
                      required 
                      value={examDate}
                      onChange={(e) => setExamDate(e.target.value)}
                      className="w-full px-4 py-2 bg-[#faf8ff] border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase">Start Time</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 10:00 AM"
                      value={examTime}
                      onChange={(e) => setExamTime(e.target.value)}
                      className="w-full px-4 py-2 bg-[#faf8ff] border border-outline-variant rounded-xl text-xs outline-none focus:border-primary font-medium"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer"
                >
                  Coordinate Exam
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
