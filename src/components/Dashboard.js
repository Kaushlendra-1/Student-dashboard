import React, { useState } from 'react';
import StudentInfo from './StudentInfo';
import SubjectForm from './SubjectForm';
import SubjectList from './SubjectList';
import StatsCards from './StatsCards';
import ResultChart from './ResultChart';

function Dashboard({ studentInfo, setStudentInfo, subjects, addSubject, deleteSubject }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="dashboard">
      <header className="header">
        <div className="header-left">
          <div className="avatar">
            {studentInfo.name ? studentInfo.name.charAt(0).toUpperCase() : '?'}
          </div>
          <div>
            <h1>{studentInfo.name || 'Your Name'}</h1>
            <p>{studentInfo.year || '3rd Year'} — {studentInfo.semester || 'Semester'}</p>
          </div>
        </div>
        <nav className="tabs">
          <button
            className={activeTab === 'dashboard' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={activeTab === 'profile' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('profile')}
          >
            Edit Profile
          </button>
        </nav>
      </header>

      {activeTab === 'dashboard' ? (
        <main className="main">
          <StatsCards subjects={subjects} />
          <div className="content-grid">
            <div className="left-col">
              <ResultChart subjects={subjects} />
              <SubjectForm addSubject={addSubject} />
            </div>
            <div className="right-col">
              <SubjectList subjects={subjects} deleteSubject={deleteSubject} />
            </div>
          </div>
        </main>
      ) : (
        <main className="main">
          <StudentInfo studentInfo={studentInfo} setStudentInfo={setStudentInfo} />
        </main>
      )}
    </div>
  );
}

export default Dashboard;